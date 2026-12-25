import { Response } from 'express';
import fs from 'fs';
import path from 'path';
import os from 'os';
import crypto from 'crypto';
import { spawn, execFileSync } from 'child_process';
import jwt from 'jsonwebtoken';
import { AuthRequest } from '../middleware/auth';
import { safeResolve } from '../lib/pptPaths';

/**
 * In-browser preview for Office files.
 *
 * A browser cannot render a .pptx, .docx or .xlsx — it can only download it.
 * Microsoft's online viewer can, but it refuses anything much over 10 MB, and
 * most decks in this library are far bigger than that. So the server converts
 * the file to PDF once with LibreOffice, caches the result, and serves that.
 * Every browser renders a PDF inline, so a shared link now opens in a tab
 * instead of landing in the downloads folder.
 *
 * Conversion of a large deck takes tens of seconds, which is longer than a
 * reverse proxy will hold a response open. So it is never done inside the
 * request that needs it: /preview-status starts the job and reports progress,
 * and /preview streams the finished PDF.
 */

/** Everything LibreOffice can turn into a PDF that this library accepts. */
const CONVERTIBLE = new Set([
  'ppt', 'pptx', 'pptm', 'pps', 'ppsx', 'odp',
  'doc', 'docx', 'rtf', 'odt', 'txt',
  'xls', 'xlsx', 'ods', 'csv',
]);

export function isConvertible(ext: string): boolean {
  return CONVERTIBLE.has(ext.replace('.', '').toLowerCase());
}

/** Past this a conversion ties up the box for too long to be worth it. */
const MAX_CONVERT_BYTES = Math.max(
  parseInt(process.env.PPT_PREVIEW_MAX_BYTES || String(800 * 1024 * 1024), 10) || 800 * 1024 * 1024,
  1024 * 1024
);

/** How many conversions may run at once. LibreOffice is CPU-hungry and this
 *  VPS serves other sites too. */
const MAX_CONVERSIONS = Math.max(
  parseInt(process.env.PPT_PREVIEW_CONCURRENCY || '2', 10) || 2,
  1
);

/** A conversion that has not finished by now is never going to. */
const CONVERT_TIMEOUT_MS = Math.max(
  parseInt(process.env.PPT_PREVIEW_TIMEOUT_MS || '300000', 10) || 300000,
  30000
);

/** Where finished PDFs live. Outside the library, so they never show up in a
 *  listing, a search or the storage quota. */
const CACHE_DIR = process.env.PPT_PREVIEW_DIR || path.join(__dirname, '../../preview-cache');

/** Total size the cache may reach before the oldest entries are dropped.
 *  Converted PDFs run roughly a quarter the size of the deck they came from,
 *  so the whole library fits well inside this. */
const CACHE_LIMIT_BYTES = Math.max(
  parseInt(process.env.PPT_PREVIEW_CACHE_BYTES || String(20 * 1024 * 1024 * 1024), 10) || 20 * 1024 * 1024 * 1024,
  100 * 1024 * 1024
);

/* ------------------------------------------------------------------ *
 * Is LibreOffice even installed?
 * ------------------------------------------------------------------ */

let sofficeChecked = false;
let sofficePath = '';

export function sofficeBin(): string {
  if (sofficeChecked) return sofficePath;
  sofficeChecked = true;

  const candidates = [
    process.env.SOFFICE_PATH || '',
    '/usr/bin/soffice',
    '/usr/bin/libreoffice',
    '/usr/local/bin/soffice',
    '/snap/bin/libreoffice',
    '/Applications/LibreOffice.app/Contents/MacOS/soffice',
  ].filter(Boolean);

  for (const c of candidates) {
    try {
      if (fs.existsSync(c)) { sofficePath = c; return sofficePath; }
    } catch { /* keep looking */ }
  }

  for (const name of ['soffice', 'libreoffice']) {
    try {
      const found = execFileSync('which', [name], { encoding: 'utf8' }).trim();
      if (found) { sofficePath = found; return sofficePath; }
    } catch { /* not on PATH */ }
  }

  return sofficePath; // ''
}

/**
 * Whether this file could be shown inline in a browser tab, and how.
 * Called by createLink so the viewer knows what to do before it tries.
 */
export function previewPlan(relPath: string, size: number): {
  mode: 'native' | 'convert' | 'none';
  reason?: string;
} {
  // An Office lock file (~$name.docx) carries no document, so LibreOffice
  // always fails on it. The library no longer lists them, but a stale link or
  // an older cached listing could still ask, so refuse here too.
  if ((relPath.split('/').pop() || '').startsWith('~$')) {
    return { mode: 'none', reason: 'This is a temporary lock file, not a document.' };
  }

  const ext = (relPath.split('.').pop() || '').toLowerCase();
  if (['pdf', 'jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'bmp', 'avif', 'mp4', 'mov', 'webm', 'm4v', 'mp3', 'wav', 'm4a', 'aac', 'ogg', 'txt', 'csv'].includes(ext)) {
    return { mode: 'native' };
  }
  if (!isConvertible(ext)) return { mode: 'none', reason: 'This file type has no browser preview.' };
  if (!sofficeBin()) return { mode: 'none', reason: 'Preview for this file type is not available on this server yet.' };
  if (size > MAX_CONVERT_BYTES) {
    return { mode: 'none', reason: 'This file is too large to convert for preview.' };
  }
  return { mode: 'convert' };
}

/* ------------------------------------------------------------------ *
 * The conversion itself
 * ------------------------------------------------------------------ */

type Job = {
  status: 'running' | 'done' | 'error';
  error?: string;
  startedAt: number;
};

/** One entry per cache key. Keeps two requests for the same deck from
 *  starting two LibreOffice processes. */
const jobs = new Map<string, Job>();
let running = 0;
const queue: Array<() => void> = [];

function acquire(): Promise<void> {
  if (running < MAX_CONVERSIONS) { running++; return Promise.resolve(); }
  return new Promise((resolve) => queue.push(() => { running++; resolve(); }));
}

function release() {
  running = Math.max(0, running - 1);
  const next = queue.shift();
  if (next) next();
}

/**
 * Cache key covers the path, size and mtime, so replacing a deck with a new
 * version of the same name produces a new key rather than a stale preview.
 */
function cacheKey(target: string, stat: fs.Stats): string {
  return crypto
    .createHash('sha1')
    .update(`${target}|${stat.size}|${Math.round(stat.mtimeMs)}`)
    .digest('hex');
}

function cachePath(key: string): string {
  return path.join(CACHE_DIR, `${key}.pdf`);
}

/** Drop the oldest previews once the cache passes its ceiling. */
function prune() {
  try {
    const files = fs.readdirSync(CACHE_DIR)
      .filter((f) => f.endsWith('.pdf'))
      .map((f) => {
        const p = path.join(CACHE_DIR, f);
        const s = fs.statSync(p);
        return { p, size: s.size, atime: s.mtimeMs };
      })
      .sort((a, b) => a.atime - b.atime);

    let total = files.reduce((n, f) => n + f.size, 0);
    while (total > CACHE_LIMIT_BYTES && files.length) {
      const oldest = files.shift()!;
      try { fs.unlinkSync(oldest.p); total -= oldest.size; } catch { /* already gone */ }
    }
  } catch { /* cache pruning is best-effort */ }
}

async function convert(target: string, key: string): Promise<void> {
  const out = cachePath(key);
  const bin = sofficeBin();
  if (!bin) throw new Error('LibreOffice is not installed on this server');

  fs.mkdirSync(CACHE_DIR, { recursive: true });

  // LibreOffice writes <basename>.pdf into --outdir and will not be told a
  // different name, so each conversion gets its own scratch directory and the
  // single PDF it leaves behind is moved into the cache under the key.
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'ppt-conv-'));
  // A headless LibreOffice needs a writable profile of its own; without one,
  // two conversions fight over the same ~/.config directory and the second
  // exits silently.
  const profile = path.join(work, 'profile');

  await acquire();
  try {
    await new Promise<void>((resolve, reject) => {
      const child = spawn(bin, [
        `-env:UserInstallation=file://${profile}`,
        '--headless',
        '--norestore',
        '--nolockcheck',
        '--nodefault',
        '--nologo',
        '--convert-to', 'pdf',
        '--outdir', work,
        target,
      ], { stdio: ['ignore', 'pipe', 'pipe'] });

      // This box runs a dozen other sites. A conversion must never be the
      // reason one of them stutters, so it yields the CPU to everything else.
      try { if (child.pid) os.setPriority(child.pid, 10); } catch { /* not permitted */ }

      let stderr = '';
      child.stderr?.on('data', (d) => { stderr += String(d).slice(0, 2000); });

      const timer = setTimeout(() => {
        child.kill('SIGKILL');
        reject(new Error('Conversion took too long and was stopped'));
      }, CONVERT_TIMEOUT_MS);

      child.on('error', (err) => { clearTimeout(timer); reject(err); });
      child.on('close', (code) => {
        clearTimeout(timer);
        if (code === 0) return resolve();
        reject(new Error(stderr.trim().split('\n').pop() || `LibreOffice exited with code ${code}`));
      });
    });

    const produced = fs.readdirSync(work).find((f) => f.toLowerCase().endsWith('.pdf'));
    if (!produced) throw new Error('LibreOffice produced no PDF for this file');

    // Written beside the target and renamed, so a reader can never pick up a
    // half-written PDF.
    const tmpOut = `${out}.part`;
    fs.copyFileSync(path.join(work, produced), tmpOut);
    fs.renameSync(tmpOut, out);
    prune();
  } finally {
    release();
    try { fs.rmSync(work, { recursive: true, force: true }); } catch { /* scratch */ }
  }
}

/**
 * Convert this file if it has not been converted already, and wait for it.
 * The warm-up script uses this; a request never does, because a request
 * cannot be held open for as long as a conversion takes.
 */
export async function ensurePreview(target: string): Promise<'cached' | 'converted'> {
  const stat = fs.statSync(target);
  const key = cacheKey(target, stat);
  if (fs.existsSync(cachePath(key))) return 'cached';
  await convert(target, key);
  return 'converted';
}

/* ------------------------------------------------------------------ *
 * Routes
 * ------------------------------------------------------------------ */

function resolveFromToken(req: AuthRequest): { target: string; stat: fs.Stats; name: string } {
  const payload = jwt.verify(
    String(req.query.token || ''),
    process.env.JWT_SECRET as string
  ) as any;
  const target = safeResolve(String(payload?.p || ''));
  const stat = fs.statSync(target);
  if (stat.isDirectory()) throw new Error('Not a file');
  return { target, stat, name: path.basename(target) };
}

/**
 * GET /api/ppt/preview-status?token=...
 * Starts the conversion if it has not been done, and reports where it is.
 * The viewer polls this and only then loads the PDF.
 */
export const previewStatus = async (req: AuthRequest, res: Response) => {
  let target: string, stat: fs.Stats;
  try {
    ({ target, stat } = resolveFromToken(req));
  } catch {
    return res.status(401).json({ success: false, error: 'This link is invalid or has expired.' });
  }

  const rel = path.basename(target);
  const plan = previewPlan(rel, stat.size);
  if (plan.mode === 'native') return res.json({ success: true, ready: true, mode: 'native' });
  if (plan.mode === 'none') {
    return res.json({ success: true, ready: false, mode: 'none', error: plan.reason });
  }

  const key = cacheKey(target, stat);

  if (fs.existsSync(cachePath(key))) {
    return res.json({ success: true, ready: true, mode: 'convert' });
  }

  const existing = jobs.get(key);
  if (existing?.status === 'running') {
    return res.json({
      success: true, ready: false, mode: 'convert', converting: true,
      elapsedMs: Date.now() - existing.startedAt,
    });
  }
  if (existing?.status === 'error') {
    // Let a failure be retried after a minute rather than remembered forever.
    if (Date.now() - existing.startedAt < 60_000) {
      return res.json({ success: true, ready: false, mode: 'convert', error: existing.error });
    }
    jobs.delete(key);
  }

  const job: Job = { status: 'running', startedAt: Date.now() };
  jobs.set(key, job);
  convert(target, key)
    .then(() => { job.status = 'done'; })
    .catch((err: Error) => {
      job.status = 'error';
      job.error = err.message || 'Could not convert this file for preview';
      job.startedAt = Date.now();
      console.error('PPT preview conversion failed:', target, err.message);
    });

  res.json({ success: true, ready: false, mode: 'convert', converting: true, elapsedMs: 0 });
};

/**
 * GET /api/ppt/preview?token=...
 * Streams the converted PDF inline. The browser's own PDF viewer takes it
 * from here, so the file opens in a tab rather than downloading.
 */
export const streamPreview = async (req: AuthRequest, res: Response) => {
  let target: string, stat: fs.Stats, name: string;
  try {
    ({ target, stat, name } = resolveFromToken(req));
  } catch {
    return res.status(401).send('This link is invalid or has expired.');
  }

  const key = cacheKey(target, stat);
  const pdf = cachePath(key);
  if (!fs.existsSync(pdf)) {
    return res.status(409).send('This preview is not ready yet.');
  }

  const pdfName = name.replace(/\.[^.]+$/, '') + '.pdf';
  const size = fs.statSync(pdf).size;

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(pdfName)}`);
  res.setHeader('Content-Length', String(size));
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'private, max-age=3600');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');

  fs.createReadStream(pdf).pipe(res);
};

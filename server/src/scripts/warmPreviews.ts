/**
 * Convert every document in the library to PDF ahead of time.
 *
 * Previews are built on demand and cached, which means the first person to
 * open a given deck waits ten or twenty seconds for it. Running this once
 * removes that wait entirely: by the time anyone clicks a link, the PDF is
 * already sitting in the cache.
 *
 *   npm run warm-previews              # everything not yet converted
 *   npm run warm-previews -- --limit 20
 *
 * Safe to run again at any time; files already converted are skipped in
 * milliseconds. Worth re-running after adding decks to the library.
 */
import fs from 'fs';
import path from 'path';
import { PPT_ROOT } from '../lib/pptPaths';
import { ensurePreview, isConvertible, sofficeBin, previewPlan } from '../controllers/pptPreview';

function walk(dir: string, out: string[] = []): string[] {
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    if (e.name.startsWith('.')) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.isFile() && isConvertible(path.extname(e.name))) out.push(full);
  }
  return out;
}

function human(bytes: number) {
  const u = ['B', 'KB', 'MB', 'GB'];
  let i = 0, n = bytes;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return `${n < 10 && i > 0 ? n.toFixed(1) : Math.round(n)} ${u[i]}`;
}

async function main() {
  if (!sofficeBin()) {
    console.error('LibreOffice is not installed, so nothing can be converted.');
    console.error('Install it with:  apt install -y --no-install-recommends libreoffice-impress libreoffice-writer libreoffice-calc');
    process.exit(1);
  }

  const limitArg = process.argv.indexOf('--limit');
  const limit = limitArg > -1 ? parseInt(process.argv[limitArg + 1], 10) || 0 : 0;

  console.log(`Library: ${PPT_ROOT}`);
  const all = walk(PPT_ROOT);

  // Smallest first, so the library becomes mostly-instant as early as
  // possible rather than after the one 500 MB deck finishes.
  const files = all
    .map((f) => ({ f, size: fs.statSync(f).size }))
    .filter((x) => previewPlan(x.f, x.size).mode === 'convert')
    .sort((a, b) => a.size - b.size);

  const skipped = all.length - files.length;
  const work = limit > 0 ? files.slice(0, limit) : files;

  console.log(`${all.length} document(s) found, ${work.length} to check${skipped ? `, ${skipped} too large to convert` : ''}.\n`);

  let converted = 0, cached = 0, failed = 0;
  const started = Date.now();

  for (let i = 0; i < work.length; i++) {
    const { f, size } = work[i];
    const label = `[${String(i + 1).padStart(String(work.length).length)}/${work.length}] ${path.relative(PPT_ROOT, f)}`;
    const t0 = Date.now();
    try {
      const result = await ensurePreview(f);
      if (result === 'cached') { cached++; console.log(`${label} — already done`); }
      else { converted++; console.log(`${label} — ${human(size)} converted in ${Math.round((Date.now() - t0) / 1000)}s`); }
    } catch (err) {
      failed++;
      console.log(`${label} — FAILED: ${(err as Error).message}`);
    }
  }

  const mins = Math.round((Date.now() - started) / 60000);
  console.log(`\nDone in ${mins} min — ${converted} converted, ${cached} already cached, ${failed} failed.`);
  if (failed) console.log('Failures are usually corrupt or password-protected files; they still download normally.');
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

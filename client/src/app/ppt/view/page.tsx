'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { API_URL } from '../../../lib/api';

const OFFICE = ['ppt', 'pptx', 'pptm', 'pps', 'ppsx', 'odp', 'doc', 'docx', 'xls', 'xlsx'];

/** Microsoft's online viewer refuses anything much over this. */
const OFFICE_LIMIT = 10 * 1024 * 1024;

type PreviewPlan = { mode: 'native' | 'convert' | 'none'; reason?: string };
type Minted = { url: string; token: string; size: number; preview: PreviewPlan };

function formatBytes(b: number) {
  if (!b) return '';
  const u = ['B', 'KB', 'MB', 'GB'];
  let i = 0, n = b;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return `${n < 10 && i > 0 ? n.toFixed(1) : Math.round(n)} ${u[i]}`;
}

function absolute(u: string) {
  return /^https?:\/\//.test(u) ? u : `${window.location.origin}${u}`;
}

/**
 * True inside the Android/iOS shell (see app/capacitor.config.ts), which marks
 * its WebView's user agent. The shell catches a file the WebView will not
 * render and opens it in the phone's own viewer on top of the app, so the
 * redirect below never actually leaves this page there — and saying
 * “Opening…” for ever would look stuck.
 */
function inShell() {
  return typeof navigator !== 'undefined' && navigator.userAgent.includes('EuropackLibraryApp');
}

/** Module level, so it is not a dependency of any hook. */
async function mintLink(filePath: string, disposition: 'inline' | 'attachment'): Promise<Minted> {
  const token = typeof window === 'undefined' ? '' : localStorage.getItem('adminToken') || '';
  const res = await fetch(`${API_URL}/ppt/link`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ path: filePath, disposition }),
  });
  const data = await res.json().catch(() => ({ error: 'Bad response from server' }));
  if (!res.ok || data.success === false) throw new Error(data.error || 'Could not open this file');
  return {
    url: absolute(`${API_URL}/ppt/file?token=${encodeURIComponent(data.token)}`),
    token: data.token as string,
    size: (data.size as number) || 0,
    preview: (data.preview as PreviewPlan) || { mode: 'none' },
  };
}

function Shell({ name, size, onDownload, children }: {
  name: string; size: number; onDownload?: () => void; children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col bg-slate-100">
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-slate-900">{name}</p>
          {size > 0 && <p className="text-xs text-slate-500">{formatBytes(size)}</p>}
        </div>
        <div className="flex shrink-0 gap-2">
          {onDownload && (
            <button onClick={onDownload} className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
              Download
            </button>
          )}
          <Link href="/ppt" className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700">
            Library
          </Link>
        </div>
      </header>
      <main className="min-h-0 flex-1 overflow-auto">{children}</main>
    </div>
  );
}

/**
 * Shown while LibreOffice turns a deck into a PDF on the server. A 50 MB
 * PowerPoint takes the better part of a minute the first time; after that the
 * converted copy is cached and the same link opens instantly.
 */
function Converting({ seconds }: { seconds: number }) {
  return (
    <div className="mx-auto max-w-sm p-12 text-center">
      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900" />
      <p className="mt-5 text-sm font-medium text-slate-800">Preparing the preview…</p>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        The file is being converted so it can be read in the browser. This happens once per file —
        opening it again is instant.
      </p>
      {seconds > 8 && (
        <p className="mt-3 text-xs tabular-nums text-slate-400">{seconds}s — large files take longer.</p>
      )}
    </div>
  );
}

function Viewer() {
  const params = useSearchParams();
  const filePath = params.get('path') || '';
  const name = filePath.split('/').pop() || 'File';
  const ext = (name.split('.').pop() || '').toLowerCase();

  const [minted, setMinted] = useState<Minted | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Conversion progress, for Office files that need one.
  const [pdfUrl, setPdfUrl] = useState('');
  const [convertError, setConvertError] = useState('');
  const [seconds, setSeconds] = useState(0);
  const stopped = useRef(false);

  useEffect(() => {
    if (!filePath) return;
    let cancelled = false;
    mintLink(filePath, 'inline')
      .then((r) => { if (!cancelled) setMinted(r); })
      .catch((e: unknown) => { if (!cancelled) setError(e instanceof Error ? e.message : 'Could not open this file'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [filePath]);

  /**
   * Conversion is started and watched from here rather than being waited on
   * inside one request: a 50 MB deck takes longer to convert than a reverse
   * proxy will hold a connection open.
   */
  useEffect(() => {
    if (!minted || minted.preview.mode !== 'convert') return;
    stopped.current = false;

    const statusUrl = `${API_URL}/ppt/preview-status?token=${encodeURIComponent(minted.token)}`;
    const started = Date.now();
    let timer: ReturnType<typeof setTimeout>;

    const tick = async () => {
      if (stopped.current) return;
      setSeconds(Math.round((Date.now() - started) / 1000));
      try {
        const res = await fetch(statusUrl);
        const data = await res.json();
        if (stopped.current) return;
        if (data.ready) {
          setPdfUrl(absolute(`${API_URL}/ppt/preview?token=${encodeURIComponent(minted.token)}`));
          return;
        }
        if (data.error) {
          setConvertError(String(data.error));
          return;
        }
      } catch {
        // A single failed poll is not a failed conversion; keep watching.
      }
      // Six minutes is past the server's own conversion timeout.
      if (Date.now() - started > 6 * 60 * 1000) {
        setConvertError('The preview is taking too long. Download the file to open it instead.');
        return;
      }
      timer = setTimeout(tick, 2000);
    };

    tick();
    return () => { stopped.current = true; clearTimeout(timer); };
  }, [minted]);

  /**
   * Once there is something the browser itself can render, give it the whole
   * tab rather than showing it inside a frame. Chrome's own PDF and image
   * viewers have proper zoom, search, print and download, they work the same
   * on a phone, and this is what anyone opening a shared link expects.
   *
   * replace() rather than assign(), so Back goes to wherever they came from
   * instead of landing here and bouncing straight out again.
   */
  useEffect(() => {
    if (minted?.preview.mode === 'native') window.location.replace(minted.url);
  }, [minted]);

  useEffect(() => {
    if (pdfUrl) window.location.replace(pdfUrl);
  }, [pdfUrl]);

  const download = () => {
    mintLink(filePath, 'attachment')
      .then((r) => { window.location.href = r.url; })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Could not download'));
  };

  if (!filePath) return <Shell name="No file" size={0}><p className="p-8 text-center text-sm text-red-600">No file was given.</p></Shell>;
  if (loading) return <Shell name={name} size={0}><p className="p-8 text-center text-sm text-slate-500">Opening…</p></Shell>;
  if (error || !minted) return <Shell name={name} size={0}><p className="p-8 text-center text-sm text-red-600">{error || 'Could not open this file'}</p></Shell>;

  const { url, size, preview } = minted;

  // Derived rather than held in state: a conversion is running exactly when
  // this file needs one and has neither finished nor failed.
  const converting = preview.mode === 'convert' && !pdfUrl && !convertError;

  let body: React.ReactNode;
  if (preview.mode === 'native' || pdfUrl) {
    body = inShell() ? (
      <div className="mx-auto max-w-md p-10 text-center">
        <p className="text-sm leading-relaxed text-slate-600">
          Opened in the phone’s viewer. Close it to come back here.
        </p>
        <button
          onClick={() => window.location.assign(pdfUrl || url)}
          className="mt-5 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Open again
        </button>
      </div>
    ) : (
      // The redirect above is already under way; this is only on screen for the
      // moment it takes.
      <p className="p-8 text-center text-sm text-slate-500">Opening…</p>
    );
  } else if (converting) {
    body = <Converting seconds={seconds} />;
  } else if (
    OFFICE.includes(ext) &&
    size <= OFFICE_LIMIT &&
    !/^(localhost|127\.0\.0\.1|\[::1\]|.*\.local)$/i.test(window.location.hostname)
  ) {
    // Fallback for when the server cannot convert: Microsoft fetches the file
    // itself, so this only works on the live site and only up to ~10 MB.
    body = (
      <iframe
        src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
        title={name}
        className="h-full w-full border-0"
        allowFullScreen
      />
    );
  } else {
    body = (
      <div className="mx-auto max-w-md p-10 text-center">
        <p className="text-sm leading-relaxed text-slate-600">
          {convertError || preview.reason || 'This file type has no browser preview.'}
        </p>
        <button onClick={download} className="mt-5 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
          Download
        </button>
      </div>
    );
  }

  return <Shell name={name} size={size} onDownload={download}>{body}</Shell>;
}

export default function ViewPage() {
  return (
    <Suspense fallback={<p className="p-8 text-center text-sm text-slate-500">Opening…</p>}>
      <Viewer />
    </Suspense>
  );
}

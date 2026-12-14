'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { API_URL } from '../../../lib/api';

const OFFICE = ['ppt', 'pptx', 'pptm', 'pps', 'ppsx', 'doc', 'docx', 'xls', 'xlsx'];
const IMAGE = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'bmp', 'avif'];
const VIDEO = ['mp4', 'mov', 'webm', 'm4v'];
const AUDIO = ['mp3', 'wav', 'm4a', 'aac', 'ogg'];
const TEXTY = ['txt', 'csv'];

/** Microsoft's viewer refuses anything much over this. */
const OFFICE_LIMIT = 10 * 1024 * 1024;

function formatBytes(b: number) {
  if (!b) return '';
  const u = ['B', 'KB', 'MB', 'GB'];
  let i = 0, n = b;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return `${n < 10 && i > 0 ? n.toFixed(1) : Math.round(n)} ${u[i]}`;
}

/** Module level, so it is not a dependency of any hook. */
async function mintLink(filePath: string, disposition: 'inline' | 'attachment') {
  const token = typeof window === 'undefined' ? '' : localStorage.getItem('adminToken') || '';
  const res = await fetch(`${API_URL}/ppt/link`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ path: filePath, disposition }),
  });
  const data = await res.json().catch(() => ({ error: 'Bad response from server' }));
  if (!res.ok || data.success === false) throw new Error(data.error || 'Could not open this file');
  const u = `${API_URL}/ppt/file?token=${encodeURIComponent(data.token)}`;
  return {
    url: /^https?:\/\//.test(u) ? u : `${window.location.origin}${u}`,
    size: (data.size as number) || 0,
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

function Viewer() {
  const params = useSearchParams();
  const filePath = params.get('path') || '';
  const name = filePath.split('/').pop() || 'File';
  const ext = (name.split('.').pop() || '').toLowerCase();

  const [state, setState] = useState<{ url: string; size: number } | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!filePath) return;
    let cancelled = false;
    mintLink(filePath, 'inline')
      .then((r) => { if (!cancelled) setState(r); })
      .catch((e: unknown) => { if (!cancelled) setError(e instanceof Error ? e.message : 'Could not open this file'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [filePath]);

  const download = () => {
    mintLink(filePath, 'attachment')
      .then((r) => { window.location.href = r.url; })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Could not download'));
  };

  if (!filePath) return <Shell name="No file" size={0}><p className="p-8 text-center text-sm text-red-600">No file was given.</p></Shell>;
  if (loading) return <Shell name={name} size={0}><p className="p-8 text-center text-sm text-slate-500">Opening…</p></Shell>;
  if (error || !state) return <Shell name={name} size={0}><p className="p-8 text-center text-sm text-red-600">{error || 'Could not open this file'}</p></Shell>;

  const { url, size } = state;
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\]|.*\.local)$/i.test(window.location.hostname);
  const isOffice = OFFICE.includes(ext);
  const officeTooBig = size > OFFICE_LIMIT;

  let body: React.ReactNode;
  if (IMAGE.includes(ext)) {
    // eslint-disable-next-line @next/next/no-img-element
    body = <img src={url} alt={name} className="mx-auto max-h-full max-w-full object-contain" />;
  } else if (VIDEO.includes(ext)) {
    body = <video src={url} controls className="mx-auto max-h-full max-w-full" />;
  } else if (AUDIO.includes(ext)) {
    body = <div className="p-10"><audio src={url} controls className="mx-auto w-full max-w-md" /></div>;
  } else if (ext === 'pdf' || TEXTY.includes(ext)) {
    body = <iframe src={url} title={name} className="h-full w-full border-0" />;
  } else if (isOffice && !isLocal && !officeTooBig) {
    // Microsoft fetches the file itself, so this only works on the live site.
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
          {isOffice && isLocal
            ? 'PowerPoint and Word files are previewed by Microsoft’s online viewer, which fetches the file over the internet. That cannot reach localhost, so previewing will start working once the site is live.'
            : isOffice && officeTooBig
              ? `At ${formatBytes(size)} this is past the ~10 MB ceiling of Microsoft’s online viewer. Download it to open in PowerPoint.`
              : 'This file type has no browser preview.'}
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

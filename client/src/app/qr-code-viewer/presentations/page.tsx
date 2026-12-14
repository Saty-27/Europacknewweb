'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Download, Eye, Share2, ArrowLeft, Loader2, FileText, Image as ImageIcon, File, Check } from 'lucide-react';
import { API_URL, fetchAPI } from '@/lib/api';
import { DEFAULT_QR_SLUG } from '@/lib/qrProfile';

/**
 * The viewer's presentation browser.
 *
 * Read-only by construction, not by hiding buttons: the API routes that upload,
 * rename and delete are all behind `protect`, while search, list, stream and
 * the share-link mint are public. Nothing on this page could delete a file even
 * if someone called it directly without a session.
 *
 * The folder restriction is read from the PUBLISHED PROFILE, never from the
 * URL. An earlier draft took it from a `?path=` query parameter, which any
 * viewer could simply edit — and since the library's folders are customer
 * names, editing it would have walked straight into another client's decks.
 * The scope is only as good as the place it is read from.
 */

interface Entry {
  name: string;
  path: string;
  dir: string;
  isDir: boolean;
  size: number;
  modified: string;
  ext: string;
  category: string;
}

const FILTERS: { id: string; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'pdf', label: 'PDF' },
  { id: 'slides', label: 'Slides' },
  { id: 'doc', label: 'Documents' },
  { id: 'sheet', label: 'Spreadsheets' },
  { id: 'image', label: 'Images' },
  { id: 'cad', label: 'Drawings' },
];

function prettySize(n: number): string {
  if (!n) return '';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function FileGlyph({ category }: { category: string }) {
  if (category === 'image') return <ImageIcon size={18} />;
  if (category === 'pdf' || category === 'doc') return <FileText size={18} />;
  return <File size={18} />;
}

export default function PresentationsPage() {
  const [scope, setScope] = useState<string | null>(null);
  const [allowed, setAllowed] = useState<boolean | null>(null);

  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [shared, setShared] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState('');

  const origin = useMemo(() => API_URL.replace(/\/api\/?$/, ''), []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchAPI(`/qr/${DEFAULT_QR_SLUG}`);
        if (res?.success) {
          setAllowed(Boolean(res.profile?.showPresentations));
          setScope(String(res.profile?.presentationFolder || ''));
          return;
        }
      } catch {
        /* fall through */
      }
      setAllowed(false);
      setScope('');
    })();
  }, []);

  const run = useCallback(async () => {
    if (scope === null || allowed !== true) return;
    setLoading(true);
    setErr('');
    try {
      const qs = new URLSearchParams();
      if (q.trim()) qs.set('q', q.trim());
      if (filter !== 'all') qs.set('category', filter);
      qs.set('pageSize', '60');

      // Through /qr/:slug/presentations, never /ppt directly: the server
      // rewrites the folder scope there. No scope is sent from here, because
      // anything sent from here could be changed from here.
      const endpoint =
        q.trim() || filter !== 'all'
          ? `/qr/${DEFAULT_QR_SLUG}/presentations/search?${qs.toString()}`
          : `/qr/${DEFAULT_QR_SLUG}/presentations`;

      const res = await fetchAPI(endpoint);
      if (res?.success) {
        const rows: Entry[] = (res.entries || []).filter((e: Entry) => !e.isDir);
        // The library root holds hundreds of files. Rendering them all at once
        // is slow on a phone and useless to read, so the first page is capped
        // and the count below tells the viewer to narrow the search.
        setEntries(rows.slice(0, 60));
        setTotal(typeof res.total === 'number' ? res.total : rows.length);
      } else {
        setErr('Could not load the library.');
      }
    } catch {
      setErr('Could not reach the library.');
    } finally {
      setLoading(false);
    }
  }, [q, filter, scope, allowed]);

  // Debounced, so typing does not fire a request per keystroke.
  useEffect(() => {
    const t = window.setTimeout(run, 280);
    return () => window.clearTimeout(t);
  }, [run]);

  // Nothing is fetched until the profile has said yes.
  if (allowed === null) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-50">
        <Loader2 className="animate-spin text-[#FF6600]" size={26} />
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-2xl mx-auto px-5 pt-28 pb-20 text-center">
          <h1 className="text-2xl font-black text-slate-900 mb-3">Presentations are not being shared</h1>
          <p className="text-slate-500 mb-8">Ask your Europack contact if you need a document from here.</p>
          <Link href="/qr-code-viewer" className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6600]">
            <ArrowLeft size={15} /> Back
          </Link>
        </div>
      </main>
    );
  }

  async function mintLink(entry: Entry, disposition: 'inline' | 'attachment'): Promise<string | null> {
    try {
      const res = await fetchAPI(`/qr/${DEFAULT_QR_SLUG}/presentations/link`, {
        method: 'POST',
        body: JSON.stringify({ path: entry.path, disposition }),
      });
      if (res?.success && res.url) return `${origin}${res.url}`;
    } catch {
      /* fall through */
    }
    return null;
  }

  async function open(entry: Entry) {
    setBusy(entry.path);
    const url = await mintLink(entry, 'inline');
    setBusy(null);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
    else setErr('That file could not be opened.');
  }

  async function download(entry: Entry) {
    setBusy(entry.path);
    const url = await mintLink(entry, 'attachment');
    setBusy(null);
    if (url) window.location.href = url;
    else setErr('That file could not be downloaded.');
  }

  async function share(entry: Entry) {
    setBusy(entry.path);
    const url = await mintLink(entry, 'inline');
    setBusy(null);
    if (!url) {
      setErr('A share link could not be created.');
      return;
    }
    // The native sheet where there is one; the clipboard otherwise.
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: entry.name, url });
        return;
      } catch {
        /* dismissed — fall back to copying */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShared(entry.path);
      window.setTimeout(() => setShared(null), 2400);
    } catch {
      setErr('Could not copy the link.');
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-5 pt-28 pb-20">
        <Link href="/qr-code-viewer" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#FF6600] mb-7 transition">
          <ArrowLeft size={15} /> Back
        </Link>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">Presentations</h1>
        <p className="text-slate-600 mb-8 leading-relaxed">
          Search by name or file type. You can open, download and share anything here — nothing can be changed or removed.
          {scope && <span className="block mt-1 text-sm text-slate-400">Showing the {scope} folder.</span>}
        </p>

        <div className="sticky top-20 z-20 bg-slate-50/95 backdrop-blur pb-4 -mx-1 px-1">
          <div className="relative mb-3">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, or type pdf, dwg, jpg…"
              aria-label="Search presentations"
              className="w-full pl-11 pr-4 py-4 rounded-2xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF6600] focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`shrink-0 px-4 py-2 rounded-xl text-[12px] font-bold uppercase tracking-wider transition ${
                  filter === f.id ? 'bg-slate-900 text-white' : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {err && <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 my-5">{err}</p>}

        {loading ? (
          <div className="py-20 grid place-items-center"><Loader2 className="animate-spin text-[#FF6600]" size={26} /></div>
        ) : entries.length === 0 ? (
          <p className="text-center text-slate-400 py-20 text-sm">Nothing matches that. Try a shorter word, or a file type like pdf.</p>
        ) : (
          <>
            <p className="text-[12px] font-bold uppercase tracking-wider text-slate-400 my-5">
              {total > entries.length
                ? `First ${entries.length} of ${total} — search to narrow`
                : `${entries.length} file${entries.length === 1 ? '' : 's'}`}
            </p>
            <ul className="space-y-3">
              {entries.map((e) => (
                <li key={e.path} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 sm:p-5">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF6600] grid place-items-center shrink-0">
                      <FileGlyph category={e.category} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-slate-900 text-sm leading-snug break-words">{e.name}</p>
                      <p className="text-[12px] text-slate-400 mt-1">
                        {e.dir ? `${e.dir} · ` : ''}{e.ext ? `${e.ext.toUpperCase()} · ` : ''}{prettySize(e.size)}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    {[
                      { fn: () => open(e), icon: <Eye size={14} />, label: 'View' },
                      { fn: () => download(e), icon: <Download size={14} />, label: 'Download' },
                      {
                        fn: () => share(e),
                        icon: shared === e.path ? <Check size={14} /> : <Share2 size={14} />,
                        label: shared === e.path ? 'Copied' : 'Share',
                      },
                    ].map((b) => (
                      <button
                        key={b.label}
                        type="button"
                        onClick={b.fn}
                        disabled={busy === e.path}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-[12px] font-bold hover:border-[#FF6600] hover:text-[#FF6600] disabled:opacity-50 transition"
                      >
                        {busy === e.path ? <Loader2 size={13} className="animate-spin" /> : b.icon}
                        {b.label}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}

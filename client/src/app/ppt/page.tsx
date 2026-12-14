'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import { API_URL } from '../../lib/api';

type Entry = {
  name: string; path: string; dir?: string; isDir: boolean;
  size: number; modified: string; ext: string; category?: string; score?: number;
};
type Quota = { used: number; limit: number; free: number; percent: number; full: boolean };
type Stats = { files: number; bytes: number; decks: number; categories: Record<string, { files: number; bytes: number }>; quota?: Quota };
type Mode = 'folder' | 'category' | 'search';
type ShareInfo = {
  entry: Entry;
  kind: 'file' | 'folder';
  /** The page a recipient opens: the viewer for a file, the folder for a folder. */
  openUrl: string;
  /** The signed direct link: the file itself, or the folder as a zip. */
  downloadUrl: string;
  size: number;
  files?: number;
  tooBigToZip?: boolean;
};
type View = { kind: 'folder'; path: string } | { kind: 'category'; key: string };

const SECTIONS = [
  { key: 'folder', label: 'Folders' }, { key: 'all', label: 'All files' },
  { key: 'deck', label: 'Presentations' }, { key: 'pdf', label: 'PDF' },
  { key: 'image', label: 'Images' }, { key: 'video', label: 'Video' },
  { key: 'email', label: 'Email' }, { key: 'doc', label: 'Documents' },
  { key: 'sheet', label: 'Spreadsheets' }, { key: 'audio', label: 'Audio' },
  { key: 'archive', label: 'Archives' }, { key: 'other', label: 'Other' },
];

const TYPE_STYLE: Record<string, string> = {
  deck: 'bg-orange-50 text-orange-700 ring-orange-200',
  pdf: 'bg-red-50 text-red-700 ring-red-200',
  image: 'bg-sky-50 text-sky-700 ring-sky-200',
  video: 'bg-violet-50 text-violet-700 ring-violet-200',
  email: 'bg-amber-50 text-amber-700 ring-amber-200',
  doc: 'bg-blue-50 text-blue-700 ring-blue-200',
  sheet: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  audio: 'bg-pink-50 text-pink-700 ring-pink-200',
  archive: 'bg-slate-100 text-slate-600 ring-slate-200',
  other: 'bg-slate-100 text-slate-600 ring-slate-200',
};


function formatBytes(b: number) {
  if (!b) return '';
  const u = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = 0, n = b;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return `${n < 10 && i > 0 ? n.toFixed(1) : Math.round(n)} ${u[i]}`;
}

/**
 * A rough, readable time. Deliberately coarse past a minute: an ETA derived
 * from a fluctuating transfer rate is not accurate to the second, and
 * printing "4m 37s" claims a precision that is not there.
 */
function formatDuration(seconds: number): string {
  if (!isFinite(seconds) || seconds <= 0) return '';
  if (seconds < 10) return 'a few seconds';
  if (seconds < 60) return `${Math.round(seconds / 5) * 5}s`;
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `about ${mins} minute${mins === 1 ? '' : 's'}`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return `about ${hrs}h${rem ? ` ${rem}m` : ''}`;
}
function formatDate(iso: string) {
  try { return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch { return ''; }
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5 text-slate-400">
      <path fill="currentColor" d="M2 5.5A1.5 1.5 0 0 1 3.5 4h3.19a1.5 1.5 0 0 1 1.06.44l.87.87a1.5 1.5 0 0 0 1.06.44h6.82A1.5 1.5 0 0 1 18 7.25v7.25a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 14.5v-9Z" />
    </svg>
  );
}
function SearchIcon({ spinning }: { spinning: boolean }) {
  return spinning ? (
    <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4 animate-spin text-orange-500">
      <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.25" />
      <path d="M17 10a7 7 0 0 0-7-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4 text-slate-400">
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M12.5 12.5 17 17M14 8.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
      <path d="M12.04 2A9.9 9.9 0 0 0 2.1 11.9a9.8 9.8 0 0 0 1.35 4.96L2 22l5.3-1.38a9.9 9.9 0 0 0 4.74 1.2h.01a9.9 9.9 0 0 0 9.93-9.9A9.9 9.9 0 0 0 12.04 2Zm0 18.05h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.81.83-3.03-.2-.31a8.2 8.2 0 0 1-1.26-4.38 8.23 8.23 0 1 1 8.22 8.24Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12s-.64.8-.79.97c-.14.16-.29.18-.54.06a6.73 6.73 0 0 1-3.36-2.94c-.25-.43.25-.4.72-1.33.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.48a.92.92 0 0 0-.67.31A2.8 2.8 0 0 0 6.97 9.5a4.87 4.87 0 0 0 1.02 2.58 11.15 11.15 0 0 0 4.27 3.78c1.59.68 2.21.74 3 .62.48-.07 1.47-.6 1.68-1.19.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
      <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="M2.5 5.5h15v9h-15z" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="m2.5 6 7.5 5 7.5-5" />
    </svg>
  );
}
function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
      <path d="M21.9 4.3 18.7 19.4c-.24 1.07-.88 1.33-1.78.83l-4.92-3.63-2.37 2.29c-.27.26-.49.48-1 .48l.35-5.02 9.13-8.25c.4-.35-.09-.55-.62-.2L6.2 13.07 1.35 11.55c-1.06-.33-1.08-1.06.22-1.57L20.53 2.7c.88-.32 1.65.2 1.37 1.6Z" />
    </svg>
  );
}
function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5">
      <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M10 3v9m0 0 3.5-3.5M10 12 6.5 8.5M3.5 14.5v1A1.5 1.5 0 0 0 5 17h10a1.5 1.5 0 0 0 1.5-1.5v-1" />
    </svg>
  );
}
function EyeIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5">
      <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M1.8 10S4.7 4.8 10 4.8 18.2 10 18.2 10 15.3 15.2 10 15.2 1.8 10 1.8 10Z" />
      <circle cx="10" cy="10" r="2.3" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
function ShareIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5">
      <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M14.5 6.8a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4ZM5.5 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4ZM14.5 17.6a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4ZM7.5 9.1l5-2.2M7.5 10.9l5 2.2" />
    </svg>
  );
}
function CopyIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5">
      <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" d="M7 7h8.5v8.5H7zM4.5 13V4.5H13" />
    </svg>
  );
}

function Library() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [mode, setMode] = useState<Mode>('folder');
  const [section, setSection] = useState('folder');
  const [path, setPath] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [crumbs, setCrumbs] = useState<{ name: string; path: string }[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [exact, setExact] = useState(0);

  const [loading, setLoading] = useState(true);
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState<Stats | null>(null);
  const [took, setTook] = useState<number | null>(null);

  const [query, setQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [searchHere, setSearchHere] = useState(true); // scope search to the open folder
  const [sort, setSort] = useState('name');

  const [share, setShare] = useState<ShareInfo | null>(null);
  const [selected, setSelected] = useState<Record<string, Entry>>({});
  /**
   * Live upload progress.
   *
   * `phase` matters: once the last byte is sent the browser knows nothing
   * more, but the server is still writing files — for a zip it is also
   * unpacking. Showing 100% and freezing there looks like a hang, so the
   * panel says what is actually happening instead of inventing progress for
   * a step it cannot see.
   */
  const [uploads, setUploads] = useState<{
    names: string[];
    pct: number;
    loaded: number;
    total: number;
    bps: number;
    etaSec: number | null;
    phase: 'uploading' | 'processing';
  } | null>(null);

  /**
   * Smoothed transfer rate. The instantaneous rate between two progress
   * events swings wildly — an ETA computed from it jumps between "3 seconds"
   * and "4 minutes" and is useless. This keeps an exponential moving average
   * and ignores samples under 250 ms, where the numbers are mostly noise.
   */
  const rateRef = useRef<{ t: number; loaded: number; bps: number } | null>(null);

  const trackProgress = (loaded: number, total: number) => {
    const now = performance.now();
    const prev = rateRef.current;
    let bps = prev?.bps ?? 0;

    if (!prev) {
      rateRef.current = { t: now, loaded, bps: 0 };
    } else {
      const dt = (now - prev.t) / 1000;
      if (dt >= 0.25) {
        const sample = (loaded - prev.loaded) / dt;
        // 0.3 favours recent samples enough to react, not so much that it
        // chases every fluctuation.
        bps = prev.bps === 0 ? sample : prev.bps * 0.7 + sample * 0.3;
        rateRef.current = { t: now, loaded, bps };
      }
    }

    const remaining = Math.max(0, total - loaded);
    setUploads((u) =>
      u
        ? {
            ...u,
            loaded,
            total,
            bps,
            pct: total ? Math.round((loaded / total) * 100) : 0,
            etaSec: bps > 0 ? remaining / bps : null,
            phase: loaded >= total ? 'processing' : 'uploading',
          }
        : u
    );
  };

  const search = useSearchParams();
  const initialPath = search.get('path') || '';

  const fileInput = useRef<HTMLInputElement>(null);
  const zipInput = useRef<HTMLInputElement>(null);
  const seq = useRef(0);
  const lastView = useRef<View>({ kind: 'folder', path: '' });
  const ctx = useRef({ mode: 'folder' as Mode, section: 'folder', path: '', searchHere: true });
  // Kept in a ref so the debounced search reads current values without
  // re-subscribing the timer on every keystroke. Written after render, not during.
  useEffect(() => {
    ctx.current = { mode, section, path, searchHere };
  });

  const token = () => (typeof window === 'undefined' ? '' : localStorage.getItem('adminToken') || '');

  const api = useCallback(async (endpoint: string, init: RequestInit = {}) => {
    const started = performance.now();
    const res = await fetch(`${API_URL}${endpoint}`, {
      ...init,
      headers: {
        ...(token() ? { Authorization: `Bearer ${token()}` } : {}),
        ...(init.body && !(init.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...((init.headers as Record<string, string>) || {}),
      },
    });
    const data = await res.json().catch(() => ({ error: 'Bad response from server' }));
    if (!res.ok || data.success === false) throw new Error(data.error || `Error ${res.status}`);
    setTook(Math.round(performance.now() - started));
    return data;
  }, []);

  useEffect(() => {
    // Browsing is public; the admin token only decides whether write controls show.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsAdmin(!!localStorage.getItem('adminToken'));
    setMounted(true);
  }, []);

  const refreshStats = useCallback(() => {
    api('/ppt/stats')
      .then((d) => setStats({ files: d.files, bytes: d.bytes, decks: d.decks, categories: d.categories || {}, quota: d.quota }))
      .catch(() => {});
  }, [api]);

  const openFolder = useCallback(async (target: string) => {
    const mine = ++seq.current;
    setLoading(true); setError('');
    try {
      const d = await api(`/ppt/list?path=${encodeURIComponent(target)}`);
      if (mine !== seq.current) return;
      setEntries(d.entries); setCrumbs(d.breadcrumbs); setPath(d.path);
      setSelected({});
      setMode('folder'); setSection('folder'); setPages(1); setPage(1);
      setTotal(d.folders + d.files);
      lastView.current = { kind: 'folder', path: d.path };
      // So the address bar is always a link worth copying. replaceState keeps
      // this out of the history stack and triggers no navigation.
      window.history.replaceState(null, '', d.path ? `/ppt?path=${encodeURIComponent(d.path)}` : '/ppt');
    } catch (err: unknown) {
      if (mine === seq.current) setError(err instanceof Error ? err.message : 'Could not load the folder');
    } finally { if (mine === seq.current) setLoading(false); }
  }, [api]);

  const openCategory = useCallback(async (cat: string, pageNo = 1, sortBy = sort) => {
    const mine = ++seq.current;
    setLoading(true); setError('');
    try {
      const d = await api(`/ppt/browse?category=${encodeURIComponent(cat)}&page=${pageNo}&sort=${sortBy}`);
      if (mine !== seq.current) return;
      setEntries(d.entries); setCrumbs([]); setMode('category'); setSection(cat);
      setSelected({});
      setPage(d.page); setPages(d.pages); setTotal(d.total);
      lastView.current = { kind: 'category', key: cat };
    } catch (err: unknown) {
      if (mine === seq.current) setError(err instanceof Error ? err.message : 'Could not load that section');
    } finally { if (mine === seq.current) setLoading(false); }
  }, [api, sort]);

  const runSearch = useCallback(async (q: string, pageNo = 1) => {
    const mine = ++seq.current;
    setError('');
    const c = ctx.current;
    const scope = c.section === 'folder' ? 'all' : c.section;
    const inFolder = c.searchHere && (c.mode === 'folder' || c.mode === 'search') && lastView.current.kind === 'folder'
      ? lastView.current.path : '';
    try {
      const d = await api(
        `/ppt/search?q=${encodeURIComponent(q)}&category=${encodeURIComponent(scope)}&page=${pageNo}` +
        (inFolder ? `&path=${encodeURIComponent(inFolder)}` : '')
      );
      if (mine !== seq.current) return;
      setEntries(d.entries); setCrumbs([]); setMode('search'); setActiveQuery(d.query);
      setSelected({});
      setExact(d.exact || 0); setPage(d.page); setPages(d.pages); setTotal(d.total);
    } catch (err: unknown) {
      if (mine === seq.current) setError(err instanceof Error ? err.message : 'Search failed');
    } finally { if (mine === seq.current) { setLoading(false); setTyping(false); } }
  }, [api]);

  const restoreView = useCallback(() => {
    const v = lastView.current;
    if (v.kind === 'folder') openFolder(v.path); else openCategory(v.key, 1);
  }, [openFolder, openCategory]);

  useEffect(() => {
    if (!mounted) return;
    // A shared folder link (/ppt?path=Nayara) must land inside that folder.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    openFolder(initialPath);
    refreshStats();
    // initialPath is read once, on mount; later navigation drives the URL instead.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, openFolder, refreshStats]);

  // Live search — runs 180 ms after the last keystroke. The sequence guard
  // means a slow early response can never overwrite a newer one.
  useEffect(() => {
    if (!mounted) return;
    const q = query.trim();
    const id = setTimeout(() => {
      if (q.length < 2) {
        setTyping(false);
        if (ctx.current.mode === 'search') restoreView();
        return;
      }
      runSearch(q);
    }, 180);
    return () => clearTimeout(id);
  }, [query, mounted, runSearch, restoreView, searchHere]);

  const linkFor = async (entry: Entry, disposition: 'attachment' | 'inline' = 'attachment') => {
    const d = await api('/ppt/link', { method: 'POST', body: JSON.stringify({ path: entry.path, disposition }) });
    const url = `${API_URL}/ppt/file?token=${encodeURIComponent(d.token)}`;
    return /^https?:\/\//.test(url) ? url : `${window.location.origin}${url}`;
  };

  const absolute = (u: string) => (/^https?:\/\//.test(u) ? u : `${window.location.origin}${u}`);

  const openShare = async (entry: Entry) => {
    try {
      const d = await api('/ppt/link', {
        method: 'POST',
        body: JSON.stringify({ path: entry.path, disposition: 'attachment' }),
      });
      setShare({
        entry,
        kind: d.kind === 'folder' ? 'folder' : 'file',
        openUrl: absolute(d.browseUrl),
        downloadUrl: absolute(`${API_URL}/ppt/${d.kind === 'folder' ? 'zip' : 'file'}?token=${encodeURIComponent(d.token)}`),
        size: d.size || 0,
        files: d.files,
        tooBigToZip: d.tooBigToZip,
      });
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Could not build the link');
    }
  };

  const download = async (entry: Entry) => {
    try {
      if (!entry.isDir) { window.location.href = await linkFor(entry, 'attachment'); return; }
      const d = await api('/ppt/link', { method: 'POST', body: JSON.stringify({ path: entry.path }) });
      if (d.tooBigToZip) {
        toast.error(`“${entry.name}” is ${formatBytes(d.size)} — too large for one zip. Open it and take what you need.`);
        return;
      }
      toast.success(`Zipping ${d.files} file${d.files === 1 ? '' : 's'} — the download starts shortly`);
      window.location.href = absolute(`${API_URL}/ppt/zip?token=${encodeURIComponent(d.token)}`);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Could not start the download');
    }
  };
  // Every file gets a View. The viewer route decides how to render it:
  // natively for images, video, audio and PDF; via Microsoft's online viewer
  // for Office files; and a download prompt for anything with no preview.
  // Rendered as a real link rather than window.open, so it always lands in a
  // new tab and can never be swallowed by a popup blocker.
  const viewHref = (entry: Entry) => `/ppt/view?path=${encodeURIComponent(entry.path)}`;

  const copyText = async (text: string) => {
    try { await navigator.clipboard.writeText(text); toast.success('Link copied'); }
    catch { window.prompt('Copy this link:', text); }
  };

  const reload = () => {
    if (mode === 'folder') openFolder(path);
    else if (mode === 'category') openCategory(section, page);
    else runSearch(activeQuery, page);
    refreshStats();
  };

  const remove = async (entry: Entry) => {
    const what = entry.isDir ? `the folder “${entry.name}” and everything inside it` : `“${entry.name}”`;
    if (!window.confirm(`Delete ${what}? This cannot be undone.`)) return;
    try {
      await api('/ppt/item', { method: 'DELETE', body: JSON.stringify({ path: entry.path, recursive: entry.isDir }) });
      toast.success('Deleted'); reload();
    } catch (err: unknown) { toast.error(err instanceof Error ? err.message : 'Delete failed'); }
  };

  const selectedList = Object.values(selected);
  const selectedBytes = selectedList.reduce((n, e) => n + (e.size || 0), 0);

  const toggle = (entry: Entry) =>
    setSelected((cur) => {
      const next = { ...cur };
      if (next[entry.path]) delete next[entry.path];
      else next[entry.path] = entry;
      return next;
    });

  const toggleAll = () =>
    setSelected((cur) =>
      Object.keys(cur).length === entries.length
        ? {}
        : Object.fromEntries(entries.map((e) => [e.path, e]))
    );

  const removeSelected = async () => {
    const folders = selectedList.filter((e) => e.isDir).length;
    const summary =
      `Delete ${selectedList.length} item${selectedList.length === 1 ? '' : 's'}` +
      (folders ? ` (${folders} folder${folders === 1 ? '' : 's'}, with everything inside)` : '') +
      (selectedBytes ? `, freeing about ${formatBytes(selectedBytes)}` : '') +
      '?\n\nThis cannot be undone.';
    if (!window.confirm(summary)) return;

    try {
      const d = await api('/ppt/delete-many', {
        method: 'POST',
        body: JSON.stringify({ paths: selectedList.map((e) => e.path), recursive: true }),
      });
      if (d.failed) {
        const first = (d.results || []).find((r: { ok: boolean }) => !r.ok);
        toast.error(`Deleted ${d.deleted}, failed ${d.failed}${first ? ` — ${first.error}` : ''}`);
      } else {
        toast.success(`Deleted ${d.deleted} item${d.deleted === 1 ? '' : 's'} · freed ${formatBytes(d.freed || 0)}`);
      }
      setSelected({});
      reload();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const rename = async (entry: Entry) => {
    const name = window.prompt(`Rename “${entry.name}” to:`, entry.name);
    if (!name || name === entry.name) return;
    try {
      await api('/ppt/rename', { method: 'POST', body: JSON.stringify({ path: entry.path, name }) });
      toast.success('Renamed');
      reload();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Rename failed');
    }
  };

  const newFolder = async () => {
    const name = window.prompt('Name for the new folder');
    if (!name) return;
    try {
      await api('/ppt/folder', { method: 'POST', body: JSON.stringify({ path, name }) });
      toast.success('Folder created'); openFolder(path); refreshStats();
    } catch (err: unknown) { toast.error(err instanceof Error ? err.message : 'Could not create the folder'); }
  };

  const upload = (files: FileList) => {
    const list = Array.from(files);
    const q = stats?.quota;
    const incoming = list.reduce((n, f) => n + f.size, 0);
    if (q && q.used + incoming > q.limit) {
      toast.error(
        `Storage is full — ${formatBytes(q.used)} of ${formatBytes(q.limit)} used, and this needs ` +
        `${formatBytes(incoming)}. Delete something first.`
      );
      return;
    }
    rateRef.current = null;
    setUploads({
      names: list.map((f) => f.name),
      pct: 0, loaded: 0, total: incoming, bps: 0, etaSec: null, phase: 'uploading',
    });
    const form = new FormData();
    list.forEach((f) => form.append('files', f));
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/ppt/upload?path=${encodeURIComponent(mode === 'folder' ? path : '')}`);
    xhr.setRequestHeader('Authorization', `Bearer ${token()}`);
    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable) trackProgress(ev.loaded, ev.total);
    };
    xhr.onload = () => {
      setUploads(null);
      if (xhr.status >= 200 && xhr.status < 300) { toast.success(`Uploaded ${list.length} file${list.length > 1 ? 's' : ''}`); reload(); }
      else {
        let msg = `Upload failed (${xhr.status})`;
        try { msg = JSON.parse(xhr.responseText).error || msg; } catch {}
        toast.error(msg);
      }
    };
    xhr.onerror = () => { setUploads(null); toast.error('Upload failed — connection lost'); };
    xhr.send(form);
  };


  /**
   * Import a .zip and unpack it into the current folder.
   *
   * Separate from `upload` because the two behave differently: a normal
   * upload adds the files you picked, while this one adds whatever the
   * archive turns out to contain. It therefore reports what actually landed,
   * and names anything the server refused.
   */
  const importZip = (file: File) => {
    if (!/\.zip$/i.test(file.name)) {
      toast.error('Pick a .zip archive');
      return;
    }
    const q = stats?.quota;
    // A zip's compressed size is a floor, not the real cost — the contents
    // are what land on disk. Warn on the obvious case; the server enforces.
    if (q && q.used + file.size > q.limit) {
      toast.error(
        `Storage is full — ${formatBytes(q.used)} of ${formatBytes(q.limit)} used. Delete something first.`
      );
      return;
    }

    rateRef.current = null;
    setUploads({
      names: [file.name],
      pct: 0, loaded: 0, total: file.size, bps: 0, etaSec: null, phase: 'uploading',
    });
    const form = new FormData();
    form.append('archive', file);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/ppt/import-zip?path=${encodeURIComponent(mode === 'folder' ? path : '')}`);
    xhr.setRequestHeader('Authorization', `Bearer ${token()}`);
    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable) trackProgress(ev.loaded, ev.total);
    };
    xhr.onload = () => {
      setUploads(null);
      let body: any = {};
      try { body = JSON.parse(xhr.responseText); } catch {}
      if (xhr.status >= 200 && xhr.status < 300 && body.success) {
        const skipped = body.skippedCount ? `, ${body.skippedCount} skipped` : '';
        toast.success(`Unpacked ${body.extracted} file${body.extracted === 1 ? '' : 's'} (${body.readable})${skipped}`);
        if (body.skippedCount) console.warn('Skipped entries:', body.skipped);
        reload(); refreshStats();
      } else {
        toast.error(body.error || `Import failed (${xhr.status})`, { duration: 8000 });
      }
    };
    xhr.onerror = () => { setUploads(null); toast.error('Import failed — connection lost'); };
    xhr.send(form);
  };

  if (!mounted) return null;

  const countFor = (k: string) => (k === 'folder' ? null : k === 'all' ? stats?.files : stats?.categories?.[k]?.files);
  const scopeLabel = searchHere && path ? path.split('/').pop() : null;

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" toastOptions={{ style: { fontSize: '13px' } }} />

      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <h1 className="text-[15px] font-semibold tracking-tight text-slate-900">Presentation Library</h1>
              <p className="mt-0.5 text-[13px] tabular-nums text-slate-500">
                {stats ? (
                  <>
                    {stats.decks.toLocaleString('en-IN')} presentations
                    <span className="mx-1.5 text-slate-300">·</span>{stats.files.toLocaleString('en-IN')} files
                    <span className="mx-1.5 text-slate-300">·</span>{formatBytes(stats.bytes)}
                  </>
                ) : <span className="text-slate-400">Loading…</span>}
              </p>
            </div>
            {isAdmin && (
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button onClick={newFolder} className="rounded-md border border-slate-200 px-3 py-1.5 text-[13px] font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50">
                  New folder
                </button>
                <button
                  onClick={() => fileInput.current?.click()}
                  disabled={!!stats?.quota?.full}
                  title={stats?.quota?.full ? 'Storage is full — delete something first' : undefined}
                  className="rounded-md bg-slate-900 px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Upload
                </button>
                <input ref={fileInput} type="file" multiple hidden onChange={(e) => e.target.files?.length && upload(e.target.files)} />

                {/* Import a zip. Offered beside Upload rather than inside it,
                    because the two do different things: Upload adds the files
                    you picked; this unpacks an archive and adds whatever it
                    holds, folders included. */}
                <button
                  type="button"
                  onClick={() => zipInput.current?.click()}
                  disabled={Boolean(stats?.quota?.full)}
                  title={stats?.quota?.full ? 'Storage is full — delete something first' : 'Upload a .zip and unpack it here'}
                  className="rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-[13px] font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300"
                >
                  Import zip
                </button>
                <input
                  ref={zipInput}
                  type="file"
                  accept=".zip,application/zip"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) importZip(f);
                    e.target.value = '';
                  }}
                />
              </div>
            )}
          </div>

          {stats?.quota && (
            <div className="pb-3">
              <div className="flex items-baseline justify-between text-xs tabular-nums">
                <span className={stats.quota.percent >= 100 ? 'font-medium text-red-600' : stats.quota.percent >= 80 ? 'font-medium text-amber-600' : 'text-slate-500'}>
                  {formatBytes(stats.quota.used)} of {formatBytes(stats.quota.limit)} used
                  {stats.quota.full
                    ? ' — full, delete something before uploading'
                    : ` · ${formatBytes(stats.quota.free)} free`}
                </span>
                <span className="text-slate-400">{stats.quota.percent}%</span>
              </div>
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full transition-all ${stats.quota.percent >= 100 ? 'bg-red-500' : stats.quota.percent >= 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${Math.min(100, stats.quota.percent)}%` }}
                />
              </div>
            </div>
          )}

          <div className="relative pb-2">
            <span className="pointer-events-none absolute left-3 top-2.5"><SearchIcon spinning={typing} /></span>
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setTyping(e.target.value.trim().length >= 2); }}
              placeholder={scopeLabel ? `Search inside “${scopeLabel}” — results as you type` : 'Search by name — results appear as you type'}
              className="w-full rounded-md border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-9 text-[13px] text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
            />
            {query && (
              <button onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2.5 top-1.5 rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="m5 5 10 10M15 5 5 15" /></svg>
              </button>
            )}
          </div>

          {path && (
            <label className="flex cursor-pointer items-center gap-1.5 pb-2 text-xs text-slate-500">
              <input type="checkbox" checked={searchHere} onChange={(e) => setSearchHere(e.target.checked)} className="h-3 w-3 accent-slate-900" />
              Search only inside <span className="font-medium text-slate-700">{path.split('/').pop()}</span>
            </label>
          )}

          <div className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-2.5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SECTIONS.map((s) => {
              const n = countFor(s.key);
              if (s.key !== 'folder' && s.key !== 'all' && !n) return null;
              const active = section === s.key && mode !== 'search';
              return (
                <button
                  key={s.key}
                  onClick={() => { setQuery(''); if (s.key === 'folder') openFolder(''); else openCategory(s.key, 1); }}
                  className={`shrink-0 rounded-md px-2.5 py-1 text-[13px] transition-colors ${active ? 'bg-slate-900 font-medium text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  {s.label}
                  {n != null && <span className={`ml-1.5 tabular-nums ${active ? 'text-white/60' : 'text-slate-400'}`}>{n.toLocaleString('en-IN')}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {uploads && (
        <style>{`
          @keyframes ppt-indeterminate {
            0%   { transform: translateX(-100%); }
            100% { transform: translateX(400%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .ppt-indet { animation: none !important; width: 100% !important; opacity: .6; }
          }
        `}</style>
      )}

      {uploads && (
        <div className="mx-auto max-w-5xl px-4 pt-4 sm:px-6">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4">
            <div className="flex items-baseline justify-between gap-3">
              <p className="min-w-0 truncate text-[13px] font-medium text-slate-800">
                {uploads.phase === 'processing'
                  ? 'Upload complete — the server is saving it'
                  : `Uploading ${uploads.names.length} file${uploads.names.length > 1 ? 's' : ''}`}
              </p>
              <span className="shrink-0 text-[13px] font-medium tabular-nums text-slate-700">
                {uploads.phase === 'processing' ? '' : `${uploads.pct}%`}
              </span>
            </div>

            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              {uploads.phase === 'processing' ? (
                /* Indeterminate on purpose. The browser cannot see how far
                   the server has got through writing or unpacking, and a bar
                   that sits frozen at 100% reads as a hang. */
                <div className="ppt-indet h-full w-1/3 animate-[ppt-indeterminate_1.1s_ease-in-out_infinite] rounded-full bg-orange-500" />
              ) : (
                <div
                  className="h-full rounded-full bg-orange-500 transition-[width] duration-200"
                  style={{ width: `${uploads.pct}%` }}
                />
              )}
            </div>

            {/* Wraps to two lines on a narrow screen instead of overflowing. */}
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs tabular-nums text-slate-600">
              {uploads.phase === 'uploading' ? (
                <>
                  <span className="font-medium text-slate-700">
                    {formatBytes(uploads.loaded)} of {formatBytes(uploads.total)}
                  </span>
                  <span>{formatBytes(Math.max(0, uploads.total - uploads.loaded))} left</span>
                  {uploads.bps > 0 && <span>{formatBytes(uploads.bps)}/s</span>}
                  {uploads.etaSec !== null && uploads.etaSec > 0 && (
                    <span className="text-slate-500">{formatDuration(uploads.etaSec)} remaining</span>
                  )}
                </>
              ) : (
                <span>{formatBytes(uploads.total)} sent · unpacking on the server</span>
              )}
            </div>

            <p className="mt-1.5 truncate text-xs text-slate-500">{uploads.names.join(', ')}</p>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-5xl px-4 py-5 sm:px-6">
        <div className="mb-2.5 flex items-center justify-between gap-3 text-[13px]">
          <div className="flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5">
            {mode === 'folder' && (
              <>
                <button onClick={() => openFolder('')} className={!path ? 'font-medium text-slate-900' : 'text-slate-500 hover:text-slate-900'}>Library</button>
                {crumbs.map((c, i) => (
                  <span key={c.path} className="flex items-center gap-1">
                    <span className="text-slate-300">/</span>
                    <button onClick={() => openFolder(c.path)} className={i === crumbs.length - 1 ? 'font-medium text-slate-900' : 'text-slate-500 hover:text-slate-900'}>{c.name}</button>
                  </span>
                ))}
              </>
            )}
            {mode === 'category' && (
              <span className="text-slate-500">
                <span className="font-medium text-slate-900">{SECTIONS.find((s) => s.key === section)?.label}</span>
                <span className="mx-1.5 text-slate-300">·</span>{total.toLocaleString('en-IN')} files
              </span>
            )}
            {mode === 'search' && (
              <span className="text-slate-500">
                <span className="font-medium tabular-nums text-slate-900">{total.toLocaleString('en-IN')}</span> result{total === 1 ? '' : 's'} for “{activeQuery}”
                {exact > 0 && <span className="ml-2 text-emerald-600">{exact} exact</span>}
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-3 text-xs text-slate-400">
            {mode === 'folder' && path && (
              <button
                onClick={() => openShare({ name: path.split('/').pop() || path, path, isDir: true, size: 0, modified: '', ext: '' })}
                className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <ShareIcon />Share this folder
              </button>
            )}
            {took != null && <span className="tabular-nums">{took} ms</span>}
            {mode === 'category' && (
              <select value={sort} onChange={(e) => { setSort(e.target.value); openCategory(section, 1, e.target.value); }}
                className="rounded border border-slate-200 bg-white px-1.5 py-1 text-xs text-slate-600 outline-none focus:border-slate-400">
                <option value="name">Name</option><option value="size">Largest</option><option value="modified">Newest</option>
              </select>
            )}
          </div>
        </div>

        {error && <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">{error}</div>}

        {isAdmin && entries.length > 0 && (
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[13px]">
            <label className="flex cursor-pointer items-center gap-1.5 text-slate-600">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 accent-slate-900"
                checked={selectedList.length > 0 && selectedList.length === entries.length}
                ref={(el) => {
                  if (el) el.indeterminate = selectedList.length > 0 && selectedList.length < entries.length;
                }}
                onChange={toggleAll}
              />
              Select all {entries.length} here
            </label>
            {selectedList.length > 0 && (
              <>
                <span className="tabular-nums text-slate-500">
                  {selectedList.length} selected{selectedBytes ? ` · ${formatBytes(selectedBytes)}` : ''}
                </span>
                <button onClick={removeSelected} className="rounded-md border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50">
                  Delete selected
                </button>
                <button onClick={() => setSelected({})} className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-200/60">
                  Clear
                </button>
              </>
            )}
          </div>
        )}

        {loading && entries.length === 0 ? (
          <div className="space-y-px">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 py-2.5">
                <div className="h-7 w-9 animate-pulse rounded bg-slate-100" />
                <div className="flex-1"><div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" /><div className="mt-1.5 h-2.5 w-24 animate-pulse rounded bg-slate-50" /></div>
              </div>
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="py-20 text-center text-[13px] text-slate-500">
            {mode === 'search' ? `Nothing matches “${activeQuery}”.` : 'This folder is empty.'}
          </div>
        ) : (
          <div className={`divide-y divide-slate-100 border-y border-slate-100 transition-opacity ${loading ? 'opacity-50' : ''}`}>
            {/* Rows wrap on a phone. With five action buttons held beside
                the name on one line, the name was truncated to "al…" and the
                row was useless; below sm the actions take their own
                full-width line underneath. */}
            {entries.map((e) => (
              <div key={e.path} className={`group flex flex-wrap items-center gap-x-3 gap-y-2 py-2.5 sm:flex-nowrap ${selected[e.path] ? 'bg-slate-50' : ''}`}>
                {isAdmin && (
                  <input
                    type="checkbox"
                    aria-label={`Select ${e.name}`}
                    className="h-3.5 w-3.5 shrink-0 accent-slate-900"
                    checked={!!selected[e.path]}
                    onChange={() => toggle(e)}
                  />
                )}
                <span className="flex h-7 w-9 shrink-0 items-center justify-center">
                  {e.isDir ? <FolderIcon /> : (
                    <span className={`rounded px-1 py-0.5 text-[9px] font-bold uppercase leading-none tracking-wide ring-1 ring-inset ${TYPE_STYLE[e.category || 'other'] || TYPE_STYLE.other}`}>
                      {e.ext.slice(0, 4)}
                    </span>
                  )}
                </span>

                <div className="min-w-0 flex-1 basis-0">
                  {e.isDir ? (
                    <button onClick={() => openFolder(e.path)} className="block w-full truncate text-left text-[13px] font-medium text-slate-900 hover:text-orange-600">{e.name}</button>
                  ) : (
                    <p className="truncate text-[13px] text-slate-900">
                      {e.name}
                      {e.score === 100 && <span className="ml-1.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600">exact</span>}
                    </p>
                  )}
                  <p className="mt-0.5 truncate text-xs tabular-nums text-slate-400">
                    {mode !== 'folder' && e.dir && <span>{e.dir} · </span>}
                    {e.isDir ? 'Folder' : `${formatBytes(e.size)} · ${formatDate(e.modified)}`}
                  </p>
                </div>

                <div className="flex w-full shrink-0 items-center justify-end gap-0.5 sm:w-auto sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-within:opacity-100">
                  <a
                    href={e.isDir ? `/ppt?path=${encodeURIComponent(e.path)}` : viewHref(e)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <EyeIcon />{e.isDir ? 'Open' : 'View'}
                  </a>
                  <button onClick={() => download(e)} className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">
                    <DownloadIcon />{e.isDir ? 'ZIP' : 'Download'}
                  </button>
                  <button onClick={() => openShare(e)} className="inline-flex items-center gap-1 rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50">
                    <ShareIcon />Share
                  </button>
                  {isAdmin && (
                    <button onClick={() => rename(e)} className="rounded px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900">
                      Rename
                    </button>
                  )}
                  {isAdmin && (
                    <button onClick={() => remove(e)} aria-label={`Delete ${e.name}`} className="rounded p-1.5 text-slate-300 hover:bg-red-50 hover:text-red-600">
                      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="m5 5 10 10M15 5 5 15" /></svg>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {pages > 1 && (
          <div className="mt-5 flex items-center justify-between text-[13px]">
            <button disabled={page <= 1} onClick={() => (mode === 'search' ? runSearch(activeQuery, page - 1) : openCategory(section, page - 1))}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-slate-700 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-40">Previous</button>
            <span className="tabular-nums text-slate-500">Page {page} of {pages}</span>
            <button disabled={page >= pages} onClick={() => (mode === 'search' ? runSearch(activeQuery, page + 1) : openCategory(section, page + 1))}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-slate-700 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-40">Next</button>
          </div>
        )}

        <p className="mt-8 text-xs leading-relaxed text-slate-400">
          This library is open — no sign-in is needed to browse or download. Share links expire after 6 hours.
        </p>
      </main>

      {share && <ShareDialog info={share} onCopy={copyText} onClose={() => setShare(null)} />}
    </div>
  );
}

export default function PptLibraryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <Library />
    </Suspense>
  );
}

/* ------------------------------------------------------------------ */

function ShareDialog({
  info, onCopy, onClose,
}: { info: ShareInfo; onCopy: (t: string) => void; onClose: () => void }) {
  const [canNativeShare, setCanNativeShare] = useState(false);
  const { entry, kind, openUrl, downloadUrl, size, files, tooBigToZip } = info;
  const isFolder = kind === 'folder';

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanNativeShare(typeof navigator !== 'undefined' && !!navigator.share);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const message = `${entry.name}\n${openUrl}`;
  const targets = [
    { label: 'WhatsApp', icon: <WhatsAppIcon />, href: `https://wa.me/?text=${encodeURIComponent(message)}`, tone: 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700' },
    { label: 'Email', icon: <MailIcon />, href: `mailto:?subject=${encodeURIComponent(entry.name)}&body=${encodeURIComponent(message)}`, tone: 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50' },
    { label: 'Telegram', icon: <TelegramIcon />, href: `https://t.me/share/url?url=${encodeURIComponent(openUrl)}&text=${encodeURIComponent(entry.name)}`, tone: 'bg-white text-sky-600 border-slate-200 hover:bg-sky-50' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/30 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-t-xl border border-slate-200 bg-white p-5 shadow-xl sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={`Share ${entry.name}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-2">
            {isFolder && <span className="mt-0.5"><FolderIcon /></span>}
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-slate-900">{entry.name}</p>
              <p className="mt-0.5 text-xs tabular-nums text-slate-500">
                {isFolder
                  ? `Folder · ${(files || 0).toLocaleString('en-IN')} file${files === 1 ? '' : 's'} · ${formatBytes(size)}`
                  : formatBytes(size)}
              </p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-slate-400 hover:bg-slate-100">
            <svg viewBox="0 0 20 20" className="h-4 w-4"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="m5 5 10 10M15 5 5 15" /></svg>
          </button>
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            {isFolder ? 'Send a link to this folder' : 'Send a link to this file'}
          </p>
          <div className="flex gap-1.5">
            <input readOnly value={openUrl} onFocus={(e) => e.currentTarget.select()}
              className="min-w-0 flex-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600 outline-none" />
            <button onClick={() => onCopy(openUrl)} className="inline-flex shrink-0 items-center gap-1 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"><CopyIcon />Copy</button>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {targets.map((t) => (
              <a key={t.label} href={t.href} target="_blank" rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${t.tone}`}>
                {t.icon}{t.label}
              </a>
            ))}
            {canNativeShare && (
              <button
                onClick={() => navigator.share({ title: entry.name, text: entry.name, url: openUrl }).catch(() => {})}
                className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                More apps…
              </button>
            )}
          </div>
          <p className="pt-0.5 text-[11px] leading-relaxed text-slate-400">
            {isFolder
              ? 'This link opens the folder in the library, where they can browse, view and download anything inside it. It does not expire.'
              : 'This link opens the file in the library viewer. It does not expire.'}{' '}
            Instagram has no web link-sharing URL — use <strong>More apps…</strong> on a phone, or paste the copied link into a DM.
          </p>
        </div>

        <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Or take a copy yourself</p>
          {isFolder && tooBigToZip ? (
            <p className="text-[11px] leading-relaxed text-amber-700">
              At {formatBytes(size)} this folder is too large to zip in one download. Open it and take the sub-folders or
              files you need.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              <a href={downloadUrl} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                <DownloadIcon />{isFolder ? `Download all ${(files || 0).toLocaleString('en-IN')} as a ZIP` : 'Download to this computer'}
              </a>
              <a href={openUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                <EyeIcon />Open in a new tab
              </a>
            </div>
          )}
          {isFolder && !tooBigToZip && (
            <p className="text-[11px] leading-relaxed text-slate-400">
              The ZIP is built as it downloads, so a large folder takes a while to start. Files are stored, not
              compressed — decks and PDFs are already compressed, and deflating them would only tax the server.
            </p>
          )}
        </div>

        <p className="mt-4 text-[11px] text-slate-400">The direct download link above stops working in 6 hours.</p>
      </div>
    </div>
  );
}

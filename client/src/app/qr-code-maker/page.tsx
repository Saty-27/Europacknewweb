'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Plus, Trash2, Check, Loader2, ExternalLink, Eye, Link2, Youtube, Package, Presentation } from 'lucide-react';
import { fetchAPI } from '@/lib/api';
import QrCanvas from '@/components/qr/QrCanvas';
import { DEFAULT_QR_SLUG, EMPTY_PROFILE, type QrProfile, type QrLink, type QrVideo, type QrProduct } from '@/lib/qrProfile';

/**
 * The editor. Everything here is local state until Publish is pressed — the
 * viewer on the other device should change when someone decides it changes,
 * not while a field is half typed.
 */

const SOCIAL_KINDS = ['website', 'linkedin', 'instagram', 'facebook', 'youtube', 'whatsapp', 'email', 'phone', 'link'];

function youtubeId(input: string): string {
  const s = (input || '').trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m =
    s.match(/[?&]v=([\w-]{11})/) ||
    s.match(/youtu\.be\/([\w-]{11})/) ||
    s.match(/youtube\.com\/embed\/([\w-]{11})/) ||
    s.match(/youtube\.com\/shorts\/([\w-]{11})/);
  return m ? m[1] : '';
}

function Card({ title, icon, children, action }: { title: string; icon: React.ReactNode; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="flex items-center gap-3 text-lg font-black text-slate-900">
          <span className="w-9 h-9 rounded-xl bg-orange-50 text-[#FF6600] flex items-center justify-center shrink-0">{icon}</span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#FF6600] focus:ring-2 focus:ring-orange-100 transition';

const addBtnClass =
  'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 text-slate-600 text-sm font-semibold hover:border-[#FF6600] hover:text-[#FF6600] transition w-full justify-center';

export default function QrCodeMakerPage() {
  const [p, setP] = useState<QrProfile>(EMPTY_PROFILE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState('');
  const [signedIn, setSignedIn] = useState(true);

  const viewerUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/qr-code-viewer`;
  }, []);

  useEffect(() => {
    // Publishing is admin-only, because a profile can expose the internal
    // presentation library. Say so up front rather than letting someone fill
    // the whole form in and only then hit a 401.
    setSignedIn(Boolean(localStorage.getItem('adminToken')));
    (async () => {
      try {
        const res = await fetchAPI(`/qr/${DEFAULT_QR_SLUG}`);
        if (res?.success) setP({ ...EMPTY_PROFILE, ...res.profile });
      } catch {
        setErr('Could not load the profile. Changes will not save until the connection is back.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const set = <K extends keyof QrProfile>(k: K, v: QrProfile[K]) => setP((o) => ({ ...o, [k]: v }));

  async function publish() {
    setSaving(true);
    setErr('');
    try {
      const res = await fetchAPI(`/qr/${DEFAULT_QR_SLUG}`, {
        method: 'PUT',
        body: JSON.stringify({
          title: p.title,
          headline: p.headline,
          logo: p.logo,
          links: p.links,
          videos: p.videos,
          products: p.products,
          showPresentations: p.showPresentations,
          presentationFolder: p.presentationFolder,
        }),
      });
      if (res?.success) {
        setP({ ...EMPTY_PROFILE, ...res.profile });
        setSaved(true);
        window.setTimeout(() => setSaved(false), 2800);
      } else {
        setErr(res?.error || 'The server rejected the update.');
      }
    } catch (e: any) {
      const msg = String(e?.message || '');
      setErr(
        /401|not authorized|unauthorized|token/i.test(msg)
          ? 'Your session has expired. Sign in again, then publish — nothing you have typed is lost.'
          : 'Could not reach the server. Nothing was published.'
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-50">
        <Loader2 className="animate-spin text-[#FF6600]" size={32} />
      </main>
    );
  }

  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-24">
        <header className="mb-10">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#FF6600] mb-3">QR Code Maker</p>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">Build what the code opens</h1>
          <p className="text-slate-600 max-w-2xl leading-relaxed">
            Add your links, videos and products, then publish. Anyone with the viewer open sees the change
            immediately — no need to reprint the code or ask them to refresh.
          </p>
        </header>

        {!signedIn && (
          <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>You can edit freely, but publishing needs an admin sign-in.</span>
            <Link href="/admin/login" className="font-bold underline underline-offset-2 hover:text-amber-900">
              Sign in
            </Link>
          </div>
        )}

        {err && (
          <div role="alert" className="mb-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {err}
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          <div className="space-y-6 order-2 lg:order-1">
            {/* ── Identity ───────────────────────────────────────── */}
            <Card title="Heading" icon={<Eye size={18} />}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="qr-title" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Name</label>
                  <input id="qr-title" className={inputClass} value={p.title} onChange={(e) => set('title', e.target.value)} placeholder="Europack" />
                </div>
                <div>
                  <label htmlFor="qr-headline" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Tagline</label>
                  <input id="qr-headline" className={inputClass} value={p.headline} onChange={(e) => set('headline', e.target.value)} placeholder="Optional extra line under the tagline" />
                </div>
              </div>
            </Card>

            {/* ── Links ──────────────────────────────────────────── */}
            <Card
              title="Links"
              icon={<Link2 size={18} />}
              action={<span className="text-xs font-bold text-slate-400">{p.links.length}</span>}
            >
              <div className="space-y-3">
                {p.links.map((l, i) => (
                  <div key={i} className="grid sm:grid-cols-[130px_1fr_1fr_44px] gap-3 items-start">
                    <select
                      aria-label={`Link ${i + 1} type`}
                      className={inputClass}
                      value={l.kind}
                      onChange={(e) => set('links', p.links.map((x, j) => (j === i ? { ...x, kind: e.target.value } : x)))}
                    >
                      {SOCIAL_KINDS.map((k) => <option key={k} value={k}>{k}</option>)}
                    </select>
                    <input
                      aria-label={`Link ${i + 1} label`}
                      className={inputClass}
                      placeholder="Label, e.g. LinkedIn"
                      value={l.label}
                      onChange={(e) => set('links', p.links.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                    />
                    <input
                      aria-label={`Link ${i + 1} URL`}
                      className={inputClass}
                      placeholder="https://…"
                      value={l.url}
                      onChange={(e) => set('links', p.links.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))}
                    />
                    <button
                      type="button"
                      aria-label={`Remove link ${i + 1}`}
                      onClick={() => set('links', p.links.filter((_, j) => j !== i))}
                      className="h-[46px] w-[44px] grid place-items-center rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button type="button" className={addBtnClass} onClick={() => set('links', [...p.links, { label: '', url: '', kind: 'link' } as QrLink])}>
                  <Plus size={15} /> Add a link
                </button>
              </div>
            </Card>

            {/* ── Videos ─────────────────────────────────────────── */}
            <Card title="Videos" icon={<Youtube size={18} />} action={<span className="text-xs font-bold text-slate-400">{p.videos.length}</span>}>
              <div className="space-y-3">
                {p.videos.map((v, i) => {
                  const id = youtubeId(v.youtubeId);
                  return (
                    <div key={i} className="grid sm:grid-cols-[1fr_1fr_44px] gap-3 items-start">
                      <input
                        aria-label={`Video ${i + 1} title`}
                        className={inputClass}
                        placeholder="Title"
                        value={v.title}
                        onChange={(e) => set('videos', p.videos.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))}
                      />
                      <div>
                        <input
                          aria-label={`Video ${i + 1} YouTube link`}
                          className={inputClass}
                          placeholder="Paste any YouTube link"
                          value={v.youtubeId}
                          onChange={(e) => set('videos', p.videos.map((x, j) => (j === i ? { ...x, youtubeId: e.target.value } : x)))}
                        />
                        <p className={`text-[11px] mt-1.5 font-semibold ${id ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {id ? `Recognised: ${id}` : 'Paste a youtube.com or youtu.be link'}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove video ${i + 1}`}
                        onClick={() => set('videos', p.videos.filter((_, j) => j !== i))}
                        className="h-[46px] w-[44px] grid place-items-center rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}
                <button type="button" className={addBtnClass} onClick={() => set('videos', [...p.videos, { title: '', youtubeId: '' } as QrVideo])}>
                  <Plus size={15} /> Add a video
                </button>
              </div>
            </Card>

            {/* ── Products ───────────────────────────────────────── */}
            <Card title="Products" icon={<Package size={18} />} action={<span className="text-xs font-bold text-slate-400">{p.products.length}</span>}>
              <div className="space-y-4">
                {p.products.map((pr, i) => (
                  <div key={i} className="rounded-2xl border border-slate-100 p-4 grid gap-3">
                    <div className="grid sm:grid-cols-[1fr_44px] gap-3">
                      <input
                        aria-label={`Product ${i + 1} title`}
                        className={inputClass}
                        placeholder="Product name"
                        value={pr.title}
                        onChange={(e) => set('products', p.products.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))}
                      />
                      <button
                        type="button"
                        aria-label={`Remove product ${i + 1}`}
                        onClick={() => set('products', p.products.filter((_, j) => j !== i))}
                        className="h-[46px] w-[44px] grid place-items-center rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <input
                      aria-label={`Product ${i + 1} link`}
                      className={inputClass}
                      placeholder="/wooden-pallets  or  https://…"
                      value={pr.url}
                      onChange={(e) => set('products', p.products.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))}
                    />
                    <input
                      aria-label={`Product ${i + 1} image`}
                      className={inputClass}
                      placeholder="Image path (optional)"
                      value={pr.image || ''}
                      onChange={(e) => set('products', p.products.map((x, j) => (j === i ? { ...x, image: e.target.value } : x)))}
                    />
                    <input
                      aria-label={`Product ${i + 1} description`}
                      className={inputClass}
                      placeholder="One line (optional)"
                      value={pr.description || ''}
                      onChange={(e) => set('products', p.products.map((x, j) => (j === i ? { ...x, description: e.target.value } : x)))}
                    />
                  </div>
                ))}
                <button type="button" className={addBtnClass} onClick={() => set('products', [...p.products, { title: '', url: '', image: '', description: '' } as QrProduct])}>
                  <Plus size={15} /> Add a product
                </button>
              </div>
            </Card>

            {/* ── Presentations ──────────────────────────────────── */}
            <Card title="Presentations" icon={<Presentation size={18} />}>
              <label className="flex items-start gap-4 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 w-5 h-5 accent-[#FF6600] shrink-0"
                  checked={p.showPresentations}
                  onChange={(e) => set('showPresentations', e.target.checked)}
                />
                <span>
                  <span className="block font-bold text-slate-900 mb-1">Let viewers browse the presentation library</span>
                  <span className="block text-sm text-slate-600 leading-relaxed">
                    They can search, open, download and share. They cannot upload, rename or delete anything.
                  </span>
                </span>
              </label>
              {p.showPresentations && (
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <label htmlFor="qr-folder" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Limit to one folder (optional)
                  </label>
                  <input id="qr-folder" className={inputClass} placeholder="Leave empty for the whole library" value={p.presentationFolder} onChange={(e) => set('presentationFolder', e.target.value)} />
                  <p className="text-[12px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mt-3 leading-relaxed">
                    The library holds customer decks. Set a folder unless you intend to share all of it.
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* ── Sticky preview ───────────────────────────────────── */}
          <aside className="order-1 lg:order-2 lg:sticky lg:top-28">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 text-center">
              <QrCanvas value={viewerUrl} logo={p.logo} size={236} className="mx-auto mb-5" />
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Points at</p>
              <p className="text-sm text-slate-700 font-semibold break-all mb-6">{viewerUrl || '…'}</p>

              <button
                type="button"
                onClick={publish}
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#FF6600] text-white font-black uppercase text-[11px] tracking-widest hover:bg-[#e65c00] disabled:opacity-60 transition"
              >
                {saving ? <><Loader2 size={15} className="animate-spin" /> Publishing</> : saved ? <><Check size={15} /> Published</> : 'Publish update'}
              </button>

              {saved && (
                <p role="status" className="text-[12px] text-emerald-700 font-semibold mt-3">
                  Every open viewer has been updated.
                </p>
              )}

              <p className="text-[12px] text-slate-400 mt-4">Version {p.version}</p>

              <Link
                href="/qr-code-viewer"
                target="_blank"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#FF6600] mt-5 transition"
              >
                Open the viewer <ExternalLink size={13} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

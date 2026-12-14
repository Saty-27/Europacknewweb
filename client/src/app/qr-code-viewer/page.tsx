'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Loader2, Play, ChevronRight, ArrowRight, BookOpen, FileText, Presentation } from 'lucide-react';
import { useLiveQrProfile } from '@/lib/qrProfile';
import SocialIcon from '@/components/qr/SocialIcon';
import EnquiryModal from '@/components/public/EnquiryModal';
import VideoLightbox from '@/components/qr/VideoLightbox';

/**
 * The card a scanned QR code opens.
 *
 * Outside the (public) route group on purpose, so it carries no site header,
 * navigation or footer — this is a visiting card, and that chrome would be
 * the largest thing on the screen.
 *
 * Proportions follow the supplied specification: a 430px column, a 170px
 * logo, and a 205px hero visual. Earlier attempts scaled the hero to the
 * viewport, which made the logo wash out against the photograph behind it;
 * here the photograph sits BELOW the wordmark and is clipped to an ellipse,
 * so the orange shows through at the lower corners and the logo always has
 * clean white behind it.
 *
 * It is built to sit on a second device and stay correct untouched —
 * useLiveQrProfile carries the socket and the version poll.
 */


/**
 * Card animations, kept with the page rather than in globals.css.
 *
 * Two kinds, deliberately separated:
 *   · entrance — plays once, staggered, so the card assembles itself
 *   · ambient  — slow infinite loops that keep it alive without nagging
 *
 * Every ambient loop is long (3–22s) and low amplitude. Short, obvious
 * loops read as a page that is broken or still loading; the point is that
 * the movement is felt before it is noticed.
 *
 * All of it is switched off under prefers-reduced-motion. This is
 * decoration, and motion sensitivity is not a preference to design over.
 *
 * Everything is scoped under .qr-card, so none of it can reach the rest of
 * the site.
 */
const CARD_CSS = `
@keyframes qr-rise {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes qr-logo-in {
  from { opacity: 0; transform: translateY(-8px) scale(.94); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes qr-underline {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}

@keyframes qr-wing-left {
  from { opacity: 0; transform: translateX(-26px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes qr-wing-right {
  from { opacity: 0; transform: translateX(26px); }
  to   { opacity: 1; transform: translateX(0); }
}

/* Ken Burns. The drift is tiny — a 4% scale over 22 seconds — so the
   scaffolding never visibly "moves", it just refuses to sit still. */
@keyframes qr-drift {
  0%   { transform: scale(1.02) translate3d(0, 0, 0); }
  50%  { transform: scale(1.06) translate3d(-1.2%, -0.8%, 0); }
  100% { transform: scale(1.02) translate3d(0, 0, 0); }
}

/* A ring that expands and fades out from under the play button. */
@keyframes qr-pulse {
  0%   { transform: scale(1);   opacity: .55; }
  70%  { transform: scale(1.9); opacity: 0; }
  100% { transform: scale(1.9); opacity: 0; }
}

/* A highlight that crosses the primary button every few seconds. */
@keyframes qr-sheen {
  0%, 72%  { transform: translateX(-130%) skewX(-18deg); }
  86%      { transform: translateX(130%)  skewX(-18deg); }
  100%     { transform: translateX(130%)  skewX(-18deg); }
}

@keyframes qr-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-3px); }
}

.qr-card .qr-a            { opacity: 0; animation: qr-rise .62s cubic-bezier(.22,.8,.3,1) forwards; }
.qr-card .qr-logo         { opacity: 0; animation: qr-logo-in .78s cubic-bezier(.22,.8,.3,1) .05s forwards; }
.qr-card .qr-underline    { transform-origin: center; animation: qr-underline .55s cubic-bezier(.22,.8,.3,1) .42s backwards; }
.qr-card .qr-wing-l       { opacity: 0; animation: qr-wing-left .9s cubic-bezier(.22,.8,.3,1) .22s forwards; }
.qr-card .qr-wing-r       { opacity: 0; animation: qr-wing-right .9s cubic-bezier(.22,.8,.3,1) .3s forwards; }
.qr-card .qr-photo        { animation: qr-drift 22s ease-in-out infinite; will-change: transform; }
.qr-card .qr-pulse        { animation: qr-pulse 2.8s ease-out infinite; }
.qr-card .qr-sheen        { animation: qr-sheen 6.5s ease-in-out infinite; }
.qr-card .qr-float        { animation: qr-float 4.5s ease-in-out infinite; }

/* Stagger: each delay is small enough that the card still feels like it
   arrives in one motion rather than a queue. */
.qr-card .qr-d1 { animation-delay: .10s; }
.qr-card .qr-d2 { animation-delay: .18s; }
.qr-card .qr-d3 { animation-delay: .26s; }
.qr-card .qr-d4 { animation-delay: .34s; }
.qr-card .qr-d5 { animation-delay: .42s; }
.qr-card .qr-d6 { animation-delay: .50s; }

.qr-card .qr-lift { transition: transform .3s cubic-bezier(.22,.8,.3,1), box-shadow .3s ease; }
.qr-card .qr-lift:active { transform: scale(.97); }

@media (prefers-reduced-motion: reduce) {
  .qr-card .qr-a,
  .qr-card .qr-logo,
  .qr-card .qr-underline,
  .qr-card .qr-wing-l,
  .qr-card .qr-wing-r,
  .qr-card .qr-photo,
  .qr-card .qr-pulse,
  .qr-card .qr-sheen,
  .qr-card .qr-float {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
`;

const HERO = '/images/qr/seaworthy-packing.webp';
const ORANGE = '#F15A24';
const NAVY = '#101827';
const MUTED = '#788395';
const BORDER = '#E8EBEF';

function SectionTitle({ title, href }: { title: string; href?: string }) {
  return (
    <div className="flex items-center justify-between gap-2 mb-3">
      <h2 className="flex items-center gap-[9px] text-[21px] font-extrabold tracking-[-0.6px] m-0" style={{ color: NAVY }}>
        <span aria-hidden="true" className="inline-block w-[5px] h-[22px] rounded-lg shrink-0" style={{ background: ORANGE }} />
        {title}
      </h2>
      {href && (
        <Link href={href} className="text-[12px] font-bold whitespace-nowrap hover:underline" style={{ color: ORANGE }}>
          View All <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

export default function QrCodeViewerPage() {
  const { profile, loading, justUpdated } = useLiveQrProfile();
  const [playing, setPlaying] = useState<{ id: string; title?: string } | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  if (loading) {
    return (
      <main className="min-h-screen grid place-items-center" style={{ background: '#F8F9FB' }}>
        <Loader2 className="animate-spin" size={30} style={{ color: ORANGE }} />
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="min-h-screen grid place-items-center px-6" style={{ background: '#F8F9FB' }}>
        <p className="text-center" style={{ color: MUTED }}>This card is not available right now.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen sm:py-6" style={{ background: '#F8F9FB' }}>
      <div
        role="status"
        aria-live="polite"
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          justUpdated ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-[12px] font-bold shadow-xl" style={{ background: NAVY }}>
          Updated just now
        </span>
      </div>

      {/* Full width on a phone; a centred card from 600px up. */}
      <style>{CARD_CSS}</style>

      <div className="qr-card w-full max-w-[430px] mx-auto bg-white min-h-screen sm:min-h-0 overflow-hidden sm:rounded-[22px] shadow-[0_0_35px_rgba(16,24,39,0.07)]">
        {/* ── Hero ─────────────────────────────────────────────────
            The thing every earlier attempt got wrong: the orange has to be
            visible at the LEFT and RIGHT OF the photograph, not only beneath
            it. A full-width photograph can only ever have orange below it,
            and orange below a photograph is a bottom border — which is why
            each attempt kept resolving into a U.

            So the photograph is CLIPPED to narrow towards its base. The two
            wings sit behind it and show through the space that opens up at
            the lower left and lower right. The photograph stays on top where
            they overlap, so the scaffolding is never covered.

            Layer order: white, wings, photograph, white gradient, branding,
            white wave. */}
        <header className="relative overflow-hidden bg-white">
          {/* Layer 2 — the photograph, full width behind the branding. */}
          <div aria-hidden="true" className="absolute inset-0 z-[1]">
            <div
              className="qr-photo absolute inset-0 bg-cover"
              style={{ backgroundImage: `url(${HERO})`, backgroundPosition: 'center 58%' }}
            />
            {/* Layer 3 — white at the top, clearing gradually. No hard edge
                between the branding and the picture. */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 30%, rgba(255,255,255,0.96) 40%, rgba(255,255,255,0.78) 48%, rgba(255,255,255,0.4) 57%, rgba(255,255,255,0.1) 66%, rgba(255,255,255,0) 74%)',
              }}
            />
          </div>

          {/* Layer 4 — branding. */}
          <div className="relative z-[2] text-center px-5 pt-6">
            <img
              src={profile.logo}
              alt={profile.title}
              className="qr-logo block w-[74%] max-w-[300px] h-auto object-contain mx-auto mb-2"
            />
            <h1
              className="qr-a qr-d2 m-0 font-extrabold"
              style={{ color: NAVY, fontSize: 'clamp(21px, 5.9vw, 27px)', lineHeight: 1.1, letterSpacing: '-1.05px' }}
            >
              India&rsquo;s Largest Industrial
              <br />
              Packaging Experts.
            </h1>
            <span aria-hidden="true" className="qr-underline block w-[74px] h-[5px] rounded-[20px] mx-auto mt-2.5" style={{ background: ORANGE }} />
          </div>

          {/* Room for the photograph and the wings beside it. */}
          <div className="relative z-[2] h-[96px]" />

          {/* Layers 5 and 6 — the wings and the white wave.

              Drawn OVER the lower corners of the photograph rather than
              behind it. That is the only way orange can appear beside the
              picture: a full-width photograph on top leaves room for orange
              underneath it and nowhere else, and orange underneath a
              photograph is a bottom border.

              Each wing is its own path and they are not mirrored — the right
              enters higher and falls harder. They rise to the TOP of this
              band at the edges and reach the floor well inside it, so each
              reads as a tall shape flanking the picture. They overlap at the
              base, so no gap opens in the middle, but their top edges meet
              at a notch rather than sweeping through a single arc. */}
          <svg
            viewBox="0 0 430 210"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="relative z-[3] block w-full h-[150px] -mb-[1px]"
          >
            {/* LEFT wing */}
            <path className="qr-wing-l" d="M0,0 C18,74 62,150 152,210 L0,210 Z" fill={ORANGE} />
            {/* RIGHT wing */}
            <path className="qr-wing-r" d="M430,-22 C412,62 372,146 272,210 L430,210 Z" fill={ORANGE} />
            {/* White transition into the content below. */}
            <path d="M0,158 C104,200 160,210 215,210 C270,210 326,200 430,158 L430,210 L0,210 Z" fill="#FFFFFF" />
          </svg>
        </header>

        {/* ── Connect & Enquire ──────────────────────────────────── */}
        {/* Lifted over the hero so the two meet, rather than the panel
            starting below a band of orange. */}
        <section className="relative z-[3] -mt-5 bg-white rounded-t-[26px] px-4 max-[360px]:px-[11px] pt-4 pb-3 shadow-[0_-6px_18px_rgba(16,24,39,0.05)]">
          <div className="qr-a qr-d3 flex items-start gap-2.5 mb-[15px]">
            <span aria-hidden="true" className="shrink-0 w-[6px] h-[30px] rounded-[10px] mt-0.5" style={{ background: ORANGE }} />
            <div className="min-w-0">
              <h2 className="m-0 text-[21px] font-extrabold tracking-[-0.6px]" style={{ color: NAVY }}>Connect &amp; Enquire</h2>
              <p className="mt-[5px] mb-0 text-[13px]" style={{ color: MUTED }}>Get in touch, explore, and stay updated.</p>
            </div>
          </div>

          <div className="qr-a qr-d4 grid grid-cols-2 gap-2.5 mb-[15px]">
            <a
              href="/Europack-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="qr-lift h-[49px] rounded-[28px] flex items-center justify-center gap-2 text-[14px] max-[360px]:text-[12px] font-bold whitespace-nowrap bg-white border-2 transition hover:bg-orange-50"
              style={{ color: ORANGE, borderColor: ORANGE }}
            >
              <BookOpen size={17} className="shrink-0" /> Catalogue
            </a>
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="qr-lift relative overflow-hidden h-[49px] rounded-[28px] flex items-center justify-center gap-2 text-[14px] max-[360px]:text-[12px] font-bold whitespace-nowrap text-white border-2 transition hover:brightness-95"
              style={{ background: ORANGE, borderColor: ORANGE, boxShadow: '0 3px 8px rgba(241,90,36,.15)' }}
            >
              <span aria-hidden="true" className="qr-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-white/25" />
              <FileText size={17} className="shrink-0 relative" /> <span className="relative">Request Quote</span> <ArrowRight size={14} className="shrink-0 relative" />
            </button>
          </div>

          {/* Two rows of four and three, not seven squeezed into one.
              Seven across a phone leaves roughly 45px a tile, which forces
              8px labels and still reads as a cramped strip. A flex row that
              wraps, rather than a 4-column grid, lets the second row of
              three sit centred under the first instead of hanging left. */}
          {profile.links.length > 0 && (
            <ul className="qr-a qr-d5 flex flex-wrap justify-center gap-2 max-[360px]:gap-1.5">
              {profile.links.map((l, i) => (
                <li key={i} className="basis-[calc(25%-0.375rem)] max-w-[calc(25%-0.375rem)] min-w-0">
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qr-lift h-[70px] w-full rounded-[14px] bg-white flex flex-col items-center justify-center gap-1.5 border shadow-[0_2px_6px_rgba(16,24,39,.05)] hover:-translate-y-0.5 hover:shadow-md"
                    style={{ borderColor: BORDER, color: NAVY }}
                  >
                    <SocialIcon kind={l.kind} size={25} />
                    <span className="text-[10.5px] max-[360px]:text-[9.5px] font-bold leading-none">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ── Videos ─────────────────────────────────────────────── */}
        {profile.videos.length > 0 && (
          <section className="qr-a qr-d6 px-4 max-[360px]:px-[11px] pt-5">
            <SectionTitle title="Videos" href="/videos" />
            <div className="grid grid-cols-2 gap-2.5">
              {profile.videos.map((v) => (
                <button
                  key={v.youtubeId}
                  type="button"
                  onClick={() => setPlaying({ id: v.youtubeId, title: v.title })}
                  aria-label={`Play ${v.title || 'video'}`}
                  className="qr-lift group relative block w-full rounded-[14px] overflow-hidden text-white text-left"
                  style={{ aspectRatio: '1.85 / 1', background: NAVY }}
                >
                  <img
                    src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`}
                    alt=""
                    className="block w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span aria-hidden="true" className="absolute inset-x-0 top-[45%] bottom-0 bg-gradient-to-b from-transparent to-black/85" />
                  <span
                    aria-hidden="true"
                    className="absolute z-[2] left-1/2 w-[32px] h-[32px] grid place-items-center"
                    style={{ top: '42%', transform: 'translate(-50%, -50%)' }}
                  >
                    {/* The ring sits behind the button and expands out of it,
                        so the tile reads as playable without a label. */}
                    <span className="qr-pulse absolute inset-0 rounded-full bg-white" />
                    <span className="relative w-full h-full rounded-full bg-white grid place-items-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play size={13} fill={NAVY} style={{ color: NAVY }} className="ml-[1px]" />
                    </span>
                  </span>
                  {v.title && (
                    <span className="absolute z-[2] bottom-[9px] left-[9px] right-[7px] text-[11px] font-bold leading-[1.2] line-clamp-2">
                      {v.title}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ── Products ───────────────────────────────────────────── */}
        {profile.products.length > 0 && (
          <section className="qr-a qr-d6 px-4 max-[360px]:px-[11px] pt-5">
            <SectionTitle title="Our Product Range" href="/products" />
            <div className="grid grid-cols-2 gap-[9px]">
              {profile.products.map((pr, i) => {
                const external = /^https?:/i.test(pr.url);
                const inner = (
                  <>
                    <img
                      src={pr.image || '/images/qr/wooden-pallets.png'}
                      alt=""
                      className="w-[47%] h-full object-contain shrink-0"
                      loading="lazy"
                    />
                    <strong className="text-[11px] max-[360px]:text-[10px] leading-[1.2] font-extrabold min-w-0">{pr.title}</strong>
                  </>
                );
                const cls =
                  'qr-lift min-w-0 h-[76px] flex items-center gap-2 p-[7px] rounded-[14px] bg-white border shadow-[0_3px_9px_rgba(0,0,0,.055)] hover:shadow-md hover:-translate-y-0.5';
                const style = { borderColor: BORDER, color: NAVY };
                return external ? (
                  <a key={i} href={pr.url} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{inner}</a>
                ) : (
                  <Link key={i} href={pr.url} className={cls} style={style}>{inner}</Link>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Presentations: only when the maker switched it on ───── */}
        {profile.showPresentations && (
          <section className="px-4 max-[360px]:px-[11px] pt-[22px]">
            <Link
              href="/qr-code-viewer/presentations"
              className="qr-lift qr-a qr-d6 group relative flex items-center gap-[13px] min-h-[76px] p-[13px] rounded-[15px] text-white overflow-hidden hover:brightness-110"
              style={{ background: NAVY }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 120 90"
                preserveAspectRatio="none"
                className="absolute right-0 bottom-0 h-full w-[108px] pointer-events-none"
              >
                <path d="M120,6 C86,26 62,52 54,90 L120,90 Z" fill={ORANGE} />
              </svg>
              <span className="qr-float relative shrink-0 w-11 h-11 rounded-xl bg-white/10 grid place-items-center">
                <Presentation size={24} style={{ color: ORANGE }} />
              </span>
              <span aria-hidden="true" className="relative w-px h-9 bg-white/20" />
              <span className="relative flex-1 min-w-0 flex flex-col gap-1">
                <strong className="text-[14px] font-extrabold leading-tight">Browse Presentations</strong>
                <small className="text-[10px]" style={{ color: '#C5CBD4' }}>Search, view, download or share</small>
              </span>
              <span className="relative shrink-0 w-8 h-8 rounded-full bg-white/15 grid place-items-center group-hover:translate-x-1 transition-transform">
                <ChevronRight size={18} />
              </span>
            </Link>
          </section>
        )}

        <footer className="px-4 py-6 text-center">
          <span className="font-extrabold tracking-[2px] text-[10px]" style={{ color: ORANGE }}>EUROPACK</span>
          <p className="mt-1 mb-0 text-[10px]" style={{ color: '#A1AAB7' }}>
            Industrial Packaging Solutions &middot; v{profile.version}
          </p>
        </footer>
      </div>

      {/* The site's own enquiry modal, so requests reach the same admin inbox
          as every other enquiry rather than a second place. */}
      <EnquiryModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} serviceName="QR Card Quote Request" />

      {/* A 16:9 frame in a phone-width tile is unwatchable, so playback is
          full screen rather than inline. */}
      <VideoLightbox youtubeId={playing?.id ?? null} title={playing?.title} onClose={() => setPlaying(null)} />
    </main>
  );
}

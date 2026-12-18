import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

/**
 * Shared shell for the pages written up from the presentation library.
 *
 * Only the chrome is shared — breadcrumb, heading rhythm, figure, FAQ list
 * and the enquiry block. Every word of substance is passed in per page.
 * That distinction is the whole point: the site's catalog pages overlap each
 * other 30-65% because a generator writes their *body*, and these pages sit
 * at 6-11% because a generator only lays out their furniture.
 */

export interface CaseStudySection {
  heading: string;
  /** Paragraphs. Strings are rendered as prose; nodes are passed through. */
  body: React.ReactNode[];
}

export interface CaseStudyFaq {
  q: string;
  a: string;
}

export interface CaseStudyStep {
  n: string;
  title: string;
  body: string;
}

export interface CaseStudyProps {
  path: string;
  crumb: string;
  h1: string;
  lead: React.ReactNode;
  hero?: { src: string; alt: string; caption: string };
  sections: CaseStudySection[];
  steps?: { heading: string; items: CaseStudyStep[] };
  faqs: CaseStudyFaq[];
  cta: { heading: string; body: string };
  /** Extra JSON-LD beyond Breadcrumb + FAQPage. */
  extraSchema?: Record<string, unknown>[];
}

export function caseStudyMetadata(opts: {
  path: string; title: string; description: string; image?: string;
}): Metadata {
  const url = `https://europackindia.com${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      type: 'article',
      ...(opts.image ? { images: [opts.image] } : {}),
    },
  };
}

export default function CaseStudyPage(p: CaseStudyProps) {
  const url = `https://europackindia.com${p.path}`;

  const schema: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
        { '@type': 'ListItem', position: 2, name: p.crumb, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    ...(p.steps
      ? [{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: p.h1,
          ...(p.hero ? { image: `https://europackindia.com${p.hero.src}` } : {}),
          step: p.steps.items.map((s, i) => ({
            '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body,
          })),
        }]
      : []),
    ...(p.extraSchema ?? []),
  ];

  return (
    <>
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <main className="bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 pt-28 pb-20">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#FF6600]">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-slate-700 font-semibold">{p.crumb}</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-5">
            {p.h1}
          </h1>
          <div className="text-lg text-slate-600 leading-relaxed mb-8 space-y-4">{p.lead}</div>

          {p.hero && (
            <figure className="mb-12">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100">
                <Image
                  src={p.hero.src}
                  alt={p.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[13px] leading-relaxed text-slate-500">
                {p.hero.caption}
              </figcaption>
            </figure>
          )}

          {p.sections.map((s) => (
            <section key={s.heading} className="mb-12">
              <h2 className="text-2xl font-black text-slate-900 mb-4">{s.heading}</h2>
              <div className="space-y-4 text-slate-700 leading-relaxed">
                {s.body.map((b, i) => (
                  <div key={i}>{b}</div>
                ))}
              </div>
            </section>
          ))}

          {p.steps && (
            <section className="mb-12">
              <h2 className="text-2xl font-black text-slate-900 mb-6">{p.steps.heading}</h2>
              <ol className="space-y-5">
                {p.steps.items.map((s) => (
                  <li key={s.n} className="flex gap-5 rounded-2xl border border-slate-200 p-5">
                    <span className="shrink-0 text-sm font-black text-[#FF6600] tabular-nums pt-0.5">{s.n}</span>
                    <div>
                      <h3 className="text-base font-black text-slate-900 mb-1.5">{s.title}</h3>
                      <p className="text-slate-700 leading-relaxed text-[15px]">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-5">Common questions</h2>
            <div className="space-y-5">
              {p.faqs.map((f) => (
                <div key={f.q} className="border-b border-slate-100 pb-5">
                  <h3 className="font-bold text-slate-900 mb-2">{f.q}</h3>
                  <p className="text-slate-700 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-slate-50 p-7">
            <h2 className="text-xl font-black text-slate-900 mb-3">{p.cta.heading}</h2>
            <p className="text-slate-600 leading-relaxed mb-5">{p.cta.body}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#FF6600] text-white font-black uppercase text-[12px] tracking-widest hover:bg-[#e65c00] transition"
            >
              Talk to us
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}

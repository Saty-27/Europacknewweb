import Link from 'next/link';
import type { Metadata } from 'next';
import { getComplianceGuide, type ComplianceGuide } from '@/constants/complianceGuides';

/**
 * Renderer for the ISPM-15 / treatment / compliance guides.
 *
 * These are informational pages at exact-match URLs, which is the pattern the
 * competitor who outranks us uses to own this topic. The content lives in
 * constants/complianceGuides.ts; this file only presents it.
 *
 * Answers and body text are rendered open in the markup. Nothing here is behind
 * a click, because content a crawler cannot see is content that does not exist.
 */

export function buildGuideMetadata(slug: string): Metadata {
  const g = getComplianceGuide(slug);
  if (!g) return {};
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: { canonical: `https://europackindia.com/${g.slug}` },
    openGraph: {
      title: g.metaTitle,
      description: g.metaDescription,
      url: `https://europackindia.com/${g.slug}`,
      type: 'article',
    },
  };
}

function schema(g: ComplianceGuide) {
  const url = `https://europackindia.com/${g.slug}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.h1,
      description: g.metaDescription,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Organization', name: 'Europack', url: 'https://europackindia.com' },
      publisher: {
        '@type': 'Organization',
        name: 'Europack',
        logo: { '@type': 'ImageObject', url: 'https://europackindia.com/images/logo/EuropackLogo.png' },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: g.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
        { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://europackindia.com/resources' },
        { '@type': 'ListItem', position: 3, name: g.h1, item: url },
      ],
    },
  ];
}

export default function ComplianceGuidePage({ slug }: { slug: string }) {
  const g = getComplianceGuide(slug);
  if (!g) return null;

  return (
    <main className="bg-white">
      {schema(g).map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}

      <article className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
          <Link href="/" className="hover:text-[#FF6600]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/resources" className="hover:text-[#FF6600]">Resources</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">{g.h1}</span>
        </nav>

        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6 leading-tight">{g.h1}</h1>
        <p className="text-xl text-slate-600 leading-relaxed mb-14 pb-14 border-b border-slate-100">{g.standfirst}</p>

        {g.sections.map((s, i) => (
          <section key={i} className="mb-14">
            <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">{s.heading}</h2>
            {s.body.map((p, j) => (
              <p key={j} className="text-slate-600 leading-relaxed mb-4 text-[17px]">{p}</p>
            ))}

            {s.bullets && (
              <ul className="space-y-3 mt-6">
                {s.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-slate-700 leading-relaxed">
                    <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF6600] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {s.table && (
              <div className="overflow-x-auto rounded-2xl border border-slate-100 mt-7">
                <table className="w-full text-left">
                  <tbody>
                    {s.table.map((r, j) => (
                      <tr key={j} className={j % 2 ? 'bg-slate-50/60' : 'bg-white'}>
                        <th scope="row" className="py-4 px-6 font-bold text-slate-900 align-top w-[34%] text-sm">
                          {r.label}
                        </th>
                        <td className="py-4 px-6 text-slate-600 text-sm leading-relaxed">{r.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        <section className="mb-14">
          <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Questions people ask</h2>
          <div className="space-y-8">
            {g.faq.map((f, i) => (
              <div key={i}>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{f.q}</h3>
                <p className="text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-slate-50 p-8 md:p-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-5">Related</h2>
          <ul className="flex flex-wrap gap-3 mb-8">
            {g.related.map((r) => (
              <li key={r.path}>
                <Link
                  href={r.path}
                  className="inline-flex px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:border-[#FF6600] hover:text-[#FF6600] transition-colors"
                >
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-[#FF6600] transition-colors"
          >
            Ask a packaging engineer
          </Link>
        </section>
      </article>
    </main>
  );
}

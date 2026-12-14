import Link from 'next/link';
import { complianceGuides } from '@/constants/complianceGuides';

/**
 * A link row to the ISPM-15 / treatment cluster, rendered under every flat SEO
 * product page.
 *
 * A new page that nothing links to does not rank, however good it is. These
 * guides sit on the topic the competitor who outranks us has covered with seven
 * pages and we had covered with none, so they need internal links from the
 * pages that already carry weight — which is exactly these 47.
 *
 * It is a server component, so the links are in the HTML a crawler receives.
 * The link text is the page's real title rather than a stuffed keyword phrase.
 */
export default function ComplianceLinks() {
  return (
    <section className="bg-slate-50 border-t border-slate-100 py-14">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-sm font-black uppercase tracking-widest text-[#FF6600] mb-3">
          Export compliance
        </h2>
        <p className="text-slate-600 mb-7 max-w-2xl leading-relaxed">
          Timber that is not treated correctly is held at the border, and the delay costs more than
          the packaging did. These explain what the rules require and which documents your buyer is
          actually asking for.
        </p>
        <ul className="flex flex-wrap gap-3">
          {complianceGuides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/${g.slug}`}
                className="inline-flex px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:border-[#FF6600] hover:text-[#FF6600] transition-colors"
              >
                {g.h1}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

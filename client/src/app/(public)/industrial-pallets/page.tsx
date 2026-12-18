import type { Metadata } from 'next';
import Link from 'next/link';

/**
 * /industrial-pallets — the material-choice hub.
 *
 * This is NOT a sixth product page. The five material pages
 * (/wooden-pallets, /plastic-pallets, /metal-pallets, /paper-pallets,
 * /pressed-wood-pallets) each sell one material well; none of them answers
 * the question somebody typing "industrial pallets" is actually asking,
 * which is *which material do I need*. The site mentioned the phrase seven
 * times and had no page for it.
 *
 * So the job here is to frame the choice and route the reader onward. It
 * carries no Product schema and no specification table, deliberately — it
 * has nothing of its own to sell, and duplicating the category pages'
 * content would set it competing with five pages that already rank.
 *
 * Every fact below is already stated somewhere on this site (productsData
 * entries, the category descriptions, the ISPM-15 guides). Nothing is taken
 * from the standards directly.
 */

const CANONICAL = 'https://europackindia.com/industrial-pallets';

export const metadata: Metadata = {
  title: 'Industrial Pallets — Choosing Wood, Plastic, Metal or Paper',
  description:
    'Industrial pallet is a duty class, not a material. Compare wooden, plastic, metal, paper and pressed-wood pallets on export rules, hygiene, load, reuse and cost per trip.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Industrial Pallets — Choosing the Right Material',
    description:
      'Compare wooden, plastic, metal, paper and pressed-wood pallets on export rules, hygiene, load, reuse and cost per trip.',
    url: CANONICAL,
    type: 'website',
  },
};

interface Material {
  href: string;
  name: string;
  best: string;
  watch: string;
  export: string;
}

const MATERIALS: Material[] = [
  {
    href: '/wooden-pallets',
    name: 'Wooden pallets',
    best: 'The default for most industrial loads: heavy, repairable, and cheap per pallet. Pine for general duty, hardwood where the load is dense or the handling rough.',
    watch: 'Absorbs moisture, and a damaged board has to be repaired rather than ignored.',
    export: 'Needs ISPM-15 heat treatment at 56 °C and an IPPC stamp.',
  },
  {
    href: '/plastic-pallets',
    name: 'Plastic pallets',
    best: 'Hygiene-sensitive work — pharmaceuticals, food, cleanrooms — and long-term warehousing where the same pallet cycles for years. HDPE and PP wash down and do not splinter.',
    watch: 'Higher price per pallet, and it only pays back across many trips.',
    export: 'No ISPM-15 treatment: the rules cover wood packaging only.',
  },
  {
    href: '/metal-pallets',
    name: 'Metal pallets',
    best: 'The heaviest and most demanding duty — steel and aluminium, for fire-sensitive areas and places where nothing else survives the handling.',
    watch: 'Heavy and the most expensive option; usually chosen for a specific constraint, not for general use.',
    export: 'Outside ISPM-15 entirely.',
  },
  {
    href: '/paper-pallets',
    name: 'Paper pallets',
    best: 'Air freight and dry cargo, where every kilogram is charged. Light, fully recyclable, and often one-way.',
    watch: 'Dry goods only — not for wet, oily or outdoor work.',
    export: 'Exempt from ISPM-15, with no treatment or stamp.',
  },
  {
    href: '/pressed-wood-pallets',
    name: 'Pressed-wood pallets',
    best: 'Export volume. Moulded from heat-pressed wood fibre in one piece, so they nest — a stack takes a fraction of the space of the same count in timber.',
    watch: 'Fixed moulded sizes, so they suit standard loads rather than odd ones.',
    export: 'ISPM-15 exempt, because the fibre is already heat-processed. No stamp, no certificate.',
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is an industrial pallet?',
    a: 'It describes the duty rather than the material. An industrial pallet is one built for factory and warehouse work — heavier loads, forklift handling, racking and repeated trips — as opposed to light display or retail pallets. Industrial pallets are made in wood, plastic, metal, paper and pressed wood fibre, and the right one depends on what you are moving and where it is going.',
  },
  {
    q: 'Which industrial pallet material is best?',
    a: 'There is no single best. Wood suits most general industrial loads and costs least per pallet. Plastic wins where hygiene or a long reuse cycle matters. Metal is for the heaviest or most fire-sensitive work. Paper is for air freight where weight is charged. Pressed wood is for export volume, because it nests and skips ISPM-15. Start from the constraint that cannot move — export rules, a washdown requirement, a weight limit — and the material usually picks itself.',
  },
  {
    q: 'Do industrial pallets need ISPM-15 certification?',
    a: 'Only wooden ones. ISPM-15 covers solid wood packaging, so wooden pallets leaving India need heat treatment at 56 °C for 30 minutes and an IPPC stamp. Plastic, metal and paper pallets fall outside the standard. Plywood and pressed-wood fibre pallets are exempt because the material has already been heat-processed during manufacture.',
  },
  {
    q: 'What size are industrial pallets in India?',
    a: 'There is no single national size. Export work commonly uses the Euro footprint at 1200 × 800 mm, the CP series used by the chemical industry, or sizes matched to the container. Domestic work is more often built to the load. We size to the cargo rather than forcing cargo onto a standard size.',
  },
  {
    q: 'How much load can an industrial pallet carry?',
    a: 'It depends on the construction and on how the load sits, not on the material alone. Dynamic load — what it carries while being moved by a forklift — is always lower than static load on the floor, and racking capacity is lower again because the pallet is supported only at its ends. Tell us the weight, the footprint and whether it will be racked, and we specify to that.',
  },
  {
    q: 'Are plastic industrial pallets worth the extra cost?',
    a: 'Across enough trips, usually yes. A plastic pallet costs several times a wooden one but cycles for years without repair, washes down, and holds a consistent tare weight. For a closed loop that returns, it pays back. For a one-way export shipment that you never see again, it rarely does — that is where wood, pressed wood or paper make more sense.',
  },
  {
    q: 'Can you supply industrial pallets in Mumbai and Vadodara?',
    a: 'Yes. We manufacture at both locations and supply across India, including on-site packing for cargo that cannot travel to us.',
  },
  {
    q: 'Can industrial pallets be made to a custom size?',
    a: 'Yes, and for heavy engineering cargo it is usually the right answer. A pallet built to the load spreads weight where the machine actually bears and avoids the overhang that causes damage in transit.',
  },
];

function schema() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
      { '@type': 'ListItem', position: 2, name: 'Industrial Pallets', item: CANONICAL },
    ],
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  // The five materials as a list, since routing onward is what this page is for.
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Industrial pallet materials',
    itemListElement: MATERIALS.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.name,
      url: `https://europackindia.com${m.href}`,
    })),
  };

  return [breadcrumb, faq, list];
}

export default function IndustrialPalletsPage() {
  return (
    <>
      {schema().map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <main className="bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 pt-28 pb-20">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-500 mb-6">
            <Link href="/" className="hover:text-[#FF6600]">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-slate-700 font-semibold">Industrial Pallets</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-5">
            Industrial Pallets
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-10">
            &ldquo;Industrial pallet&rdquo; describes a duty, not a material. It means a pallet built for
            factory and warehouse work — forklift handling, racking, heavy and repeated loads — and it is
            made in five different materials. Choosing between them is the real decision, so this page
            frames it and points you at the right one.
          </p>

          <section className="prose prose-slate max-w-none mb-12">
            <h2 className="text-2xl font-black text-slate-900 mt-10 mb-4">Start from the constraint that cannot move</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Most pallet decisions are made backwards — a material is chosen first and the problems are
              discovered later. It is quicker to find the one requirement that is fixed, because that
              requirement usually eliminates three of the five options on its own.
            </p>
            <ul className="space-y-3 text-slate-700 leading-relaxed mb-4">
              <li>
                <strong className="text-slate-900">Is it leaving the country?</strong> If the pallet is
                solid wood, it needs{' '}
                <Link href="/ispm-15-pallets" className="font-semibold text-[#FF6600] hover:underline">
                  ISPM-15 heat treatment and an IPPC stamp
                </Link>
                . If that is a problem — a
                tight sailing date, a customer who refuses stamped timber — plywood, pressed wood, plastic
                and paper all sit outside the requirement.
              </li>
              <li>
                <strong className="text-slate-900">Does it get washed, or go near food or medicine?</strong>{' '}
                That points at plastic. Wood absorbs, and a splintered deck board is a contamination
                question you do not want to be answering.
              </li>
              <li>
                <strong className="text-slate-900">Is it flying?</strong> Then weight is charged by the
                kilogram and paper pallets usually win outright.
              </li>
              <li>
                <strong className="text-slate-900">Does the pallet come back?</strong> A closed loop
                justifies plastic or metal. A one-way export shipment almost never does.
              </li>
              <li>
                <strong className="text-slate-900">How much space does empty stock take?</strong> If you
                hold thousands, nestable pressed-wood pallets occupy a fraction of the footprint of the
                same count in timber.
              </li>
            </ul>
            <p className="text-slate-700 leading-relaxed">
              If none of those is fixed, wood is the sensible default. It is the cheapest per pallet, the
              easiest to repair, and it can be built to whatever size the load actually is.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-5">The five materials, honestly</h2>
            <div className="space-y-4">
              {MATERIALS.map((m) => (
                <article key={m.href} className="rounded-2xl border border-slate-200 p-6 hover:border-[#FF6600] transition-colors">
                  <h3 className="text-lg font-black text-slate-900 mb-2">
                    <Link href={m.href} className="hover:text-[#FF6600] transition-colors">{m.name}</Link>
                  </h3>
                  <p className="text-slate-700 leading-relaxed mb-3">{m.best}</p>
                  <p className="text-[14px] text-slate-500 leading-relaxed mb-1">
                    <strong className="text-slate-700">Watch for:</strong> {m.watch}
                  </p>
                  <p className="text-[14px] text-slate-500 leading-relaxed mb-4">
                    <strong className="text-slate-700">Export:</strong> {m.export}
                  </p>
                  <Link href={m.href} className="text-[14px] font-bold text-[#FF6600] hover:underline">
                    See {m.name.toLowerCase()} &rarr;
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">A note on load ratings</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              A single figure on a quotation is rarely the whole story. The same pallet carries three
              different numbers: <strong className="text-slate-900">static load</strong> sitting on the
              floor, <strong className="text-slate-900">dynamic load</strong> while a forklift is moving
              it, and <strong className="text-slate-900">racking load</strong> when it is supported only
              at its two ends. Racking is always the lowest, and it is the one most often overlooked —
              a pallet that is comfortable on the floor can deflect badly in a beam rack.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Tell us the weight, the footprint of the load, and whether it will be racked or stacked. We
              specify from that, rather than selling a size off a list.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-5">Common questions</h2>
            <div className="space-y-5">
              {FAQS.map((f) => (
                <div key={f.q} className="border-b border-slate-100 pb-5">
                  <h3 className="font-bold text-slate-900 mb-2">{f.q}</h3>
                  <p className="text-slate-700 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-slate-50 p-7">
            <h2 className="text-xl font-black text-slate-900 mb-3">Not sure which one you need?</h2>
            <p className="text-slate-600 leading-relaxed mb-5">
              Tell us what you are moving, where it is going and whether the pallet comes back. We
              manufacture all five materials in Mumbai and Vadodara, so the recommendation is not
              steered by what we happen to stock.
            </p>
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

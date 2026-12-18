import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

/**
 * /ispm-15-pallets — the commercial page for the ISPM-15 search.
 *
 * The site already explains the standard well at /ispm-15-certification and
 * /heat-treatment-vs-fumigation. Neither sells anything, and that was the
 * gap: somebody typing "ISPM 15 pallet" or "heat treated pallet
 * manufacturer" is sourcing, not studying. Those two pages answer "what is
 * it"; this one answers "who makes it and how fast".
 *
 * So this page must not restate the standard. Where a reader needs the
 * detail it links across, which keeps the explainers as the pages that own
 * the informational query and stops three pages competing for one term.
 *
 * Every figure here is either the standard itself (56 °C core for 30
 * minutes, the IPPC mark) or already stated elsewhere in this repo (the
 * 3-10 working day lead time in productContentGenerator, the plants, the
 * ports). No client counts, no tonnages, no invented turnaround.
 */

const CANONICAL = 'https://europackindia.com/ispm-15-pallets';

export const metadata: Metadata = {
  title: 'ISPM-15 Pallets — Heat Treated & IPPC Stamped | Mumbai & Vadodara',
  description:
    'ISPM-15 compliant wooden pallets, heat treated to 56 °C and stamped with the IPPC mark. Made to your cargo size in Bhiwandi and Vadodara, with treatment certificates for customs.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'ISPM-15 Pallets — Heat Treated & IPPC Stamped',
    description:
      'Export-compliant wooden pallets with the IPPC mark and treatment paperwork, built to your cargo size in Mumbai and Vadodara.',
    url: CANONICAL,
    type: 'website',
  },
};

/** The practical questions a sourcing buyer asks before placing an order. */
const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is an ISPM-15 pallet?',
    a: 'A wooden pallet whose timber has been treated against pests to the ISPM-15 standard and marked with the IPPC stamp to prove it. The treatment is heat — the wood is held at 56 °C right through its core for 30 minutes — or, where a destination still accepts it, methyl bromide fumigation. The stamp carries the country code, the treatment provider’s registration number and the treatment code, which is what a customs officer actually looks for.',
  },
  {
    q: 'Do all wooden pallets need ISPM-15 treatment?',
    a: 'Only solid wood leaving the country. Pallets moving inside India need nothing. Plywood, pressed-wood fibre, plastic, metal and paper pallets are all outside the standard, because the material has either been heat-processed in manufacture or is not wood at all. If your shipment is domestic, do not pay for treatment you do not need.',
  },
  {
    q: 'How long does it take to get ISPM-15 pallets?',
    a: 'Standard sizes run 3–10 working days from order confirmation, treatment and stamping included. A custom size adds to that depending on the build. If you are working to a stuffing date, tell us the date rather than a required-by date — it is the one that decides whether we prioritise the run.',
  },
  {
    q: 'What paperwork comes with the pallets?',
    a: 'The IPPC mark is burned or stencilled onto the pallet itself, and the treatment certificate goes out with the shipment. Your CHA or freight forwarder will normally ask for the certificate; the mark on the timber is what is inspected at the border.',
  },
  {
    q: 'Heat treatment or fumigation — which do I need?',
    a: 'Heat treatment is accepted everywhere ISPM-15 applies and is the default. Methyl bromide fumigation is being phased out and some destinations refuse it outright, but a few buyers and routes still specifically ask for it, so we do both. If your buyer has not specified, heat treatment is the safer answer. The two are compared in detail on our heat treatment versus fumigation page.',
  },
  {
    q: 'Can you treat pallets I already have?',
    a: 'Tell us what you have and where it is. Whether treating existing stock makes sense depends on its condition and on how much handling it would take to get it to us and back — sometimes it is cheaper to treat, sometimes to replace. We will say which rather than default to the larger order.',
  },
  {
    q: 'What happens if the pallet is not treated correctly?',
    a: 'The consignment is held at the destination port. Depending on the country the options are treatment on arrival, re-export or destruction, and all three are paid for by the shipper while the cargo sits. The cost of the pallet is almost never the expensive part of that outcome.',
  },
  {
    q: 'Which sizes do you make?',
    a: 'We build to the cargo rather than to a list. Export work often lands on the Euro footprint at 1200 × 800 mm or the CP series used by the chemical industry, and we make those, but a pallet sized to your load usually ships better than a standard one your load does not quite fit.',
  },
];

/** The types most often asked for by name, each with the page that sells it. */
const TYPES: { href: string; name: string; img: string; alt: string; note: string }[] = [
  {
    href: '/four-way-pallet',
    name: 'Four-way pallets',
    img: '/images/products/four-way-pallets.webp',
    alt: 'Four-way entry wooden pallet with notched stringers for forklift access on all sides',
    note: 'Forklift access on all four sides. The default where handling is tight or unpredictable, and the easier pallet to work in a container.',
  },
  {
    href: '/two-way-pallet',
    name: 'Two-way pallets',
    img: '/images/products/two-way-pallets.jpeg',
    alt: 'Two-way entry wooden pallet with solid stringers along two sides',
    note: 'Entry from two sides, with unbroken stringers carrying the load. Stronger along the span and cheaper to build where handling is predictable.',
  },
  {
    href: '/hardwood-pallet',
    name: 'Hardwood pallets',
    img: '/images/products/hardwood-pallets.jpg',
    alt: 'Heavy-duty hardwood export pallet built for dense industrial cargo',
    note: 'For dense loads and rough handling, where pine would be marked up by the cargo before it reaches the port.',
  },
];

function schema() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
      { '@type': 'ListItem', position: 2, name: 'ISPM-15 Pallets', item: CANONICAL },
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

  /**
   * Product, with no `offers` and no `aggregateRating`. Pallets are quoted to
   * the cargo, so any price here would be invented, and a rating nobody has
   * left is a rich-result violation rather than a shortcut.
   */
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'ISPM-15 Heat Treated Wooden Pallets',
    description:
      'Wooden pallets heat treated to 56 °C core temperature for 30 minutes and marked with the IPPC stamp, manufactured to cargo dimensions for export shipments.',
    category: 'Export Wood Packaging',
    material: 'Pine and hardwood timber',
    brand: { '@type': 'Brand', name: 'Europack' },
    manufacturer: { '@type': 'Organization', name: 'Europack', url: 'https://europackindia.com' },
    image: 'https://europackindia.com/images/products/hardwood-pallets.jpg',
    url: CANONICAL,
  };

  return [breadcrumb, faq, product];
}

export default function Ispm15PalletsPage() {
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
            <span className="text-slate-700 font-semibold">ISPM-15 Pallets</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-5">
            ISPM-15 Pallets
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Export pallets, heat treated to 56&nbsp;°C through the core and stamped with the IPPC mark —
            built to your cargo size in Bhiwandi and Vadodara, with the treatment certificate in the
            shipment file. We have manufactured export wood packaging since 1992.
          </p>

          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden mb-12 bg-slate-100">
            <Image
              src="/images/products/hardwood-pallets.jpg"
              alt="Heat treated hardwood export pallets stacked at the Europack plant, carrying the IPPC mark"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">What you are actually buying</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              An ISPM-15 pallet is an ordinary wooden pallet that has been through one extra step and can
              prove it. The timber is heated until its core — not its surface — holds 56&nbsp;°C for
              thirty minutes, and the finished pallet is marked with the IPPC stamp: country code,
              the treatment provider&rsquo;s registration number, and the code for the treatment used.
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              That mark is the whole point. It is what an inspector at the destination looks for, and it
              is the difference between a container that clears and one that sits. The pallet underneath
              is specified the same way any other export pallet is — by the weight of the load, how it is
              lifted, and how high it stacks.
            </p>
            <p className="text-slate-700 leading-relaxed">
              If you want the standard itself rather than the pallet, our{' '}
              <Link href="/ispm-15-certification" className="font-semibold text-[#FF6600] hover:underline">
                ISPM-15 certification guide
              </Link>{' '}
              sets out what the rules require and which documents your buyer is likely to ask for.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">When you need it, and when you do not</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              The standard covers solid wood packaging crossing a border. That is narrower than it is often
              sold as, and paying for treatment you do not need is common:
            </p>
            <ul className="space-y-3 text-slate-700 leading-relaxed mb-4">
              <li>
                <strong className="text-slate-900">Domestic movement</strong> — no treatment, no stamp, no
                certificate. A pallet going from Bhiwandi to Pune needs none of this.
              </li>
              <li>
                <strong className="text-slate-900">Plywood and pressed-wood pallets</strong> — exempt. The
                material was already heat-processed when it was made, so there is nothing to treat.
              </li>
              <li>
                <strong className="text-slate-900">Plastic, metal and paper</strong> — outside the standard
                entirely, because ISPM-15 is about wood.
              </li>
              <li>
                <strong className="text-slate-900">Solid wood leaving India</strong> — this is the case that
                needs treatment and a mark, and the only one.
              </li>
            </ul>
            <p className="text-slate-700 leading-relaxed">
              If a compliant pallet is awkward for your route — a tight sailing date, or a buyer who will not
              take stamped timber — the exempt materials are a legitimate way round it rather than a
              downgrade. The{' '}
              <Link href="/industrial-pallets" className="font-semibold text-[#FF6600] hover:underline">
                material comparison
              </Link>{' '}
              goes through the trade-offs.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">Heat treatment or fumigation</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Both satisfy ISPM-15, and we do both. Heat treatment is accepted wherever the standard applies
              and is what we supply unless you ask otherwise. Methyl bromide fumigation is being phased out
              and some destinations now refuse it, but certain buyers and routes still call for it by name,
              so it stays available.
            </p>
            <p className="text-slate-700 leading-relaxed">
              If your buyer has not specified, heat treatment is the safer answer. Where it matters,{' '}
              <Link href="/heat-treatment-vs-fumigation" className="font-semibold text-[#FF6600] hover:underline">
                the two are compared in full here
              </Link>
              .
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-5">The pallets people ask for by name</h2>
            <div className="space-y-5">
              {TYPES.map((t) => (
                <article key={t.href} className="sm:flex gap-5 rounded-2xl border border-slate-200 p-5 hover:border-[#FF6600] transition-colors">
                  <div className="relative w-full sm:w-44 shrink-0 aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-4 sm:mb-0">
                    <Image src={t.img} alt={t.alt} fill sizes="176px" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 mb-2">
                      <Link href={t.href} className="hover:text-[#FF6600] transition-colors">{t.name}</Link>
                    </h3>
                    <p className="text-slate-700 leading-relaxed mb-3">{t.note}</p>
                    <Link href={t.href} className="text-[14px] font-bold text-[#FF6600] hover:underline">
                      See {t.name.toLowerCase()} &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">Where they are made, and why it matters</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Pallets are bulky, low-value-per-cubic-metre freight, so what you pay delivered turns on
              distance and road access far more than on the price of the pallet. Our Bhiwandi site sits
              inside Mumbai&rsquo;s logistics belt with direct road access to JNPT, and we also manufacture
              in Vadodara for the Gujarat GIDC belt.
            </p>
            <p className="text-slate-700 leading-relaxed">
              That is what makes delivery to a Pune, Nashik or Navi Mumbai plant — or straight to the port
              for a stuffing date — an ordinary order rather than an expedite. We deliver to JNPT, Mundra,
              Chennai, Vizag and Kolkata, working to your CHA&rsquo;s timeline.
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
            <h2 className="text-xl font-black text-slate-900 mb-3">Send us the shipment, not the pallet size</h2>
            <p className="text-slate-600 leading-relaxed mb-5">
              Weight, footprint, destination and stuffing date. We come back with a specification, the
              treatment it needs, and a landed price — usually within one business day.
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

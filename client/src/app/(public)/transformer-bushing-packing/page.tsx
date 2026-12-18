import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

/**
 * /transformer-bushing-packing
 *
 * Written from the 57-slide job deck filed as "presentation atlanta" — a
 * real bushing packing job, photographed step by step. Every technical
 * statement below is something that deck shows or captions: the HDPE lining
 * on the case base, 40-density EPE foam, cradles cut to the bushing profile,
 * interlocking supports, stretch wrap, cross-reinforced battens, lashing
 * belts positioned to the centre of gravity, crane lift on slings, long-bed
 * trailer.
 *
 * Three deliberate decisions:
 *
 * 1. The URL targets the work, not the customer. The deck is named after a
 *    client; "atlanta" as a slug would chase a US city nobody searches from
 *    when sourcing Indian export packing, while "transformer bushing packing"
 *    is what a procurement engineer actually types.
 *
 * 2. No customer is named. The deck is an internal job record, and naming
 *    the buyer, their equipment and their project needs their permission.
 *    Adding the name later is one line; un-publishing it is not.
 *
 * 3. One photograph, from the deck's own cover. No stock images and nothing
 *    generated — the value of this page is that the picture is real work.
 *
 * The deck captions a "40 METRES" long-bed truck. That is not credible — it
 * is almost certainly 40 feet — so the figure is omitted rather than
 * repeated. An invented number on a technical page costs more than it buys.
 */

const CANONICAL = 'https://europackindia.com/transformer-bushing-packing';
const HERO = '/images/case-studies/transformer-bushing-packing-epe-foam-cradles.jpg';

export const metadata: Metadata = {
  title: 'Transformer Bushing Packing — Foam Cradles & Export Cases | Europack',
  description:
    'How transformer bushings are packed for export: HDPE-lined cases, 40-density EPE foam cradles cut to the bushing profile, cross-braced battens and centre-of-gravity lifting. From a real job in Mumbai and Vadodara.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Transformer Bushing Packing — Foam Cradles & Export Cases',
    description:
      'HDPE-lined cases, EPE foam cradles cut to the bushing profile, cross-braced battens and centre-of-gravity lifting.',
    url: CANONICAL,
    images: [HERO],
    type: 'article',
  },
};

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How are transformer bushings packed for export?',
    a: 'On their side, in a cradle, not standing up. The case base is lined with HDPE sheet, a bed of EPE foam is laid over it, and foam blocks are cut into saddle shapes matched to the diameter of each bushing so the weight is carried along the body rather than at a few points. The bushing is wrapped, supports are interlocked over it to stop it rolling, and cross-braced wooden battens are fixed inside the case so it cannot move in transit.',
  },
  {
    q: 'Why does bushing packing use shaped foam rather than loose fill?',
    a: 'Because a bushing is a long cylinder with a heavy flange partway along it, and loose fill lets it settle. Once it settles it is resting on a small area, and in road transport that becomes a point load that works against the porcelain. A cradle cut to the profile spreads the weight along the body and keeps the item where it was placed for the whole journey.',
  },
  {
    q: 'What foam density is used?',
    a: '40 density EPE on this job. Density is chosen against the weight of the item and the drop it has to absorb — too soft and it bottoms out under a heavy bushing, too hard and it stops cushioning and simply transmits the shock. It is specified per item rather than carried over from the last order.',
  },
  {
    q: 'Why is the case lined with HDPE?',
    a: 'It is a moisture barrier between the timber and the contents. Timber takes up and gives off water with the weather, and a sea voyage puts the case through repeated condensation cycles. The lining keeps that away from the foam and the bushing, and it also stops timber resin and dust marking the surfaces.',
  },
  {
    q: 'How is a packed bushing case lifted?',
    a: 'With belts positioned against the centre of gravity, not at the midpoint of the case. A case holding one heavy item and a lot of foam is not balanced where it looks balanced, and slinging it by eye tilts the load the moment it leaves the ground. The CG is worked out before lifting, the belts are set to it, and the same figure governs how the case is rested on the trailer.',
  },
  {
    q: 'Can smaller bushings go in one case together?',
    a: 'Yes, and it is usually the better answer for the smaller sizes. Each one gets its own foam pocket, the pockets are separated so nothing touches anything else, and battens are fixed between them to lock and chock the group. The alternative, one case per item, costs more in timber and in container space without packing them any better.',
  },
  {
    q: 'Do these cases need ISPM-15 treatment?',
    a: 'If the case is solid wood and the shipment leaves India, yes — heat treatment at 56 °C and the IPPC stamp. Plywood cases are exempt because the material is already heat-processed. Which one is right depends more on the weight and the number of trips than on the treatment question.',
  },
  {
    q: 'Where is this work done?',
    a: 'At our plants, or at yours. Bushings are awkward and heavy enough that packing them at the works that built them often avoids a loading cycle, so our crews travel with timber, foam and fixings and build around the item in place. We manufacture at Mumbai, Bhiwandi, Vadodara and Jamshedpur.',
  },
];

const STEPS: { n: string; title: string; body: string }[] = [
  {
    n: '01',
    title: 'Case base lined with HDPE',
    body: 'The timber base is lined before anything else goes in, putting a moisture barrier between the wood and the contents for the whole voyage.',
  },
  {
    n: '02',
    title: 'EPE foam bed laid over the lining',
    body: '40-density EPE across the full base, so the cradles above it sit on a continuous cushion rather than directly on boards.',
  },
  {
    n: '03',
    title: 'Cradles cut to the bushing profile',
    body: 'Foam blocks are shaped into saddles matched to each diameter. The weight is carried along the body of the bushing instead of at the two points where a flat bed would touch it.',
  },
  {
    n: '04',
    title: 'Bushing positioned and wrapped',
    body: 'The item is laid into its cradle, covered in foam over the exposed faces, and the ends are sealed before stretch film goes over the whole assembly.',
  },
  {
    n: '05',
    title: 'Supports interlocked over the item',
    body: 'Foam supports are interlocked above the bushing so it cannot lift or roll out of the cradle when the case is handled.',
  },
  {
    n: '06',
    title: 'Cross-braced battens fixed inside',
    body: 'Wooden battens are fitted across the case, bearing on the packed item from above and the sides. This is what holds the load still once the case is closed and on the road.',
  },
  {
    n: '07',
    title: 'Closed, reinforced and inspected',
    body: 'The case is assembled, reinforced and checked before it is marked. Smaller bushings are grouped the same way, each in its own pocket, locked and chocked between battens.',
  },
  {
    n: '08',
    title: 'Lifted and loaded to the centre of gravity',
    body: 'Lashing belts are positioned against the calculated CG, the case is lifted on slings by crane, and it is rested on a long-bed trailer to the same figure.',
  },
];

function schema() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
      { '@type': 'ListItem', position: 2, name: 'Transformer Bushing Packing', item: CANONICAL },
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

  /** HowTo, because the page documents a sequence that was actually carried out. */
  const howto = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Packing transformer bushings for export',
    description:
      'The sequence used to pack transformer bushings into HDPE-lined timber cases on shaped EPE foam cradles for road and sea transport.',
    image: `https://europackindia.com${HERO}`,
    step: STEPS.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: s.body,
    })),
  };

  return [breadcrumb, faq, howto];
}

export default function TransformerBushingPackingPage() {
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
            <span className="text-slate-700 font-semibold">Transformer Bushing Packing</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-5">
            Transformer Bushing Packing
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            A bushing is the worst shape in a transformer works: long, cylindrical, heavy at one end,
            and brittle where it matters. It will not sit flat, it will not stand safely, and it does
            not forgive a point load. This is how a consignment of them was packed and shipped.
          </p>

          <figure className="mb-12">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100">
              <Image
                src={HERO}
                alt="Open timber export case lined with HDPE sheet, with shaped EPE foam cradles cut to the bushing profile laid along the base, on the shop floor beside a transformer"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[13px] leading-relaxed text-slate-500">
              The case before loading: HDPE lining, a continuous EPE foam bed, and saddle-cut cradles
              spaced to the bushings they will carry. A finished transformer stands behind it.
            </figcaption>
          </figure>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">Why bushings are packed differently</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Most export packing problems are about keeping water out and absorbing shock. A bushing adds
              a third: it concentrates its own weight. The body is a long insulator, the mass sits unevenly
              along it, and the material that has to survive the journey is the part least able to take a
              localised load.
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              Lay one on a flat foam bed and it touches at two points. Everything the road does to that
              case for the next several hundred kilometres is delivered through those two points. The
              cradle exists to turn that back into a distributed load — which is why the foam is cut to the
              profile rather than simply stacked under it.
            </p>
            <p className="text-slate-700 leading-relaxed">
              The second difference is the lift. A case holding one heavy item and a large volume of foam
              is nowhere near as balanced as it looks, and that is dealt with before the crane arrives
              rather than discovered underneath it.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6">The sequence</h2>
            <ol className="space-y-5">
              {STEPS.map((s) => (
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

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">What decides the specification</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Four things, and none of them is the size of the box. The <strong className="text-slate-900">diameter
              and length</strong> set the cradle geometry. The <strong className="text-slate-900">weight and where
              it sits</strong> set the foam density and the lifting points. The{' '}
              <strong className="text-slate-900">route</strong> decides whether the case is braced for a port run or
              for a long road leg first. And the <strong className="text-slate-900">destination</strong> decides the
              timber: solid wood crossing a border needs{' '}
              <Link href="/ispm-15-pallets" className="font-semibold text-[#FF6600] hover:underline">
                ISPM-15 heat treatment and the IPPC stamp
              </Link>
              , plywood does not.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Where the contents are machined or unpainted, a barrier layer goes in as well —{' '}
              <Link href="/vacuum-packing" className="font-semibold text-[#FF6600] hover:underline">
                aluminium barrier foil with desiccant
              </Link>
              , or VCI where the shape is awkward to seal. The HDPE lining handles timber moisture; it is
              not a substitute for a sealed barrier on a long sea leg.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">Packed at your works, or ours</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Bushings are heavy and awkward enough that moving them twice is its own risk. For most of
              this work our crew travels to the plant that built the item with timber, foam and fixings,
              and the case is built around the bushing where it stands. That avoids a loading cycle and
              produces a closer fit than a case built to a drawing.
            </p>
            <p className="text-slate-700 leading-relaxed">
              We manufacture at Mumbai, Bhiwandi, Vadodara and Jamshedpur, and deliver to JNPT, Mundra,
              Chennai, Vizag and Kolkata. For transformer works in the Gujarat GIDC belt the Vadodara
              plant is usually the shorter road;{' '}
              <Link href="/export-packing-in-pune" className="font-semibold text-[#FF6600] hover:underline">
                Pune
              </Link>{' '}
              and{' '}
              <Link href="/export-packing-in-nashik" className="font-semibold text-[#FF6600] hover:underline">
                Nashik
              </Link>{' '}
              are served from Bhiwandi.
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
            <h2 className="text-xl font-black text-slate-900 mb-3">Send us the bushing, not the box size</h2>
            <p className="text-slate-600 leading-relaxed mb-5">
              Diameter, length, weight, how many, and where it is going. Say whether it is packed at your
              works or ours. We come back with a specification and a landed price, usually within one
              business day.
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

import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

/**
 * /hazardous-cargo-packing
 *
 * Written from the 20-slide dangerous goods deck (39.hazardous Cargo.pptx,
 * 36 photographs). The deck supplies the UN material letter codes, the test
 * regime, IMDG package classification, marking, jumbo boxes, CFB strapping
 * and 20 L / 210 L drum packing.
 *
 * DELIBERATELY NOT CLAIMED: that Europack holds UN certification for any
 * packaging design. A UN mark belongs to a specific design that has passed
 * the tests at an approved laboratory, and asserting one the company may not
 * hold would be a regulatory misstatement, not a marketing flourish. The page
 * therefore explains what the regime requires and what we build to, and asks
 * the buyer for their UN number and class. If the certification does exist,
 * the numbers can be added here and this note deleted.
 *
 * One photograph, from the deck. No stock, nothing generated.
 */

const CANONICAL = 'https://europackindia.com/hazardous-cargo-packing';
const HERO = '/images/case-studies/hazardous-cargo-cfb-boxes-on-pallets.jpg';

export const metadata: Metadata = {
  title: 'Hazardous Cargo Packing — IMDG, UN Codes & Drum Packing | Europack',
  description:
    'Packing dangerous goods for export: IMDG classification, UN packaging codes and material letters, the test regime, marking and labelling, 20 L and 210 L drum packing, jumbo boxes and strapping.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'Hazardous Cargo Packing — IMDG, UN Codes & Drum Packing',
    description:
      'What dangerous goods packaging has to satisfy, and how it is built: UN codes, the test regime, marking, drums and jumbo boxes.',
    url: CANONICAL,
    images: [HERO],
    type: 'article',
  },
};

/** The UN material letters, exactly as the deck lists them. */
const MATERIALS: { code: string; material: string }[] = [
  { code: 'A', material: 'Steel' },
  { code: 'B', material: 'Aluminium' },
  { code: 'C', material: 'Natural wood' },
  { code: 'D', material: 'Plywood' },
  { code: 'F', material: 'Reconstituted wood' },
  { code: 'G', material: 'Fibreboard' },
];

/** The performance tests a dangerous goods design has to survive. */
const TESTS: string[] = [
  'Drop test',
  'Stack load test',
  'Vibration test',
  'Leak proof test',
  'Air pressure test',
  'Puncture test',
  'Inclined impact test',
  'Rolling test',
  'Cobb test (water absorption)',
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What counts as hazardous cargo?',
    a: 'Goods classified as dangerous for transport under the IMDG Code at sea, or the equivalent regimes by air, road and inland waterway. It is a much wider category than most exporters expect — it takes in paints, solvents, adhesives, batteries, aerosols, many chemicals and a good deal of ordinary industrial consumable stock. If your material safety data sheet gives a UN number, it is dangerous goods.',
  },
  {
    q: 'What do the letters in a UN packaging code mean?',
    a: 'They identify the material the packaging is made from. A is steel, B aluminium, C natural wood, D plywood, F reconstituted wood and G fibreboard, and they combine with a number for the package type and further characters for the packing group and the testing details. The full code on the package tells an inspector exactly what design it is and what it was tested to carry.',
  },
  {
    q: 'Does the packaging have to be tested?',
    a: 'The design does. A dangerous goods package is approved as a design that has passed a defined set of tests — drop, stack load, vibration, leak proof, air pressure, puncture, inclined impact, rolling, and water absorption for fibreboard — and the UN mark certifies that specific design, not the batch in front of you. This is why you cannot make a UN package by copying the dimensions of one.',
  },
  {
    q: 'Do you supply UN-certified packaging?',
    a: 'Tell us the UN number, the class and the packing group, and we will tell you exactly what your consignment needs and what we can supply against it. We would rather have that conversation before quoting than issue a confident answer about a certification that has to match your specific material.',
  },
  {
    q: 'How are drums packed and secured?',
    a: 'By size and by what happens to them next. 20 litre drums are usually unitised on a pallet, stretch wrapped and strapped, with a collar or tray stopping movement at the base. 210 litre MS drums are handled individually, stood on a pallet built for the diameter and secured so they cannot walk — a drum that shifts in a container takes the rest of the stow with it.',
  },
  {
    q: 'What marking has to be on the package?',
    a: 'The UN specification mark for the design, plus the hazard labels, the proper shipping name, the UN number and the orientation and handling marks. Marking is not decoration on this cargo: it is how an inspector, a stevedore and an emergency responder know what they are standing next to, and wrong or missing marking stops a consignment as effectively as a failed package.',
  },
  {
    q: 'Can hazardous and general cargo go in the same case?',
    a: 'Usually not, and where it is permitted the segregation rules get complicated quickly. The practical answer is to pack them separately and let your freight forwarder handle segregation in the container plan. Tell us early if a consignment is mixed, because it changes the packing before it changes the paperwork.',
  },
];

function schema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
        { '@type': 'ListItem', position: 2, name: 'Hazardous Cargo Packing', item: CANONICAL },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'Hazardous cargo packing',
      serviceType: 'Dangerous goods packing for export',
      url: CANONICAL,
      image: `https://europackindia.com${HERO}`,
      provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
    },
  ];
}

export default function HazardousCargoPackingPage() {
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
            <span className="text-slate-700 font-semibold">Hazardous Cargo Packing</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-5">
            Hazardous Cargo Packing
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            With dangerous goods the packaging is not protection, it is compliance. A case that would be
            perfectly adequate for the same item non-classified will be refused, and the refusal happens
            at the port with the container already booked.
          </p>

          <figure className="mb-12">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100">
              <Image
                src={HERO}
                alt="Large corrugated fibreboard boxes with telescopic lids, banded onto plastic pallets with plywood collars and marked with handling symbols"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[13px] leading-relaxed text-slate-500">
              Jumbo fibreboard boxes on collar pallets, strapped and marked — the format most often used
              where the contents are classified but not liquid.
            </figcaption>
          </figure>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">The approval is on the design, not the box</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              This is the part most exporters get caught by. A dangerous goods package is certified as a{' '}
              <strong className="text-slate-900">design</strong> that has passed a defined battery of
              tests. The UN mark on the side refers to that tested design. You cannot produce a compliant
              package by measuring an approved one and building the same thing, and a package that is
              physically stronger than a certified one is still not certified.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Which is why the first question on this cargo is never "how big is it". It is the UN number,
              the class and the packing group — those three decide what the packaging has to be before
              anyone talks about dimensions.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-5">Reading the code</h2>
            <p className="text-slate-700 leading-relaxed mb-5">
              The letter in a UN packaging code is the material it is built from:
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-left text-[15px]">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-black uppercase text-[11px] tracking-widest">Letter</th>
                    <th scope="col" className="px-5 py-3 font-black uppercase text-[11px] tracking-widest">Material</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {MATERIALS.map((m) => (
                    <tr key={m.code}>
                      <td className="px-5 py-3 font-black text-slate-900 tabular-nums">{m.code}</td>
                      <td className="px-5 py-3 text-slate-700">{m.material}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-700 leading-relaxed mt-5">
              A number for the package type and further characters for the packing group and the test
              details complete the code, so the mark tells an inspector precisely which approved design is
              in front of them and what it was tested to carry.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-5">What the design has to survive</h2>
            <div className="flex flex-wrap gap-2.5">
              {TESTS.map((t) => (
                <span key={t} className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2 text-[13px] font-semibold text-slate-700">
                  {t}
                </span>
              ))}
            </div>
            <p className="text-slate-700 leading-relaxed mt-5">
              The Cobb test measures how much water a fibreboard absorbs, which is why it only applies to
              paper-based packaging — and why a fibreboard design approved for a dry powder tells you
              nothing about the same box in a humid hold.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">Drums, boxes and unitising</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              <strong className="text-slate-900">20 litre drums</strong> are normally unitised: stood on a
              pallet, restrained at the base so they cannot walk, stretch wrapped and strapped as a block.
              The failure to avoid is a layer shifting in transit and loading the strapping instead of the
              pallet.
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              <strong className="text-slate-900">210 litre MS drums</strong> are handled individually,
              on a base built for the diameter. A full drum is heavy enough that if it moves at all it
              will take the rest of the stow with it, so the restraint matters more than the cushioning.
            </p>
            <p className="text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Jumbo fibreboard boxes</strong> on collar pallets cover
              most classified solids: strapped, marked and stackable, and lighter than timber for the same
              footprint. Where the contents need a timber case instead, the{' '}
              <Link href="/ispm-15-pallets" className="font-semibold text-[#FF6600] hover:underline">
                ISPM-15 rules
              </Link>{' '}
              apply on top of the dangerous goods rules — the two regimes are independent and you have to
              satisfy both.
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
            <h2 className="text-xl font-black text-slate-900 mb-3">Send the UN number first</h2>
            <p className="text-slate-600 leading-relaxed mb-5">
              UN number, class, packing group and quantity per package, plus the mode of transport. That
              determines what the packaging has to be, and it is a much shorter conversation than starting
              from the dimensions.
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

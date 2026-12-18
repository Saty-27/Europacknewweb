import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

/**
 * /vci-packing
 *
 * Written from the 46-slide VCI deck (102.VCI PACKING.pptx, 69 photographs).
 * The deck's own slide 2 lists the forms Europack works in — VCI polythene
 * film, VCI stretch film, VCI with kraft paper, VCI/kraft/paper/HDPE
 * laminate, VCI tablets, VCI sprays and liquids — and the rest of it is
 * covers, bags and laminate covers in use.
 *
 * Positioned against /vacuum-packing deliberately. That page sells the
 * sealed aluminium barrier system; this one is the other half of the same
 * decision, and the pages link to each other rather than both trying to own
 * "corrosion protection". The distinction a buyer actually needs is when a
 * seal is worth it and when a vapour emitter is the better answer.
 *
 * One photograph, from the deck. No stock, nothing generated.
 */

const CANONICAL = 'https://europackindia.com/vci-packing';
const HERO = '/images/case-studies/vci-packing-barrier-lined-collar-pallet.jpg';

export const metadata: Metadata = {
  title: 'VCI Packing — Film, Paper, Laminate & Emitters | Europack',
  description:
    'VCI packing for export: polythene and stretch film, VCI kraft paper, VCI/HDPE laminate covers, bags, tablets and sprays. How vapour corrosion inhibitors work and when they beat a sealed barrier.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'VCI Packing — Film, Paper, Laminate & Emitters',
    description:
      'How vapour corrosion inhibitors protect machined steel in transit, and when to use film, paper, laminate or an emitter.',
    url: CANONICAL,
    images: [HERO],
    type: 'article',
  },
};

const FORMS: { name: string; use: string }[] = [
  {
    name: 'VCI polythene film',
    use: 'The general-purpose form. Wrapped or bagged around the item, it suits regular shapes and is the cheapest way to get an inhibited atmosphere around a part.',
  },
  {
    name: 'VCI stretch film',
    use: 'For palletised loads that are wrapped anyway. The inhibitor travels with the wrap, so unitising and protecting happen in one pass rather than two.',
  },
  {
    name: 'VCI kraft paper',
    use: 'Interleaving. Between stacked sheets, around bright bar, or inside a box where film would trap condensate against the surface. Paper breathes where film does not.',
  },
  {
    name: 'VCI + kraft + HDPE laminate',
    use: 'A heavier cover for long sea legs. The HDPE layer resists handling damage, the kraft carries the inhibitor, and the laminate takes a fold without splitting.',
  },
  {
    name: 'VCI covers and bags',
    use: 'Made to the item rather than wrapped around it. For a gearbox, a motor or an assembly with awkward geometry, a made cover is quicker to fit and far less likely to be fitted badly.',
  },
  {
    name: 'VCI tablets and emitters',
    use: 'For enclosed voids — control cabinets, housings, anything with an interior you cannot line. The tablet charges the air inside the enclosure.',
  },
  {
    name: 'VCI sprays and liquids',
    use: 'Where the surface itself has to carry the protection: bores, threads and machined faces that will be wiped down on arrival rather than unwrapped.',
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is VCI packing?',
    a: 'VCI stands for vapour corrosion inhibitor. The packaging material carries a compound that slowly releases a vapour; the vapour settles as an invisible molecular layer on exposed metal and stops the electrochemical reaction that produces rust. The protection is in the air around the part, not in a coating you have to remove, which is why the item can usually be unwrapped and put straight into service.',
  },
  {
    q: 'How is VCI different from vacuum or barrier foil packing?',
    a: 'A sealed aluminium barrier with desiccant removes the moisture and keeps new moisture out. VCI does not exclude moisture — it makes the moisture harmless. The barrier approach is stronger and lasts longer, but it depends on a seal that must stay intact for the whole voyage, and it costs more. VCI tolerates an imperfect enclosure, which is often the practical difference.',
  },
  {
    q: 'Which should I use for my shipment?',
    a: 'Roughly: the longer the transit, the higher the value and the more finely machined the surface, the more a sealed barrier is worth. For a few weeks of sea freight on general machined steel, VCI usually does the job at a fraction of the cost. For a six-month storage leg at destination, or for anything that cannot be reworked if it arrives bloomed, seal it. Where geometry makes a clean seal unlikely, VCI is the more honest answer even on a long leg.',
  },
  {
    q: 'How long does VCI protection last?',
    a: 'It depends on the material, the enclosure and the conditions, and anyone quoting a single number is guessing. The practical rule is that the inhibitor keeps working while the enclosure stays reasonably closed — a tear, an open end or a cover left off at destination lets the vapour disperse and the protection goes with it. That failure mode is far more common than the inhibitor being exhausted.',
  },
  {
    q: 'Does the consignee have to do anything on arrival?',
    a: 'Keep it wrapped until it is needed. The single most common cause of a VCI failure is the package being opened for inspection at the port and not resealed. If the goods will be inspected, say so when the packing is specified and we will build in a way to close it again.',
  },
  {
    q: 'Can VCI be used with wooden cases and pallets?',
    a: 'Yes, and it usually is. The timber handles the mechanical job and the VCI handles the chemical one. Note that the two are independent: a case that is ISPM-15 heat treated is saying nothing about corrosion, and a VCI-lined case still needs the IPPC stamp if it is solid wood crossing a border.',
  },
  {
    q: 'Is VCI safe for non-ferrous metals?',
    a: 'Only with the right formulation. Standard ferrous VCI is not automatically suitable for copper, brass or aluminium, and the wrong one can stain. Tell us what the metal is rather than just "steel parts" — mixed assemblies are where this goes wrong.',
  },
];

function schema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
        { '@type': 'ListItem', position: 2, name: 'VCI Packing', item: CANONICAL },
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
      name: 'VCI packing',
      serviceType: 'Vapour corrosion inhibitor packing for export cargo',
      url: CANONICAL,
      image: `https://europackindia.com${HERO}`,
      provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
    },
  ];
}

export default function VciPackingPage() {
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
            <span className="text-slate-700 font-semibold">VCI Packing</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-5">
            VCI Packing
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Machined steel does not rust because it got wet. It rusts because it spent six weeks in a
            steel box that was warm by day and cold by night, with nowhere for the condensate to go.
            VCI deals with that by changing the air around the part rather than trying to keep the air out.
          </p>

          <figure className="mb-12">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100">
              <Image
                src={HERO}
                alt="Collar pallet lined with blue VCI film and aluminium barrier laminate, with a perforated fibreboard separator laid over the base"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
              <figcaption className="mt-3 text-[13px] leading-relaxed text-slate-500">
                A collar pallet being lined before loading — VCI film to the walls, barrier laminate folded
                in, and a perforated separator over the base.
              </figcaption>
          </figure>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">How it actually works</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              The packaging material is impregnated with a compound that sublimes — it moves from solid to
              vapour at ordinary temperatures, slowly. That vapour fills the enclosed space and deposits an
              invisible molecular layer on any exposed metal, which interrupts the electrochemical reaction
              that would otherwise produce rust.
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              Two consequences matter commercially. The protection reaches surfaces you cannot touch —
              inside bores, under flanges, down threads — because vapour goes where a brush does not. And
              there is nothing to remove on arrival: the part is unwrapped and used, with no degreasing
              step and no solvent disposal.
            </p>
            <p className="text-slate-700 leading-relaxed">
              The limitation follows from the same mechanism. The vapour has to stay in the enclosure. An
              open end, a torn cover or a package opened at the port and not closed again lets it disperse,
              and the protection goes with it.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-5">The forms, and what each is for</h2>
            <div className="space-y-4">
              {FORMS.map((f) => (
                <article key={f.name} className="rounded-2xl border border-slate-200 p-5">
                  <h3 className="text-base font-black text-slate-900 mb-1.5">{f.name}</h3>
                  <p className="text-slate-700 leading-relaxed text-[15px]">{f.use}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-4">VCI or a sealed barrier?</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              These are the two real options and they fail in opposite ways.{' '}
              <Link href="/vacuum-packing" className="font-semibold text-[#FF6600] hover:underline">
                A sealed aluminium barrier with desiccant
              </Link>{' '}
              takes the moisture out and keeps it out. It is the stronger protection and the right answer
              for long storage or for surfaces that cannot be reworked — but it depends entirely on a seal
              holding, and a seal around an awkward casting is harder to achieve than it looks on a
              quotation.
            </p>
            <p className="text-slate-700 leading-relaxed">
              VCI asks less of the enclosure. It will go on working inside a case that breathes, around a
              shape nobody could have sealed cleanly, and at a fraction of the cost. For most machined
              steel on a few weeks of sea freight, that is the sensible trade. Tell us the transit time,
              the destination climate and whether the goods go into store on arrival, and we will say
              which one your shipment actually needs rather than defaulting to the dearer one.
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
            <h2 className="text-xl font-black text-slate-900 mb-3">Tell us the metal and the route</h2>
            <p className="text-slate-600 leading-relaxed mb-5">
              What the surface is, whether the assembly is mixed metals, how long it is in transit and
              whether it goes into store at the far end. That is enough for us to specify the protection
              and price it.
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

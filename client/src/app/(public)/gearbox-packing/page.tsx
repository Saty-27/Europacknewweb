import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /gearbox-packing — from ELECON PPT.pptx (44 slides, 45 photographs).
 * The deck captions the sequence precisely: base preparation, gearbox
 * placed and bolted down, nuts tightened both sides, VCI lining on the
 * base, shafts protected with foam, box assembled around it, two wooden
 * supports over the gearbox, additional supports for roll protection,
 * longitudinal and transverse supports for roll and drop protection, top
 * support, box nailed and battened.
 *
 * The photograph used is the finished case rather than the gearbox itself:
 * the shots of the machine show the manufacturer's nameplate, and naming a
 * customer from an internal job record needs their permission.
 */

const PATH = '/gearbox-packing';
const HERO = '/images/case-studies/gearbox-packing-finished-case-ippc-stamp.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Gearbox Packing for Export — Bolted Bases & Shaft Protection | Europack',
  description:
    'How industrial gearboxes are packed for export: bolted to the case base, VCI lined, shafts foam-protected, and braced longitudinally and transversely against roll and drop.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Gearbox Packing"
      h1="Gearbox Packing"
      lead={[
        <p key="1">
          A gearbox is dense, top-heavy and has shafts sticking out of it. Three quarters of the weight
          sits in a casing that will happily survive the journey, and the parts that will not are the
          shaft ends, the seals and the mounting faces. Packing it well is mostly about deciding what
          to bolt it to.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Finished timber export case with vertical battens and a burned IPPC ISPM-15 mark reading IN-481 HT',
        caption:
          'The finished case, battened and marked. The brand on the side is the IPPC stamp — country code IN, registration 481, HT for heat treatment.',
      }}
      sections={[
        {
          heading: 'Bolt it down, do not cushion it',
          body: [
            <p key="a">
              The instinct with heavy machinery is to pack it in foam. For a gearbox that is wrong, and
              expensively so. A dense casing sitting on cushioning will move, and because it is heavy it
              arrives at the end of that movement with real energy. Foam under a gearbox converts a
              rigid load into a slow hammer.
            </p>,
            <p key="b">
              So the gearbox is bolted through its own mounting feet to the case base, with nuts
              tightened on both sides and a final pass once everything is seated. The base becomes part
              of the machine for the duration of the journey, and the case has one rigid object in it
              rather than a loose one.
            </p>,
            <p key="c">
              Cushioning then goes where it is actually needed: on the shaft ends, which protrude, are
              precision surfaces, and are what a sling or a case wall will find first.
            </p>,
          ],
        },
        {
          heading: 'The base is lined before the machine goes on it',
          body: [
            <p key="a">
              VCI lining goes down on the base before the gearbox is placed, not wrapped around it
              afterwards. A bolted machine cannot be lifted again to put something underneath it, and
              the underside — mounting faces, the lower casing, the drain plug area — is where moisture
              collects and where nobody looks on arrival.
            </p>,
            <p key="b">
              Gearboxes usually ship with oil drained or with a preservative charge, which leaves bare
              internal surfaces breathing through the breather. A{' '}
              <Link href="/vci-packing" className="font-semibold text-[#FF6600] hover:underline">
                vapour inhibitor
              </Link>{' '}
              in the enclosed case reaches those internal surfaces in a way that nothing applied to the
              outside can.
            </p>,
          ],
        },
        {
          heading: 'Bracing for roll and for drop are different jobs',
          body: [
            <p key="a">
              The deck this is written from distinguishes them, and the distinction is worth keeping.
              <strong className="text-slate-900"> Roll protection</strong> stops the machine tipping
              about its long axis — a real risk with a top-heavy casing on a narrow base, and the reason
              supports go on diagonally rather than square.
            </p>,
            <p key="b">
              <strong className="text-slate-900">Drop protection</strong> is about what happens when the
              case is set down harder than intended, which is routine. Longitudinal and transverse
              supports spread that shock into the case structure instead of into the bolted feet, and a
              top support stops the machine lifting off its bolts and landing again.
            </p>,
            <p key="c">
              Both are timber bearing on the machine through foam, not foam alone. The timber carries
              the load path; the foam stops the timber marking the paint.
            </p>,
          ],
        },
        {
          heading: 'Closing out',
          body: [
            <p key="a">
              Side walls onto the base, top support fitted, the box nailed through and battened on the
              outside. Battens are not decoration — they are what stops a case panel bowing when the
              whole thing is slung, and what a forklift tine meets instead of the boards.
            </p>,
            <p key="b">
              Then the marking, including the IPPC stamp if the case is solid wood and leaving the
              country. That mark is the one on the hero photograph above, and it is what customs
              inspects rather than any certificate in the file — see{' '}
              <Link href="/ispm-15-pallets" className="font-semibold text-[#FF6600] hover:underline">
                ISPM-15
              </Link>{' '}
              for what it has to say.
            </p>,
          ],
        },
      ]}
      steps={{
        heading: 'The sequence',
        items: [
          { n: '01', title: 'Base prepared', body: 'The case base is built and checked for flatness before anything is set on it — a bolted machine on a base that is not flat loads its own feet.' },
          { n: '02', title: 'VCI lining laid', body: 'Vapour inhibitor goes down on the base first, because the underside cannot be reached once the machine is bolted.' },
          { n: '03', title: 'Gearbox placed and bolted', body: 'The machine is set on the base and bolted through its own mounting feet, nuts fitted on both sides.' },
          { n: '04', title: 'Nuts tightened, then re-tightened', body: 'A first pass to pull it down and a final pass once everything has seated.' },
          { n: '05', title: 'Shafts protected', body: 'Both shaft ends wrapped in foam and film — the protruding precision surfaces are what a sling or a case wall finds first.' },
          { n: '06', title: 'Walls assembled onto the base', body: 'Side walls fixed to the base to form the case around the bolted machine.' },
          { n: '07', title: 'Roll and drop bracing fitted', body: 'Two supports over the gearbox, plus longitudinal and transverse members — roll bracing against tipping, drop bracing to carry shock into the case structure.' },
          { n: '08', title: 'Top support, nailing and battens', body: 'Top support fitted to stop the machine lifting off its bolts, the box nailed through, and battens fixed outside before marking.' },
        ],
      }}
      faqs={[
        {
          q: 'How is a gearbox packed for export?',
          a: 'Bolted through its mounting feet to a VCI-lined case base rather than cushioned on foam, with the shaft ends wrapped in foam and film, and braced with longitudinal and transverse timber supports against both rolling and drop shock. The case is then nailed, battened, marked, and IPPC stamped if it is solid wood leaving the country.',
        },
        {
          q: 'Why bolt the gearbox down instead of packing it in foam?',
          a: 'Because a dense casing on cushioning moves, and a heavy object that moves arrives at the end of that movement with real energy. Foam under a gearbox turns a rigid load into a slow hammer against the case. Bolting makes the base part of the machine for the journey, and the cushioning then goes where it is genuinely needed — on the protruding shafts.',
        },
        {
          q: 'What protects the shafts?',
          a: 'Foam wrap and film over both ends. Shaft ends protrude beyond the body of the machine, so they are the first thing a sling, a case wall or a careless forklift reaches, and they are a precision surface that cannot be dressed out on site.',
        },
        {
          q: 'Should the oil be drained before packing?',
          a: 'That is your call and your manufacturer\u2019s, not ours, but tell us which you have done. A drained gearbox has bare internal surfaces breathing through the breather and benefits more from a vapour inhibitor in the case; a unit shipped with a preservative charge has different needs and sometimes an orientation requirement we have to design around.',
        },
        {
          q: 'Can you pack gearboxes at our works?',
          a: 'Yes. For anything that has to be bolted down it is usually better, because the machine is positioned once instead of being set down, moved and set down again. Our crews travel with timber, fixings, foam and VCI.',
        },
        {
          q: 'What about larger drive assemblies and gear units on skids?',
          a: 'Same logic at a larger scale, with the load path becoming the thing that decides the design — a skid base engineered to the mounting points, lifting positions calculated rather than guessed, and bracing sized to the mass. Send the weight and the mounting drawing and we will specify to it.',
        },
      ]}
      cta={{
        heading: 'Send the mounting drawing and the weight',
        body: 'Mass, overall dimensions, mounting foot positions, shaft projections, and whether the unit is drained or charged. That is what decides the base, the bolting and the bracing.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Gearbox and drive unit export packing',
          serviceType: 'Export packing for industrial gearboxes and drive assemblies',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

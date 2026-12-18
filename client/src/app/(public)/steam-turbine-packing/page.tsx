import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /steam-turbine-packing — from 92.Seimens vadodara.pptx (43 photographs).
 *
 * The distinguishing feature of this job is the double enclosure: critical
 * parts foamed and stretch wrapped, VCI sheet with silica gel inside it, a
 * 4-layer aluminium barrier foil cover vacuum sealed, HDPE over that, then
 * an MS (mild steel) crate attached around the turbine, a wooden box built
 * around the MS crate, and finally a shrink cover heat-shrunk over the lot.
 *
 * The deck names the end customer. No customer is named here.
 */

const PATH = '/steam-turbine-packing';
const HERO = '/images/case-studies/steam-turbine-packing-ms-crate.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Steam Turbine Packing — MS Crate & Barrier Foil | Europack',
  description:
    'Packing a steam turbine for export: foam and stretch wrap on critical parts, VCI with silica gel, vacuum-sealed 4-layer aluminium barrier foil, an MS crate, a timber box around it and a heat-shrunk cover.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Steam Turbine Packing"
      h1="Steam Turbine Packing"
      lead={[
        <p key="1">
          A steam turbine is the most valuable thing most exporters will ever ship, and the least
          forgiving. The clearances inside it are measured in fractions of a millimetre, the surfaces
          are machined, and it cannot be rebuilt at the far end. This job was packed in five
          enclosures, one inside the next.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Steam turbine enclosed in a fabricated mild steel crate before the timber box is built around it',
        caption:
          'The mild steel crate, fitted around the turbine before the wooden box goes on. The steel takes the handling loads so the timber does not have to.',
      }}
      sections={[
        {
          heading: 'Why a steel crate and a wooden box',
          body: [
            <p key="a">
              Most machinery goes into timber alone, and for most machinery that is right. A turbine of
              this value gets an MS crate — a fabricated mild steel frame — attached around it first,
              with the timber box built around that.
            </p>,
            <p key="b">
              The steel does the structural job. It takes the slinging, the stacking and anything the
              case meets in handling, and it does so without deflecting onto the machine. Timber is
              strong but it moves: it takes up moisture, it creeps under sustained load, and a panel
              will bow where steel will not. For a load where a few millimetres of intrusion is a
              rebuilt machine, that difference is worth paying for.
            </p>,
            <p key="c">
              The timber box then does what timber is good at — a sacrificial, repairable, inspectable
              outer layer that any port in the world knows how to handle, and which carries the{' '}
              <Link href="/ispm-15-pallets" className="font-semibold text-[#FF6600] hover:underline">
                IPPC mark
              </Link>{' '}
              that customs looks for.
            </p>,
          ],
        },
        {
          heading: 'The barrier, built in layers',
          body: [
            <p key="a">
              Inside the steel, the corrosion protection is a sequence rather than a single product.
              Critical parts are covered in EPE foam and stretch film first — mechanical protection for
              the machined faces and the projections.
            </p>,
            <p key="b">
              Then a VCI sheet with silica gel enclosed inside it, so the atmosphere immediately around
              the machine is both inhibited and dried. Then a four-layer aluminium barrier foil cover,
              and the air drawn out of it and the seam heat sealed. Then HDPE over the whole assembly.
            </p>,
            <p key="c">
              Each layer covers the failure mode of the one before. Desiccant alone saturates. A{' '}
              <Link href="/vacuum-packing" className="font-semibold text-[#FF6600] hover:underline">
                vacuum barrier
              </Link>{' '}
              alone fails completely if the seal is breached. VCI alone disperses if the enclosure
              leaks. Together, a single failure does not reach the machine.
            </p>,
          ],
        },
        {
          heading: 'What the four layers of the foil are for',
          body: [
            <p key="a">
              Aluminium barrier laminate is not foil in the kitchen sense. The construction is a
              sandwich — a polyester outer for puncture and abrasion resistance, an aluminium layer
              that is the actual moisture and gas barrier, and inner layers that carry the heat seal.
            </p>,
            <p key="b">
              The aluminium is what stops water vapour; the plastics are what stop the aluminium being
              torn in handling, because a barrier with a pinhole in it is not a barrier. It is also why
              the seal is heat-made rather than taped: a taped joint is a slow leak by design.
            </p>,
          ],
        },
        {
          heading: 'The outer shrink cover',
          body: [
            <p key="a">
              After the wooden box is complete, a shrink cover goes over it and is heat-shrunk down
              with hot air. On a box that already contains a steel crate and a sealed barrier this can
              look like excess, and it is not: the timber is the layer that gets rained on, and timber
              that takes up water moves, swells and stains.
            </p>,
            <p key="b">
              It also keeps the case clean and the markings legible through a long multi-leg journey,
              which matters more than it sounds when a consignment is being identified on a crowded
              quay.
            </p>,
          ],
        },
      ]}
      steps={{
        heading: 'The sequence',
        items: [
          { n: '01', title: 'Critical parts covered', body: 'EPE foam and stretch film over the machined faces and projections — mechanical protection before any barrier goes on.' },
          { n: '02', title: 'VCI sheet with silica gel', body: 'A vapour inhibitor sheet enclosing the machine, with desiccant inside it, so the trapped atmosphere is both inhibited and dried.' },
          { n: '03', title: 'Four-layer aluminium barrier foil', body: 'A barrier cover drawn over the assembly — polyester outer for puncture resistance, aluminium as the moisture barrier, inner layers for the seal.' },
          { n: '04', title: 'Air drawn out and heat sealed', body: 'Accumulated air is suctioned from the cover and the seam is heat sealed rather than taped.' },
          { n: '05', title: 'HDPE covering', body: 'High-density polythene over the sealed barrier, protecting it from anything the crate or the box might do to it.' },
          { n: '06', title: 'MS crate fitted around the machine', body: 'A fabricated mild steel frame attached on all sides, taking the handling and stacking loads directly.' },
          { n: '07', title: 'Timber box built around the crate', body: 'A wooden case constructed around the steel — the sacrificial, repairable, IPPC-marked outer layer.' },
          { n: '08', title: 'Shrink cover applied and heat-shrunk', body: 'A shrink cover over the finished box, shrunk down with hot air to keep the timber dry and the markings legible.' },
        ],
      }}
      faqs={[
        {
          q: 'How is a steam turbine packed for export?',
          a: 'In nested enclosures. Critical parts are foamed and stretch wrapped, then enclosed in VCI sheet with silica gel, then a four-layer aluminium barrier foil cover that is vacuum drawn and heat sealed, then HDPE. A mild steel crate is fitted around the machine, a timber box is built around the steel, and a shrink cover is heat-shrunk over the finished box.',
        },
        {
          q: 'Why use a mild steel crate rather than just a wooden case?',
          a: 'Because timber deflects and steel does not. The MS crate takes the slinging, stacking and handling loads without any of that reaching the machine, which matters when internal clearances are measured in fractions of a millimetre. The timber box outside it is then free to be the sacrificial, repairable layer that ports know how to handle.',
        },
        {
          q: 'What is four-layer aluminium barrier foil?',
          a: 'A laminate rather than a foil: a polyester outer layer for puncture and abrasion resistance, an aluminium layer that provides the actual moisture and gas barrier, and inner layers that carry the heat seal. The plastics exist to protect the aluminium, because a barrier with a pinhole in it has stopped being a barrier.',
        },
        {
          q: 'Why both VCI and desiccant and a vacuum barrier?',
          a: 'Because each covers the others\u2019 failure mode. Desiccant saturates eventually. A sealed vacuum barrier is excellent until the seal is breached, and then it is nothing. VCI tolerates a leaky enclosure but disperses through a large one. Layered, a single failure does not reach the machine — which is the right trade on cargo that cannot be reworked.',
        },
        {
          q: 'Does the steel crate replace the ISPM-15 requirement?',
          a: 'No. The requirement attaches to the solid wood packaging, so if there is a timber box, timber dunnage or timber bracing in the consignment and it leaves India, that timber needs heat treatment and the IPPC mark regardless of how much steel is around it.',
        },
        {
          q: 'Can you pack turbines and large rotating machinery at our works?',
          a: 'Yes, and for anything of this size and value it is normally the right answer. The machine is positioned once, the crate is fabricated and fitted in place, and it is not handled again until it is loaded. Our crews work at plants across Gujarat and Maharashtra.',
        },
      ]}
      cta={{
        heading: 'Send the machine, the route and the storage at the far end',
        body: 'Weight, dimensions, lifting points, how long it will be in transit and whether it goes into storage before commissioning. The storage leg usually decides how heavy the barrier needs to be.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Steam turbine packing',
          serviceType: 'Export packing for steam turbines and high-value rotating machinery',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

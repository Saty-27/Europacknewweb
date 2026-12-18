import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /drum-and-barrel-palletization — from 19.COMPLETE PALLETIZATION FINAL.pptx
 * (44 photographs). Drums placed on pallets, polythene covered, strapped and
 * stretch wrapped, framed in timber, and capped with plywood so the units
 * can be stacked.
 *
 * Kept narrow on purpose. /services/palletization and
 * /palletization-services already sell palletisation generally; this page is
 * about the one load type with its own failure modes, so the three do not
 * compete.
 *
 * The hero shows our own crew in Europack uniform. A customer's product
 * branding is visible on the drums.
 */

const PATH = '/drum-and-barrel-palletization';
const HERO = '/images/case-studies/drum-palletization-polythene-cover.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Drum & Barrel Palletization for Export | Europack',
  description:
    'Unitising drums and barrels: polythene covers, strapping and stretch wrap, timber framing and plywood caps for stacking, and loading palletised barrels into containers.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Drum & Barrel Palletization"
      h1="Drum & Barrel Palletization"
      lead={[
        <p key="1">
          A drum is a cylinder with a high centre of gravity that is perfectly happy to roll, tip or
          walk. Put four of them on a pallet and you have a unit load that behaves well — or one that
          destroys itself and its neighbours over a few thousand kilometres. The difference is in how
          it is framed.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Europack crew in uniform drawing polythene covers over drums standing on timber pallets in a warehouse',
        caption:
          'Polythene covers going over palletised drums before strapping and stretch wrap. Empty timber pallets stacked behind.',
      }}
      sections={[
        {
          heading: 'Covering comes before securing',
          body: [
            <p key="a">
              The polythene cover goes on first, over the drums and down the sides. It keeps water,
              dust and warehouse grit off the drum heads — which matters because the head is where the
              bungs are, and a corroded or contaminated closure is a contamination question about the
              contents.
            </p>,
            <p key="b">
              It also gives the stretch wrap something continuous to pull against. Wrapping bare drums
              means the film bridges the gaps between them and grips only where it touches; wrapping
              over a cover produces a single unit with film in contact all the way round.
            </p>,
          ],
        },
        {
          heading: 'Strapping and stretch wrap do different jobs',
          body: [
            <p key="a">
              Strapping holds the drums down onto the pallet and resists the vertical loads — the lift,
              the set-down and the stack. Stretch film holds them in against each other and resists the
              horizontal ones, which is what stops a drum walking outward over a long road leg.
            </p>,
            <p key="b">
              Using only one is the common shortcut. Film alone lets the block lift off the pallet under
              a hard set-down; strapping alone lets the individual drums shuffle within the straps until
              the tension is gone. They are cheap together and expensive apart.
            </p>,
          ],
        },
        {
          heading: 'The timber frame, and the plywood cap',
          body: [
            <p key="a">
              A wooden frame around the palletised drums turns a soft unit into a rigid one. It takes
              the knocks a forklift will deliver to the outside of the load, it stops the drums bulging
              out between straps, and it gives the unit a square footprint that will actually stow
              against its neighbour in a container.
            </p>,
            <p key="b">
              Plywood on top is what makes stacking possible. Drum heads are domed and ribbed, so a
              pallet set directly onto them loads a few points on the rims. A plywood cap spreads the
              pallet above across the whole top surface, which is the difference between stacking two
              high safely and denting every drum in the lower tier.
            </p>,
            <p key="c">
              For export the frame and pallet are solid wood, so they carry the{' '}
              <Link href="/ispm-15-pallets" className="font-semibold text-[#FF6600] hover:underline">
                ISPM-15 heat treatment and IPPC mark
              </Link>{' '}
              like any other timber in the consignment.
            </p>,
          ],
        },
        {
          heading: 'Temperature, barrier and classified contents',
          body: [
            <p key="a">
              Where the contents are temperature sensitive the finished unit takes a{' '}
              <Link href="/thermal-and-esd-covers" className="font-semibold text-[#FF6600] hover:underline">
                thermal cover
              </Link>
              ; where they need a moisture barrier it is palletised inside aluminium barrier foil. Both
              go over the unitised load rather than around individual drums, which is cheaper and
              performs better because there is one enclosure instead of four.
            </p>,
            <p key="b">
              If the drums are classified as dangerous goods, the packaging rules come first and the
              unitising follows them — see{' '}
              <Link href="/hazardous-cargo-packing" className="font-semibold text-[#FF6600] hover:underline">
                hazardous cargo packing
              </Link>
              . A compliant drum badly unitised is still a problem, and a well unitised non-compliant
              drum is a refused consignment.
            </p>,
          ],
        },
      ]}
      faqs={[
        {
          q: 'How are drums palletised for export?',
          a: 'Stood on a pallet, covered with polythene, then both strapped down and stretch wrapped — strapping for the vertical loads, film for the horizontal ones. A timber frame goes round the unit to take knocks and keep the footprint square, and plywood caps the top so pallets can be stacked without loading the drum rims.',
        },
        {
          q: 'How many drums fit on a pallet?',
          a: 'Four 210 litre drums on a standard pallet is the usual arrangement, but the right answer depends on the pallet footprint, the drum diameter and what the container stow needs. It is worth working backwards from the container rather than forwards from the pallet — a unit that is efficient on its own and wastes 150 mm per row in the box costs more than it saves.',
        },
        {
          q: 'Why put plywood on top of the drums?',
          a: 'Because drum heads are domed and ribbed, so anything stacked on them lands on a few points around the rims. A plywood cap spreads the load from the pallet above across the whole top surface. Without it, stacking two high dents the lower tier and can distort the closures.',
        },
        {
          q: 'Can palletised drums be stacked in a container?',
          a: 'Yes, where the unit is framed and capped for it and the contents allow. The limits are the crush strength of the lower tier and whatever the dangerous goods rules say if the contents are classified. We would rather calculate that than assume it, because a collapsed lower tier in a sealed container is discovered at the far end.',
        },
        {
          q: 'Do you palletise 20 litre and smaller drums differently?',
          a: 'Yes. Smaller drums are unitised in layers with separators between tiers, and the restraint comes mostly from the film and a collar rather than from a heavy frame. The failure mode is different too: small drums shuffle and tilt rather than walk outward, so the emphasis is on keeping the layers flat.',
        },
        {
          q: 'Can you palletise at our warehouse?',
          a: 'Yes, and for drum work it is usually simpler — the stock is already there, and palletising in place avoids handling each drum an extra time. Our crews bring pallets, covers, film, strapping and the framing timber.',
        },
      ]}
      cta={{
        heading: 'Tell us the drum size and the stow',
        body: 'Drum capacity and diameter, how many per consignment, whether the contents are classified or temperature sensitive, and the container type. We will come back with a unit load that stows properly.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Drum and barrel palletization',
          serviceType: 'Unitising drums and barrels for export',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

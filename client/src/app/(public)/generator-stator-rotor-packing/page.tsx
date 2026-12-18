import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /generator-stator-rotor-packing — from 61.PPT FOR PACKING AT GE SANAND.pptx
 * (57 photographs). Generator stators and rotors plus supercritical steam
 * turbine parts: stator coolers, blade carrier halves, bearing pedestals.
 *
 * The deck is unusually specific and those specifics are what the page is
 * built on — the job placed to a saddle drawing, rubber between contact
 * surfaces, runners drilled and through-bolted to the base, lashing belts
 * run to I-bolts, VCI paper with EPP foam and four-layer aluminium foil,
 * metallic sling brackets let into the case, and a stitched tarpaulin
 * outer cover.
 *
 * No customer is named.
 */

const PATH = '/generator-stator-rotor-packing';
const HERO = '/images/case-studies/generator-stator-packing-base.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Generator Stator & Rotor Packing for Export | Europack',
  description:
    'Packing generator stators, rotors and turbine parts: saddle-drawing bases, through-bolted runners, lashing to I-bolts, VCI with EPP foam and aluminium foil, sling brackets and tarpaulin covers.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Generator Stator & Rotor Packing"
      h1="Generator Stator & Rotor Packing"
      lead={[
        <p key="1">
          Generator components are heavy, precisely balanced, and supported in service in ways that
          have nothing to do with how they sit on a workshop floor. Packing them starts with a
          drawing, not with a tape measure — because where you take the weight decides whether the
          machine is still true when it arrives.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Heavy generator component seated on a timber base with runners, prepared for boxing',
        caption:
          'The base with its runners, built to the saddle drawing before the component is placed on it.',
      }}
      sections={[
        {
          heading: 'The base is built to a drawing, and so are the contact points',
          body: [
            <p key="a">
              On this class of work the base is not a flat deck sized to the item. It is built to a{' '}
              <strong className="text-slate-900">saddle drawing</strong> supplied with the machine,
              which specifies where the component may be supported and, by implication, where it may
              not. A stator rested on an unsupported span will take a set; a rotor supported anywhere
              other than its journals is a balancing problem waiting at the far end.
            </p>,
            <p key="b">
              Rubber goes between the contact surfaces. Steel sitting directly on timber marks, and
              over weeks of vibration it polishes and then frets. The rubber is a wear layer and a
              damper, and it is specified at the contact points rather than laid across the base.
            </p>,
            <p key="c">
              The runners are then drilled and through-bolted to the base, so the whole assembly is one
              structure rather than a stack of parts relying on friction.
            </p>,
          ],
        },
        {
          heading: 'Fastened, not cushioned',
          body: [
            <p key="a">
              As with any dense machine, the component is restrained rather than floated. Lashing belts
              are run from the job to the base — in this job through I-bolts and to the base runners —
              and tensioned so there is no relative motion at all during transport.
            </p>,
            <p key="b">
              "Relative motion" is the phrase the deck uses and it is the right one. The enemy is not a
              single large shock; it is weeks of small movements between two parts that were supposed
              to be one. That is what loosens fasteners, frets contact faces and turns a balanced rotor
              into an unbalanced one.
            </p>,
          ],
        },
        {
          heading: 'Corrosion protection in three layers',
          body: [
            <p key="a">
              The sequence is consistent across every component in the deck: VCI anti-corrosion paper
              against the metal, EPP foam over it, and four-layer aluminium foil outside that. The VCI
              inhibits, the foam protects the surfaces and the barrier foil denies moisture access to
              the metal.
            </p>,
            <p key="b">
              Where a surface has been preserved with a protective coating before packing, the
              packaging works with it rather than instead of it. Stator coolers, blade carrier halves
              and bearing pedestals each get the same three layers on a base already prepared with VCI
              paper and foil, which keeps the method consistent across a consignment of mixed parts —
              a real advantage when a dozen different items ship together. The principles are set out
              on our{' '}
              <Link href="/vci-packing" className="font-semibold text-[#FF6600] hover:underline">
                VCI
              </Link>{' '}
              and{' '}
              <Link href="/vacuum-packing" className="font-semibold text-[#FF6600] hover:underline">
                barrier foil
              </Link>{' '}
              pages.
            </p>,
          ],
        },
        {
          heading: 'Lifting designed into the case',
          body: [
            <p key="a">
              Metallic sling brackets are built into the box rather than left to whoever lifts it. On a
              case of this weight, slinging it in the wrong place is the single most likely way to
              damage both the case and the contents, and a bracket is a cheap way to remove the
              decision from the crane driver.
            </p>,
            <p key="b">
              Wooden supports go between the sides of the box to stop the panels drawing in when the
              case is slung, and the whole box is covered with a stitched tarpaulin — weatherproof,
              and sewn on with cord strap so it stays where it was put.
            </p>,
          ],
        },
      ]}
      faqs={[
        {
          q: 'How are generator stators and rotors packed for export?',
          a: 'On a base built to the manufacturer\u2019s saddle drawing, with rubber at the contact surfaces, runners drilled and through-bolted, and the component lashed to the base through I-bolts so there is no relative motion in transit. Corrosion protection is VCI paper, EPP foam and four-layer aluminium foil, and the case carries metallic sling brackets and a stitched tarpaulin cover.',
        },
        {
          q: 'Why does the base need a saddle drawing?',
          a: 'Because these components may only be supported at defined points. A stator resting on an unsupported span can take a permanent set, and a rotor supported anywhere but its journals arrives needing rebalancing. The drawing tells us where the weight may go, and the base is built to it rather than to the outline of the item.',
        },
        {
          q: 'Why rubber between the contact surfaces?',
          a: 'Steel bearing directly on timber marks under load, and weeks of vibration turn that into fretting. A rubber layer at the contact points acts as both a wear face and a damper. It is specified at the saddle positions rather than spread across the base, because the point is to protect the bearing surfaces, not to cushion the machine.',
        },
        {
          q: 'What does "relative motion" mean here and why does it matter so much?',
          a: 'It means any movement between the component and the base it is fastened to. The damage on long transits rarely comes from one big shock — it comes from thousands of small movements that loosen fasteners, fret mating faces and disturb balance. Removing that motion entirely is the main purpose of the lashing and the through-bolting.',
        },
        {
          q: 'What are the sling brackets for?',
          a: 'They fix where the case may be lifted. On a box of this mass, slinging in the wrong position is the likeliest way to damage both the case and its contents, and a built-in metallic bracket takes that decision away from whoever is operating the crane at the far end.',
        },
        {
          q: 'Why a tarpaulin over the box rather than shrink film?',
          a: 'Both are used in this library and they suit different jobs. A stitched tarpaulin is tough, breathable and repairable on site, which suits a case that will be handled repeatedly and may be stored outdoors before commissioning. A shrink cover conforms more tightly and is better where the priority is keeping the timber dry on a single journey.',
        },
      ]}
      cta={{
        heading: 'Send the saddle drawing with the enquiry',
        body: 'Component weight, dimensions, the permitted support points and lifting positions, and whether it goes into storage before commissioning. The drawing is what we build the base from.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Generator stator and rotor packing',
          serviceType: 'Export packing for generator components and turbine parts',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

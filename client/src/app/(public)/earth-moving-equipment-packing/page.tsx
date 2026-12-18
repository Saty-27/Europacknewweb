import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /earth-moving-equipment-packing — from
 * 69.Presentation for packing of heavy earth moving equipments.pptx
 * (42 photographs). The deck is a securing job rather than a boxing job:
 * tracked machines on timber-decked flats, wire rope lashings with clips,
 * dunnage under the tracks.
 *
 * The photograph shows a machine model plate. That is the equipment
 * manufacturer, not the customer, and it is incidental to the shot — but
 * no customer is named anywhere on this page.
 */

const PATH = '/earth-moving-equipment-packing';
const HERO = '/images/case-studies/earth-moving-equipment-wire-rope-lashing.png';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Earth Moving Equipment Packing & Lashing for Export | Europack',
  description:
    'Shipping excavators and heavy plant: wire rope lashing to the centre of gravity, timber dunnage under tracks, projection protection and weatherproofing for breakbulk and flat rack.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Earth Moving Equipment"
      h1="Earth Moving Equipment Packing"
      lead={[
        <p key="1">
          An excavator does not go in a box. It is too big, too heavy and too robust for that to make
          sense, and the job changes character completely: this is a securing and protection problem,
          not a packaging one. What you are buying is the lashing plan.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Tracked excavator secured to a timber-decked flat with crossed steel wire rope lashings and wire rope clips, dunnage under the track frame',
        caption:
          'Wire rope lashings crossed over the track frame and clipped off, with timber dunnage spreading the load across the deck.',
      }}
      sections={[
        {
          heading: 'The machine is strong; the attachments are not',
          body: [
            <p key="a">
              A tracked machine will survive the voyage. What does not survive is everything bolted to
              the outside of it — mirrors, lights, grab rails, hydraulic lines at the boom foot,
              cylinder rods left extended, and the cab glass. Almost every claim on this cargo is for
              an item that could have been removed, retracted or boxed separately in twenty minutes.
            </p>,
            <p key="b">
              So the first pass is a strip-down list agreed with you: what comes off and ships as a
              separate crated item, what stays and gets protected in place, and what has to be
              retracted or locked before the machine is secured. Exposed cylinder rods are the one
              people forget, and a pitted rod is a machine that needs attention before it earns
              anything.
            </p>,
          ],
        },
        {
          heading: 'Lashing is about the centre of gravity, not the corners',
          body: [
            <p key="a">
              Securing a machine looks like common sense and is not. The forces at sea are not
              downward: a vessel rolling puts lateral acceleration through the load, and a lashing that
              only resists forward movement does nothing about the direction that actually matters.
            </p>,
            <p key="b">
              Lashings are run from designated points on the machine to the deck so that they resist
              movement in every direction, crossed where that gives a better angle, and tensioned so
              the machine is pulled onto its dunnage rather than merely tethered to it. Wire rope with
              properly spaced clips does the heavy work; webbing has its place on lighter plant and on
              attachments.
            </p>,
            <p key="c">
              The securing itself follows the same principles as{' '}
              <Link href="/services/container-lashing-stuffing" className="font-semibold text-[#FF6600] hover:underline">
                container lashing and chocking
              </Link>
              , scaled up and done in the open rather than inside a box.
            </p>,
          ],
        },
        {
          heading: 'Dunnage, because the deck is not the problem the machine is',
          body: [
            <p key="a">
              Timber goes under the tracks for two reasons. It spreads a concentrated load across more
              of the deck, which matters on a flat rack with a stated point-load limit. And it stops
              the steel track shoes sitting directly on a steel or timber deck, where vibration will
              work them into it over a few weeks.
            </p>,
            <p key="b">
              It also lifts the track frame clear of any water running across the deck, which is a
              small detail that decides whether the undercarriage arrives with surface rust along one
              side.
            </p>,
          ],
        },
        {
          heading: 'Weather, and what to wrap',
          body: [
            <p key="a">
              Breakbulk and flat rack cargo is on deck, which means salt spray for the whole voyage. A
              machine that is painted and sealed takes that reasonably well; the things that do not are
              the electrical connectors, the cab interior through any gap, exposed machined surfaces and
              anything hydraulic.
            </p>,
            <p key="b">
              Those get shrink wrap or barrier film in place, with{' '}
              <Link href="/vci-packing" className="font-semibold text-[#FF6600] hover:underline">
                VCI
              </Link>{' '}
              where there is an enclosed volume worth charging. Wrapping an entire excavator is
              occasionally justified and usually is not — it traps moisture against the machine unless
              it is done properly, and done properly it costs more than protecting the parts that
              matter.
            </p>,
          ],
        },
      ]}
      faqs={[
        {
          q: 'How is heavy earth moving equipment shipped?',
          a: 'As breakbulk or on a flat rack rather than in a container, secured to the deck with wire rope lashings run against the centre of gravity, on timber dunnage that spreads the track load and keeps the undercarriage off the deck. Vulnerable attachments are removed and crated separately, and exposed rods, connectors and machined surfaces are protected in place.',
        },
        {
          q: 'What should be removed before shipping an excavator?',
          a: 'Typically mirrors, beacons and lights, loose grab rails, and anything that projects beyond the machine envelope. Buckets and attachments usually ship separately. Cylinder rods should be fully retracted where the machine allows it, and where they cannot be, they are wrapped — a pitted rod is the most common avoidable damage on this cargo.',
        },
        {
          q: 'Why does the lashing cross over the machine?',
          a: 'Because the loads at sea are lateral as much as longitudinal. A vessel rolling accelerates the machine sideways, and lashings arranged only fore and aft do not resist that. Crossing them gives angles that work in more than one direction and lets the tension pull the machine down onto its dunnage.',
        },
        {
          q: 'Does the timber dunnage need ISPM-15 treatment?',
          a: 'Yes. Dunnage, bracing and blocking are solid wood packaging material under the standard just as a case is, so they need heat treatment and the IPPC mark when the shipment crosses a border. Untreated dunnage is a common reason for a consignment being held, and it is usually the one part nobody checked.',
        },
        {
          q: 'Should the whole machine be wrapped?',
          a: 'Usually not. A full wrap traps moisture against the machine unless it is vented and sealed correctly, and done correctly it costs more than protecting the parts that actually suffer. We would rather wrap the connectors, the exposed rods and the cab openings properly than cover everything badly.',
        },
        {
          q: 'Can you do this at the port or only at your plant?',
          a: 'At the port, at your yard, or at the machine. This work goes where the equipment is, because moving heavy plant to be secured and then moving it again makes no sense. We bring timber, wire rope, clips and the crew.',
        },
      ]}
      cta={{
        heading: 'Send the machine model and the shipping mode',
        body: 'Model and operating weight, overall dimensions with and without attachments, whether it is going breakbulk or on a flat rack, and the load port. We will come back with a securing plan and a price.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Earth moving equipment packing and lashing',
          serviceType: 'Export securing and protection for heavy plant and earth moving equipment',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

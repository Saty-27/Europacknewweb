import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /returnable-packaging — from 66.Presentation for Heavy Duty Pallets.pptx
 * (70 photographs). Collapsible, stackable, reusable plastic pallets and
 * bins: pallet with sleeve and lid, all sides collapsing flat, four-way
 * access, interlocking on stacking, printable sleeves.
 *
 * Positioned away from /plastic-pallets, which sells the pallet as a
 * product. This page is about the commercial decision — whether a closed
 * loop justifies reusable packaging at all — which is a different question
 * and a different search.
 */

const PATH = '/returnable-packaging';
const HERO = '/images/case-studies/returnable-collapsible-plastic-pallet-box.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Returnable Packaging — Collapsible Pallet Boxes & Bins | Europack',
  description:
    'Collapsible, stackable, reusable plastic pallet boxes and bins for closed-loop supply. When returnable packaging pays back, how the arithmetic works, and where one-way timber still wins.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Returnable Packaging"
      h1="Returnable Packaging"
      lead={[
        <p key="1">
          Reusable packaging is sold on sustainability and bought on arithmetic. It is cheaper per
          trip and dearer per unit, so it pays back across a number of cycles and loses money below
          it. The entire decision is whether your empties actually come back — and most of the
          disappointment in this field comes from assuming they will.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Collapsible plastic pallet box with a folding sleeve and lid, shown assembled beside a collapsed unit',
        caption:
          'A pallet, sleeve and lid system. The sleeve folds and the lid locks down onto the collapsed stack, so the empty takes a fraction of the return space.',
      }}
      sections={[
        {
          heading: 'The arithmetic, honestly',
          body: [
            <p key="a">
              Four numbers decide it: the unit cost of the returnable against the one-way alternative,
              the number of trips before it is worn out, the cost of getting the empty back, and how
              many units have to be in circulation at once to cover the pipeline.
            </p>,
            <p key="b">
              That last one is where most calculations go wrong. If a round trip takes six weeks and
              you ship weekly, you need six sets in circulation, not one. The capital tied up in the
              fleet is usually several times the unit price people budgeted for, and it is the reason
              a scheme that looked good on a spreadsheet stalls in its first quarter.
            </p>,
            <p key="c">
              Against that, the return leg is cheaper than it sounds precisely because these units
              collapse. A pallet with a folding sleeve and a lid that locks onto the collapsed stack
              takes a fraction of the space of the assembled box, so a return load carries several
              times as many empties as it would otherwise.
            </p>,
          ],
        },
        {
          heading: 'What collapsibility actually buys',
          body: [
            <p key="a">
              Three things, and only one of them is the return leg. Empty storage at both ends — a
              yard holding a thousand assembled boxes versus a thousand collapsed ones is a different
              yard. Handling, because a collapsed unit is moved by one person where an assembled one
              is a forklift job. And stock flexibility, since a flat unit can be stored where an
              assembled one cannot.
            </p>,
            <p key="b">
              The systems in this deck collapse completely: all four sides fold into the pallet
              footprint, the sleeve flattens, and the lid locks on top of the folded assembly. Four-way
              access at the base means the forklift approach is not a constraint on how they are
              stored.
            </p>,
          ],
        },
        {
          heading: 'Stacking, interlocking and racking',
          body: [
            <p key="a">
              Loaded units interlock when stacked, so the stack behaves as one column rather than as
              boxes resting on boxes. That matters more for returnables than for one-way packaging,
              because the units are in service for years and a stack that shifts wears the locating
              features until it stops locating anything.
            </p>,
            <p key="b">
              The units are rackable, which is the feature that often justifies the whole scheme
              independently of transport — a returnable bin that goes straight into a beam rack at
              the far end removes a decant operation, and decanting is where damage and labour
              actually live.
            </p>,
            <p key="c">
              Where loads are heavy or the environment is hard, the same argument runs for{' '}
              <Link href="/plastic-pallets" className="font-semibold text-[#FF6600] hover:underline">
                plastic pallets
              </Link>{' '}
              and{' '}
              <Link href="/metal-pallets" className="font-semibold text-[#FF6600] hover:underline">
                metal pallets
              </Link>{' '}
              on their own, without the box.
            </p>,
          ],
        },
        {
          heading: 'When one-way still wins',
          body: [
            <p key="a">
              A single export shipment to a consignee you will not deal with again should not be in a
              returnable. Neither should anything going to a destination where the return freight
              costs more than the packaging, which covers a good deal of export work.
            </p>,
            <p key="b">
              There is also the ISPM-15 argument, which cuts the other way: plastic is outside the
              standard entirely, so a returnable plastic system removes heat treatment, stamping and
              the risk of a timber query at the border. On a repeat lane to a known consignee that can
              be worth more than the freight arithmetic suggests. For everything else,{' '}
              <Link href="/wooden-pallets" className="font-semibold text-[#FF6600] hover:underline">
                one-way timber
              </Link>{' '}
              remains the cheaper honest answer, and we will say so.
            </p>,
          ],
        },
      ]}
      faqs={[
        {
          q: 'What is returnable packaging?',
          a: 'Packaging designed to make many trips rather than one — typically collapsible plastic pallet boxes, bins, sleeves and pallets that come back empty and are reused. It costs more per unit and less per trip than one-way packaging, so it pays back across a number of cycles and loses money below that number.',
        },
        {
          q: 'How many trips does returnable packaging need to pay back?',
          a: 'It depends on the price gap against the one-way alternative and the cost of the return leg, so there is no universal figure and anyone offering one is selling. The calculation that matters is unit cost, expected trips, return freight, and how many units must be in circulation to cover your pipeline — that last one is the figure most schemes underestimate.',
        },
        {
          q: 'Why do collapsible units matter so much?',
          a: 'Because the return leg and the empty storage are what make or break the economics. A unit that folds into its own pallet footprint lets a return load carry several times as many empties, and lets both yards store a fleet in a fraction of the space. Without collapsibility you are paying to ship and store air.',
        },
        {
          q: 'Do returnable plastic systems need ISPM-15 treatment?',
          a: 'No. ISPM-15 covers solid wood packaging, so plastic pallets, bins and sleeves fall outside it entirely — no heat treatment, no IPPC mark, no risk of a timber query at the border. On a repeat export lane that can be a real part of the case for switching.',
        },
        {
          q: 'What happens when a unit is damaged?',
          a: 'Plan for it in the fleet size rather than treating it as an exception. Attrition is normal in any returnable scheme — units are damaged, mislaid, or retained at the far end — and a scheme sized with no allowance runs short within months. We would rather build that into the numbers at the start than have you discover it.',
        },
        {
          q: 'Can returnable and one-way be mixed?',
          a: 'Often that is the right answer. Returnables on the repeat lanes to known consignees, one-way timber or corrugated on everything else. Trying to put a whole operation on one system usually means over-paying on the one-way routes or under-serving the repeat ones.',
        },
      ]}
      cta={{
        heading: 'Send us the lane, not the box size',
        body: 'Where it goes, how often, whether the empties genuinely come back, and what the round trip takes in weeks. That is what decides whether returnable packaging saves you money or ties up capital.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Returnable packaging systems',
          serviceType: 'Collapsible and reusable pallet boxes, bins and sleeves for closed-loop supply',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /thermal-and-esd-covers — from 109.Thermal & ESD Covers.pptx
 * (20 slides, 65 photographs). Unusually for this library the deck carries
 * real explanatory text: thermal cover construction (bubble film laminated
 * between metallised aluminium layers, and a glass-wool/EPE/foil build),
 * the three heat transfer paths they interrupt, and the ESD section with
 * bag types and materials.
 *
 * The deck names two products by brand. Those are supplier product names,
 * not necessarily Europack's own, so the page describes the constructions
 * rather than repeating the brands.
 */

const PATH = '/thermal-and-esd-covers';
const HERO = '/images/case-studies/thermal-esd-covers.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Thermal Pallet Covers & ESD Packaging | Europack',
  description:
    'Thermal pallet covers for temperature-sensitive cargo and ESD packaging for electronics: how reflective laminate covers interrupt radiation, convection and conduction, and how static shielding bags work.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Thermal & ESD Covers"
      h1="Thermal Pallet Covers & ESD Packaging"
      lead={[
        <p key="1">
          Two different invisible problems, often on the same shipment. Temperature ruins cargo that
          looked fine when it was loaded, and static ruins electronics that nobody dropped. Neither
          shows up on inspection at dispatch, and both are cheap to prevent relative to what they cost.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Reflective metallised thermal cover fitted over palletised cargo',
        caption: 'A reflective thermal cover over a palletised load — the simplest form of the system.',
      }}
      sections={[
        {
          heading: 'What a thermal cover actually does',
          body: [
            <p key="a">
              Heat reaches cargo three ways, and a thermal cover is built to interrupt all three.{' '}
              <strong className="text-slate-900">Radiation</strong> is the big one in a container or on
              an apron — direct solar gain through the roof — and a metallised aluminium outer layer
              reflects it. <strong className="text-slate-900">Conduction</strong> is heat arriving
              through contact, and the bubble or foam core breaks the path.{' '}
              <strong className="text-slate-900">Convection</strong> is hot air circulating around the
              load, and a cover that drapes to the pallet base stops it.
            </p>,
            <p key="b">
              The constructions differ mainly in how much insulation sits between the reflective
              layers. A single bubble layer laminated between metallised films is light, cheap and
              enough to take the spikes off a normal transit. A heavier build — glass wool sandwiched
              between EPE foam and high-resistance foil, five layers and twenty millimetres or more —
              holds a temperature far longer and costs accordingly.
            </p>,
            <p key="c">
              What a cover does not do is refrigerate. It slows the rate at which the load reaches
              ambient. For a cold chain that means it buys hours at the points where active cooling is
              absent — the apron, the transfer, the warehouse without conditioning — which is precisely
              where cold chains actually break.
            </p>,
          ],
        },
        {
          heading: 'Choosing a thermal cover',
          body: [
            <p key="a">
              Three questions settle it. How long is the load outside controlled temperature, in hours
              rather than in days? What is the ambient it will see at the worst point, not the average?
              And how much does the product tolerate before it is a loss?
            </p>,
            <p key="b">
              Pharmaceutical and specialty chemical consignments usually justify the heavier build.
              General industrial cargo that simply should not cook on an apron is well served by the
              single-layer cover, and the money is better spent making sure it is fitted properly —
              a cover that does not reach the pallet base leaves the convection path wide open and
              undoes most of the benefit.
            </p>,
          ],
        },
        {
          heading: 'ESD: the damage you cannot see',
          body: [
            <p key="a">
              Electrostatic discharge is the release of static when two differently charged objects come
              into contact or close proximity. On an electronic assembly it does not usually produce a
              dead unit — it produces a weakened one that fails later, in service, at the customer. That
              is why it is underestimated: the failure is separated from its cause by months.
            </p>,
            <p key="b">
              ESD packaging either prevents charge building up or conducts it safely away.{' '}
              <strong className="text-slate-900">Static shielding bags</strong> — the silvery metallised
              ones — form a conductive layer around the contents that carries a discharge around rather
              than through them. <strong className="text-slate-900">Pink antistatic bags</strong> do a
              different job: they stop a charge building on the bag itself, which protects against
              triboelectric charging in handling but does not shield against an external discharge.
            </p>,
            <p key="c">
              Using pink where silver was needed is the common and expensive mistake. Pink is for things
              that are not themselves static-sensitive but are handled near things that are; silver is
              for the sensitive item itself.
            </p>,
          ],
        },
        {
          heading: 'Formats, and combining the two',
          body: [
            <p key="a">
              ESD material comes as reclosable and zip-lock bags, flat poly bags, tubing cut to length,
              static shielding bags and cushioned shielding bags where the item needs mechanical
              protection as well. Larger assemblies get draped workstation-style covers, which also keep
              dust and contaminants off.
            </p>,
            <p key="b">
              A control panel or electronics-heavy assembly often needs both systems and a third: ESD at
              the component level, a thermal cover over the palletised unit, and{' '}
              <Link href="/vci-packing" className="font-semibold text-[#FF6600] hover:underline">
                VCI
              </Link>{' '}
              inside the enclosure for the metalwork. They are independent problems and solving one does
              nothing for the others.
            </p>,
          ],
        },
      ]}
      faqs={[
        {
          q: 'What is a thermal pallet cover?',
          a: 'An insulated cover placed over palletised cargo to slow heat transfer into or out of the load. The usual construction is a reflective metallised aluminium outer layer with a bubble or foam core, which between them interrupt radiation, conduction and convection. Heavier builds put glass wool and EPE foam between the foil layers for considerably longer hold times.',
        },
        {
          q: 'Does a thermal cover keep cargo cold?',
          a: 'No — it slows the rate at which the load warms up. There is no active cooling in a passive cover. What it buys you is time at the points where refrigeration is absent, such as standing on an apron, during a transfer, or in an unconditioned warehouse, and those gaps are where most cold chain failures actually happen.',
        },
        {
          q: 'How long will a thermal cover hold temperature?',
          a: 'It depends on the construction, the ambient, the mass of the load and how well the cover is fitted, so a single figure would be misleading. The strongest influence is often fitting: a cover that does not reach the pallet base leaves convection unobstructed and gives up much of its benefit regardless of how many layers it has.',
        },
        {
          q: 'What is the difference between pink antistatic and silver shielding bags?',
          a: 'Pink antistatic bags stop a charge building on the bag itself during handling but offer no shielding from an external discharge. Silver metallised shielding bags form a conductive layer that carries a discharge around the contents. If the item inside is static-sensitive, it needs the silver one; pink is for packaging used near sensitive items, not for the items themselves.',
        },
        {
          q: 'Why does ESD damage matter if the unit still works?',
          a: 'Because electrostatic discharge frequently does not kill a component outright, it weakens it. The assembly passes test, ships, and fails weeks or months later in the customer\u2019s hands. That latency is what makes ESD worth preventing at the packing stage rather than catching at inspection.',
        },
        {
          q: 'Can thermal and ESD protection be combined with normal export packing?',
          a: 'Yes, and on electronics-heavy consignments they usually should be. ESD protection at the item or assembly level, a thermal cover over the palletised unit, VCI inside any enclosure for the metalwork, and a conventional case or pallet carrying the mechanical job. Four independent problems, four answers.',
        },
      ]}
      cta={{
        heading: 'Tell us the sensitivity and the gap',
        body: 'For thermal: the temperature range the product tolerates and the longest period it will be outside controlled conditions. For ESD: what the assembly is and how it is handled. We will specify from that.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Thermal covers and ESD packaging',
          serviceType: 'Temperature-protective covers and electrostatic discharge packaging',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

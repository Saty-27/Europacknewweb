import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /screen-and-panel-packing — from 108.johnson screen presentation.pptx
 * (44 photographs).
 *
 * The most procedurally specific deck in the library. It records the
 * sequence with working parameters: vacuum cleaning to remove rust-causing
 * particles, an oil film applied by spray machine, VCI film under the
 * material, VCI cover heat sealed at 8-10 seconds, vacuum drawn, silica gel
 * placed on the sealed unit, four-layer aluminium laminate, EPE foam for
 * shock and vibration, foam-covered wooden blocks between stacked panels,
 * stretch film binding the stack, pneumatic nailing of the case, top
 * supports against internal movement, and a tarpaulin table giving duty
 * grades by thickness.
 *
 * The oil is named in the deck by brand. That is a consumable the customer
 * specified, not our product, so the page describes it generically.
 */

const PATH = '/screen-and-panel-packing';
const HERO = '/images/case-studies/screen-panel-packing-vci-vacuum.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Screen & Panel Packing — VCI, Vacuum and Stacked Cases | Europack',
  description:
    'Packing filtration screens and flat panels for export: vacuum cleaning, oil film, VCI heat sealing, vacuum drawn barrier foil, desiccant, foam-blocked stacking and tarpaulin covers.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Screen & Panel Packing"
      h1="Screen & Panel Packing"
      lead={[
        <p key="1">
          Flat panels and filtration screens are the quiet problem in export packing. Individually
          they are light and easy. In a stack they are heavy, they press face to face with nowhere
          for moisture to escape, and the damage you get is not a dent in one — it is a mark on
          every panel in the batch.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Flat screen panels being prepared for packing with VCI film and barrier laminate on a work surface',
        caption: 'Panels prepared on VCI film before the barrier cover is sealed and the air drawn out.',
      }}
      sections={[
        {
          heading: 'It starts with cleaning, not wrapping',
          body: [
            <p key="a">
              The first operation on this job is vacuum cleaning the panels to remove dust and foreign
              particles. That sounds like housekeeping and is not: a particle trapped against a steel
              surface under a sealed barrier for six weeks is a corrosion site. Sealing contamination
              in is worse than not sealing at all, because now it has a humid, undisturbed environment
              to work in.
            </p>,
            <p key="b">
              A light oil film is then applied by spray machine. On a long sea leg the oil and the
              vapour inhibitor work together — the film handles direct contact, the VCI handles the
              surfaces the film misses, and the consignee removes both at commissioning.
            </p>,
          ],
        },
        {
          heading: 'The barrier, with the numbers that matter',
          body: [
            <p key="a">
              The material is laid on VCI film, the VCI cover is closed with a heat seal machine, and
              the seal is held for eight to ten seconds. That dwell time is not incidental — too short
              and the seal looks right but peels under vacuum, too long and the film thins at the weld.
              It is the single most common point of failure in barrier packing and the one least
              often checked.
            </p>,
            <p key="b">
              The sealed unit is then vacuum packed to remove internal air, silica gel is placed on it,
              and the whole thing goes into four-layer aluminium laminate with high sealing strength.
              The construction is the same one used across this library — polyester outer, aluminium
              barrier, inner sealing layers — described in more detail on our{' '}
              <Link href="/vacuum-packing" className="font-semibold text-[#FF6600] hover:underline">
                barrier foil
              </Link>{' '}
              and{' '}
              <Link href="/vci-packing" className="font-semibold text-[#FF6600] hover:underline">
                VCI
              </Link>{' '}
              pages.
            </p>,
          ],
        },
        {
          heading: 'Stacking is where panels are actually damaged',
          body: [
            <p key="a">
              EPE foam goes over the material for shock absorption and vibration resistance. Then, for
              stacking, wooden blocks wrapped in EPE foam are set between the panels — the timber
              carries the load of the panels above, the foam stops the timber marking the one below,
              and together they hold a gap so no two faces are pressed together.
            </p>,
            <p key="b">
              The stack is then bound with stretch film so the panels move as one body rather than
              sliding against each other. Sliding is the failure nobody photographs: it produces fine
              scoring across the faces that is invisible at dispatch and obvious under the consignee's
              lights.
            </p>,
          ],
        },
        {
          heading: 'The case, and choosing a tarpaulin',
          body: [
            <p key="a">
              Side walls are fixed to the base with a pneumatic nailing gun — faster, and more
              consistent in nail depth than hand nailing, which matters on a case that will be opened
              and inspected. Top supports go in to stop the contents moving inside the finished box.
            </p>,
            <p key="b">
              The deck includes a tarpaulin grading table, and it is worth repeating the principle:
              tarpaulins are graded by thickness and the colour convention signals the duty. A light
              blue tarp at around 0.13 to 0.15 mm is a different product from a medium-duty yellow or
              orange at 0.18 mm and up. Specifying "a tarpaulin" and receiving the lightest grade is
              a common and expensive misunderstanding on cargo that sits outdoors.
            </p>,
          ],
        },
      ]}
      steps={{
        heading: 'The sequence',
        items: [
          { n: '01', title: 'Vacuum cleaned', body: 'Dust and foreign particles removed from every panel, because sealing contamination against steel creates a corrosion site rather than preventing one.' },
          { n: '02', title: 'Oil film applied', body: 'A light protective oil sprayed onto the material, working alongside the vapour inhibitor rather than instead of it.' },
          { n: '03', title: 'Placed on VCI film', body: 'The material is laid on vapour inhibitor film, which acts as the rust barrier against the metal.' },
          { n: '04', title: 'Checked against the packing list', body: 'Loose items verified and labelled before anything is sealed — the last moment at which a shortage is cheap to fix.' },
          { n: '05', title: 'VCI cover heat sealed', body: 'The cover is closed on a heat seal machine with an 8-10 second dwell, the parameter that decides whether the seal survives the vacuum.' },
          { n: '06', title: 'Vacuum drawn, desiccant added', body: 'Internal air removed, and silica gel placed on the sealed unit to absorb what remains.' },
          { n: '07', title: 'Four-layer aluminium laminate', body: 'The unit vacuum packed into high sealing strength barrier laminate.' },
          { n: '08', title: 'Foam, blocking and stretch film', body: 'EPE foam for shock and vibration, foam-covered wooden blocks between stacked panels, and stretch film binding the stack into one body.' },
          { n: '09', title: 'Case nailed and supported', body: 'Side walls pneumatically nailed to the base, top supports fitted against internal movement, then covered and marked.' },
        ],
      }}
      faqs={[
        {
          q: 'How are filtration screens and flat panels packed for export?',
          a: 'Cleaned first, then given a light oil film, laid on VCI film and sealed into a VCI cover, vacuum drawn with desiccant added, and packed into four-layer aluminium barrier laminate. For stacking, foam-covered wooden blocks separate the panels so no two faces touch, and stretch film binds the stack before it goes into a nailed timber case.',
        },
        {
          q: 'Why vacuum clean before packing?',
          a: 'Because any particle left on the surface is sealed in with the panel. Under a barrier, in a humid enclosure, for several weeks, that particle becomes a corrosion site. Sealing a contaminated surface is actively worse than leaving it unsealed, which is why cleaning is the first operation rather than an optional one.',
        },
        {
          q: 'What is the right heat seal time for VCI film?',
          a: 'On this job, eight to ten seconds. The exact figure depends on the film and the machine, but the principle holds: too short and the seal looks sound and peels under vacuum, too long and the film thins at the weld. It is the most common failure point in barrier packing and the one least often verified.',
        },
        {
          q: 'Why put wooden blocks between stacked panels?',
          a: 'To hold a gap. Panels pressed face to face have nowhere for moisture to escape and they score each other when they slide. The timber block carries the weight of the panels above, and the foam around it stops the timber itself marking the panel below.',
        },
        {
          q: 'Does oil and VCI together make sense, or is one enough?',
          a: 'Together, for long sea legs. The oil film protects direct contact surfaces; the vapour inhibitor reaches recesses, edges and anywhere the film is thin or has been wiped by handling. They fail in different places, which is exactly why using both is worth the cost on high-value panels.',
        },
        {
          q: 'How do I specify the right tarpaulin?',
          a: 'By thickness and duty, not by colour alone. Light-duty tarpaulins run around 0.13 to 0.15 mm, medium duty from roughly 0.18 mm upwards, and the colour convention signals the grade rather than defining it. Asking for "a tarpaulin" on cargo that will stand outdoors usually gets you the lightest one available.',
        },
      ]}
      cta={{
        heading: 'Send the panel size and the stack count',
        body: 'Dimensions, weight, surface finish, how many per case and how long the transit is. If the panels are being stored before installation, say so — that changes the barrier, not the case.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Screen and panel packing',
          serviceType: 'Export packing for filtration screens, flat panels and stacked plate product',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

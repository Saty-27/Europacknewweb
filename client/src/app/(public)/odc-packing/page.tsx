import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /odc-packing — from Nayara ppt.pptx (49 photographs).
 *
 * A coke drum protected in situ at a refinery site: scaffolding erected
 * around the vessel, EPE foam and silicone filling gaps, grease on exposed
 * fasteners, both ends covered in 250 gsm shrink film with a second layer
 * of 760 gsm PVC, shrunk down with LPG flame guns, then wire rope,
 * turnbuckles, bulldog clamps and lashing belts.
 *
 * The deck's own mobilisation list is reproduced because it is the part of
 * this work nobody outside it expects: permits and 24-hour gate passes for
 * workers, staff, management, cars and vehicles; 15 workers, 2 supervisors
 * and a dedicated HSE supervisor; a 20-30 t long-boom crane; a 12 m man
 * lift; scaffolding completed before the crew starts.
 *
 * The 643,000 kg figure is readable on the vessel in the hero photograph —
 * it is the gross weight stencilled on it, not an estimate of ours.
 *
 * Distinct from /services/on-site-packing, which sells the service. This
 * documents what the work looks like on an ODC job.
 */

const PATH = '/odc-packing';
const HERO = '/images/case-studies/odc-packing-coke-drum-site.png';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'ODC Packing — Over-Dimensional Cargo Protected On Site | Europack',
  description:
    'Protecting over-dimensional cargo in place: shrink and PVC film weatherproofing, scaffolding access, foam and silicone gap filling, wire rope and turnbuckle securing. From a refinery coke drum job.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="ODC Packing"
      h1="ODC Packing"
      lead={[
        <p key="1">
          Past a certain size the cargo stops coming to the packer. A pressure vessel that weighs
          hundreds of tonnes is protected where it stands, by a crew that goes to it with scaffolding,
          a crane and a gate pass — and the packing is the smallest part of the problem.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Large fabricated coke drum at a refinery site with 643000 KG gross weight stencilled on the shell, a worker in a man-lift basket alongside and scaffolding behind',
        caption:
          'The vessel carries its own gross weight on the shell — 643,000 kg — along with the item mark and the fabricated centre of gravity. A man lift puts the crew on the upper surfaces.',
      }}
      sections={[
        {
          heading: 'Everything is decided by access, not by materials',
          body: [
            <p key="a">
              On a normal job the item is brought to a bench. Here the surface to be covered is several
              storeys of curved steel in the open air, and the first question is how a worker reaches
              the top of it safely. Scaffolding has to be erected and signed off before the packing
              crew starts, and a man lift covers what scaffolding cannot.
            </p>,
            <p key="b">
              That is why the mobilisation list for a job like this is longer than the materials list.
              The deck this is written from records what was actually required: fifteen workers, two
              supervisors and a dedicated HSE supervisor; a 20 to 30 tonne long-boom crane; a man lift
              reaching twelve metres; and 24-hour gate passes for workers, staff, management, cars and
              vehicles, each issued separately.
            </p>,
            <p key="c">
              None of that appears on a packing specification, and all of it decides whether the job
              happens on the date you were given.
            </p>,
          ],
        },
        {
          heading: 'Two films, because one is not enough outdoors',
          body: [
            <p key="a">
              The weatherproofing on this job was built in two layers: 250 gsm shrink film over the
              whole surface, then a second layer of 760 gsm PVC film. The shrink film gives a tight,
              conforming skin that follows the shape of the vessel; the heavier PVC takes the UV, the
              abrasion and the wind.
            </p>,
            <p key="b">
              A single layer fails in one of two ways. Thin film conforms beautifully and then tears at
              the first lifting lug or shreds in a monsoon wind. Heavy film survives the weather and
              will not pull down tight over a complex shape, so it traps air and flaps — and anything
              that flaps for six weeks eventually abrades the paint underneath it.
            </p>,
            <p key="c">
              The shrinking itself is done with LPG flame guns, working across the surface. That is
              hot work on a live site, which is the other reason the HSE supervisor is on the list
              rather than an optional extra.
            </p>,
          ],
        },
        {
          heading: 'Gaps, fasteners and the details that rust',
          body: [
            <p key="a">
              Before the film goes on, the surface is prepared in the way a large fabrication needs.
              EPE foam and silicone fill the gaps and recesses where water would otherwise sit — around
              nozzles, under brackets, at the junctions where the shell meets a support. A sealed cover
              over a trapped puddle is worse than no cover at all.
            </p>,
            <p key="b">
              Exposed fasteners get grease. Machined flange faces, stud threads and nut assemblies are
              the parts that have to be workable when the vessel is finally erected, and a seized stud
              on arrival is a site delay measured in days. The same logic drives the use of{' '}
              <Link href="/vci-packing" className="font-semibold text-[#FF6600] hover:underline">
                VCI
              </Link>{' '}
              inside any enclosed volume.
            </p>,
          ],
        },
        {
          heading: 'Securing is wire rope, not strapping',
          body: [
            <p key="a">
              At this scale lashing belts do the secondary work and steel does the primary. Wire rope
              with turnbuckles to tension it and bulldog clamps to terminate it, run to the
              transport frame, with lashing belts and cord straps holding the covering itself rather
              than the load.
            </p>,
            <p key="b">
              Note the marks on the vessel in the photograph: the item number, the gross weight and the
              fabricated centre of gravity, all stencilled by the fabricator. The CG mark is there
              because every lift and every lashing plan for the rest of that vessel's journey is
              calculated from it — the same principle as on much smaller cases, with much less room for
              being approximately right.
            </p>,
          ],
        },
      ]}
      faqs={[
        {
          q: 'What is ODC packing?',
          a: 'Packing and protection for over-dimensional cargo — loads too large or heavy to be boxed, moved by road in a normal trailer or handled in a conventional packing bay. In practice it means the crew, the scaffolding and the equipment travel to the cargo, and the protection is built around it where it stands.',
        },
        {
          q: 'How is a pressure vessel protected for transport and storage?',
          a: 'Gaps and recesses are filled with foam and silicone so water cannot collect, exposed fasteners and machined faces are greased, and the shell is covered in a conforming shrink film with a heavier PVC layer over it for weather and UV. The covering is then secured, and the vessel is lashed with wire rope, turnbuckles and clamps rather than strapping.',
        },
        {
          q: 'Why two layers of film instead of one heavy one?',
          a: 'Because the two layers do different jobs. A lighter shrink film pulls down tight and follows the shape, which a heavy film will not do over nozzles and brackets — it bridges, traps air and flaps. The heavier PVC over the top then takes the UV, the abrasion and the wind that would destroy the thin layer on its own.',
        },
        {
          q: 'What do you need from the site before the crew arrives?',
          a: 'Scaffolding completed and signed off, crane and man-lift access agreed, and gate passes issued — for workers, supervisors, management, cars and vehicles, which on a refinery are usually separate 24-hour passes. Hot work permits are required because the shrinking is done with LPG flame guns. These determine the start date far more often than the packing does.',
        },
        {
          q: 'How long does a job like this take?',
          a: 'It depends on the surface area, the access and how much of the scaffolding is already there. The honest answer is that we survey the vessel and tell you, because quoting a duration from a drawing on this kind of work is how the dates slip. Mobilisation is usually a bigger share of the elapsed time than the covering.',
        },
        {
          q: 'Do you work inside operating refineries and plants?',
          a: 'Yes, and it changes how the work is planned rather than how it is done. Permits, inductions, hot work clearance, an HSE supervisor on the crew and a method statement agreed in advance. Tell us the site and its requirements early — they shape the manpower list.',
        },
      ]}
      cta={{
        heading: 'Send the vessel drawing and the site',
        body: 'Dimensions, gross weight, where it stands, whether scaffolding exists, and how long it has to survive outdoors. We will survey it and come back with a method, a crew list and a price.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'ODC packing',
          serviceType: 'On-site protection and securing of over-dimensional cargo',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

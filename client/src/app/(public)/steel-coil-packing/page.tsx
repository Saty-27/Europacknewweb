import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /steel-coil-packing — from 95.STEEL COIL & Sheets PACKAGING.pptx
 * (44 slides, 54 photographs). The deck is almost entirely photographic;
 * its few captions give the essentials — "wooden base for circular job",
 * the roll lifted for wrapping from all sides, and a specification slide.
 * The prose is written from what the photographs show being done.
 */

const PATH = '/steel-coil-packing';
const HERO = '/images/case-studies/steel-coil-packing-timber-cradle.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Steel Coil & Sheet Packing for Export | Europack',
  description:
    'Packing steel coils and sheets for export: timber saddle cradles for circular loads, edge protection, VCI and barrier wrap, strapping and container securing. From a real job.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Steel Coil & Sheet Packing"
      h1="Steel Coil & Sheet Packing"
      lead={[
        <p key="1">
          A coil is a cylinder that weighs several tonnes and will not stay where you put it. A sheet
          stack is flat, heavy and damaged by the one thing you cannot avoid — handling it by the
          edges. They are opposite problems, they ship together, and they are the two loads most often
          packed as if they were ordinary cargo.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Timber saddle cradle under construction on a workshop floor, with angled chocks cut to seat a cylindrical steel coil',
        caption:
          'The base for a circular job: a timber frame with angled chocks, built to seat the coil so it cannot roll before the case goes round it.',
      }}
      sections={[
        {
          heading: 'A coil has to be stopped from rolling before anything else',
          body: [
            <p key="a">
              Everything else in coil packing is secondary to this. A coil sitting on a flat deck is a
              few tonnes with one degree of freedom and nothing holding it. Once it starts to move in
              a container it does not stop, and what it hits is either the container wall or the next
              coil.
            </p>,
            <p key="b">
              So the base comes first: a timber frame with chocks cut at an angle to the coil
              diameter, so the load seats into the cradle and the contact is along two lines rather
              than at one tangent point. That also solves the second problem, which is that a bare
              coil resting on timber marks itself under its own weight.
            </p>,
            <p key="c">
              The cradle is built to the coil, not bought in a size. Internal diameter, outer
              diameter, width and weight all change the geometry, and a cradle that is close but not
              right is worse than none, because it holds the coil at the wrong angle.
            </p>,
          ],
        },
        {
          heading: 'Sheets fail at the edges',
          body: [
            <p key="a">
              A sheet stack is mechanically simple and almost always damaged in the same place. Strapping
              pulled down over a bare edge dents the top sheets; a forklift tine catching a corner ruins
              several at once; and a stack that is lifted without edge protection arrives with the outer
              sheets scrapped and the inner ones fine.
            </p>,
            <p key="b">
              Edge protectors under every strap, a timber frame carrying the lifting loads rather than
              the sheets themselves, and interleaving where the surfaces are finished. The interleaving
              is also where{' '}
              <Link href="/vci-packing" className="font-semibold text-[#FF6600] hover:underline">
                VCI paper
              </Link>{' '}
              earns its place: a sheet stack is a stack of flat surfaces pressed together, which is
              exactly where condensate sits and does not dry.
            </p>,
          ],
        },
        {
          heading: 'Corrosion is the slower failure',
          body: [
            <p key="a">
              Cold-rolled and coated product is sold on its surface, and a coil that arrives with bloom
              along one edge is a claim even though the steel is sound. The transit is where this
              happens: a container goes through a daily heating and cooling cycle for weeks, and every
              cycle puts condensate somewhere.
            </p>,
            <p key="b">
              For most coil work the answer is a VCI layer inside a wrapped cover, because the geometry
              makes a true seal hard and a vapour inhibitor tolerates an imperfect enclosure. Where the
              product warrants it —{' '}
              <Link href="/vacuum-packing" className="font-semibold text-[#FF6600] hover:underline">
                an aluminium barrier with desiccant
              </Link>{' '}
              sealed around the coil — the protection is stronger and the cost and the care both go up.
            </p>,
          ],
        },
        {
          heading: 'Securing in the container',
          body: [
            <p key="a">
              A cradled coil still has to be stopped from sliding, and the cradle is what the lashings
              act on rather than the coil. Timber chocking against the container floor, dunnage between
              units, and lashings run so that tightening them pulls the cradle down rather than pulling
              the coil sideways out of it.
            </p>,
            <p key="b">
              Where a consignment is heavy enough to need load spreading we build that into the base, so
              the weight reaches the container floor across the frame instead of through four points.
              The detail of that work is on our{' '}
              <Link href="/services/container-lashing-stuffing" className="font-semibold text-[#FF6600] hover:underline">
                container lashing and stuffing
              </Link>{' '}
              page.
            </p>,
          ],
        },
      ]}
      faqs={[
        {
          q: 'How are steel coils packed for export?',
          a: 'Seated in a timber cradle cut to the coil diameter so it cannot roll, with the surface protected by a VCI layer inside a wrapped cover, then eye-to-sky or eye-to-side as the shipment requires, chocked and lashed against the cradle rather than against the coil. The cradle is built to the specific coil — internal and outer diameter, width and weight all change the geometry.',
        },
        {
          q: 'Should coils ship eye to sky or eye to side?',
          a: 'It depends on the coil and the handling at the far end, and it is worth settling before the packing is built because the cradle differs. Eye to side is generally kinder to the coil and easier to secure against rolling; eye to sky suits some handling equipment and stacks better. Tell us how the consignee will lift it.',
        },
        {
          q: 'Why does the base have angled chocks rather than a flat deck?',
          a: 'A coil on a flat deck touches along one line and is free to roll. Chocks cut at an angle to the diameter seat it on two lines, which both stops the roll and spreads the contact. It also keeps the coil off the deck boards, which otherwise mark the surface under several tonnes of load.',
        },
        {
          q: 'How do you stop sheet edges being damaged?',
          a: 'Edge protectors under every strap without exception, and a timber frame that takes the lifting and strapping loads instead of the sheets. Most sheet damage we see on arrival is strap-crush on the top sheets or fork damage at a corner, and both are prevented at the packing stage rather than in transit.',
        },
        {
          q: 'Do steel coil cases need ISPM-15 treatment?',
          a: 'If the cradle and case are solid wood and the shipment leaves India, yes — heat treatment at 56 °C and the IPPC stamp. The treatment applies to the timber, not the steel. Plywood cradles are exempt because the material is already heat-processed.',
        },
        {
          q: 'Can you pack at our rolling mill?',
          a: 'Yes, and for coil it is often the sensible answer, because moving a coil to be packed and then moving it again is two handling cycles that each carry risk. Our crews travel with timber, protection and strapping and build the cradles on site.',
        },
      ]}
      cta={{
        heading: 'Send the coil dimensions and the weight',
        body: 'Inner and outer diameter, width, weight per coil, how many, whether it is coated, and the destination. That is enough to specify the cradle, the protection and the securing, and to price it.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Steel coil and sheet packing',
          serviceType: 'Export packing for steel coils, sheets and flat product',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

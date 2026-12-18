import Link from 'next/link';
import CaseStudyPage, { caseStudyMetadata } from '@/components/seo/casestudy/CaseStudyPage';

/**
 * /spindle-and-shaft-packing — from 83.RAM KRISHNA FORGINGS.pptx
 * (48 photographs). Forged spindles and shafts: an AAA-flute CFB carton
 * mounted on an ISPM-15 pinewood pallet, a fitted matrix built up in layers
 * to hold each spindle apart, VCI covers and four-layer aluminium laminate,
 * vacuum sealed, strapped, and stacked to equal capacity.
 *
 * The matrix is the distinguishing idea and the page is built on it.
 */

const PATH = '/spindle-and-shaft-packing';
const HERO = '/images/case-studies/spindle-packing-matrix-layers.jpg';

export const metadata = caseStudyMetadata({
  path: PATH,
  title: 'Spindle & Shaft Packing — Matrix Bins & Barrier Foil | Europack',
  description:
    'Packing forged spindles and shafts for export: layered matrix bins that hold each piece apart, AAA-flute cartons on ISPM-15 pallets, VCI and four-layer aluminium laminate, vacuum sealed and strapped.',
  image: HERO,
});

export default function Page() {
  return (
    <CaseStudyPage
      path={PATH}
      crumb="Spindle & Shaft Packing"
      h1="Spindle & Shaft Packing"
      lead={[
        <p key="1">
          Forged spindles are dense, hard, and the same shape as each other. Pack a dozen in one case
          and the risk is not the journey — it is the fact that each one is capable of damaging the
          eleven beside it. The answer is a matrix that means they never touch.
        </p>,
      ]}
      hero={{
        src: HERO,
        alt: 'Forged spindles seated in a layered matrix inside a carton, each piece held in its own pocket',
        caption:
          'The matrix, built up layer by layer. Each spindle sits in its own pocket with nothing bearing on the piece beside it.',
      }}
      sections={[
        {
          heading: 'The matrix is the whole design',
          body: [
            <p key="a">
              The case is built around a fitted matrix rather than a bed of loose cushioning. A first
              layer is fixed to take the first row of spindles, each in its own position; the pieces
              are loaded; then a second layer goes on and takes the row above.
            </p>,
            <p key="b">
              Two things follow from that. No spindle bears on another, so the hardened surfaces that
              would mark each other never meet. And each piece is held in position rather than merely
              padded, so nothing shifts as the load settles — which is what turns a tidy case at
              dispatch into a jumbled one on arrival.
            </p>,
            <p key="c">
              It also makes the case countable. A matrix with defined positions means a missing piece
              is visible at a glance, at dispatch and at goods-inward, which matters on a consignment
              of near-identical high-value parts.
            </p>,
          ],
        },
        {
          heading: 'Carton on a pallet, not a timber box',
          body: [
            <p key="a">
              The outer is an AAA-flute corrugated carton with a flap, mounted on a pinewood pallet
              built to ISPM-15. Triple-wall board is strong enough for this duty and considerably
              lighter than a timber case of the same size, which matters when the contents are already
              dense.
            </p>,
            <p key="b">
              The pallet does the structural and handling job, the carton does the enclosure, and only
              the pallet needs{' '}
              <Link href="/ispm-15-pallets" className="font-semibold text-[#FF6600] hover:underline">
                heat treatment and the IPPC mark
              </Link>{' '}
              — corrugated board is not solid wood packaging and falls outside the standard.
            </p>,
          ],
        },
        {
          heading: 'Barrier inside the matrix, not around the case',
          body: [
            <p key="a">
              VCI covers and four-layer aluminium laminate go in with the matrix, around the pieces,
              before the carton is closed — then the whole box is vacuum sealed. Protecting at the
              piece level rather than the case level means a carton opened for inspection does not
              expose everything in it.
            </p>,
            <p key="b">
              For forged steel that has been machined on its journals and faces, this matters. The
              general approach is on our{' '}
              <Link href="/vci-packing" className="font-semibold text-[#FF6600] hover:underline">
                VCI
              </Link>{' '}
              page; what is specific here is that the barrier and the matrix are built together rather
              than one being added to the other.
            </p>,
          ],
        },
        {
          heading: 'Strapping and stacking to equal capacity',
          body: [
            <p key="a">
              The finished box is strapped, and boxes are stacked one above another to equal capacity.
              That phrase from the deck is worth keeping: units in a stack should be loaded the same,
              because a heavy box on a light one crushes it and a light box on a heavy one wastes the
              stack height.
            </p>,
            <p key="b">
              Uniform loading is also what lets the matrix do its job in the stack — the compressive
              load passes down through the carton walls and the matrix layers rather than through the
              spindles themselves.
            </p>,
          ],
        },
      ]}
      faqs={[
        {
          q: 'How are forged spindles and shafts packed for export?',
          a: 'In a fitted matrix inside an AAA-flute corrugated carton mounted on an ISPM-15 pinewood pallet. The matrix is built up in layers so each spindle sits in its own pocket and never touches another, VCI covers and four-layer aluminium laminate go in around the pieces, and the box is vacuum sealed, strapped and stacked to equal capacity.',
        },
        {
          q: 'Why a matrix rather than foam packing?',
          a: 'Because identical hard parts damage each other more reliably than the journey damages them. Loose cushioning lets pieces settle and find each other; a matrix holds each in a defined position for the whole transit. It also makes the consignment countable, which matters when every piece looks like the one next to it.',
        },
        {
          q: 'Is a corrugated carton strong enough for forged parts?',
          a: 'AAA-flute triple-wall board is, for this duty, and it is considerably lighter than a timber case of the same size. The structural and handling work is done by the pallet underneath. Where the pieces are heavier or the handling rougher, the same matrix principle is built into a timber case instead.',
        },
        {
          q: 'Does the carton need ISPM-15 treatment?',
          a: 'No — only the pallet. ISPM-15 applies to solid wood packaging material, so the pinewood pallet needs heat treatment and the IPPC mark, while corrugated board falls outside the standard entirely. This is a common point of confusion on mixed carton-and-pallet consignments.',
        },
        {
          q: 'What does "stacking to equal capacity" mean?',
          a: 'Loading the boxes in a stack to the same weight. A heavy box resting on a lightly loaded one crushes it, and a light box on a heavy one wastes stack height you have already paid freight for. Uniform loading also keeps the compressive path running through the carton walls and matrix rather than through the parts.',
        },
        {
          q: 'Can the same approach be used for shafts and long parts?',
          a: 'Yes, and the deck this is written from covers shafts on ISPM-15 pine pallets alongside the spindles. Longer pieces need support along their length rather than at the ends, so the matrix becomes a series of cradles rather than pockets, but the principle — each piece located, nothing touching anything else — is the same.',
        },
      ]}
      cta={{
        heading: 'Send the part drawing and the quantity per case',
        body: 'Piece dimensions and weight, how many ship together, the surface condition, and the destination. The quantity per case is what sets the matrix, and the matrix is what sets everything else.',
      }}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `https://europackindia.com${PATH}#service`,
          name: 'Spindle and shaft packing',
          serviceType: 'Export packing for forged spindles, shafts and machined components',
          url: `https://europackindia.com${PATH}`,
          image: `https://europackindia.com${HERO}`,
          provider: { '@type': 'Organization', '@id': 'https://europackindia.com/#organization', name: 'Europack' },
        },
      ]}
    />
  );
}

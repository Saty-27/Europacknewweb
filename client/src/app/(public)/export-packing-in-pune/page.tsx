import type { Metadata } from 'next';
import Link from 'next/link';
import CityJsonLd from '@/components/seo/city/CityJsonLd';
import {
  CityBreadcrumbs,
  CityCta,
  CityFaq,
  CityHero,
  CitySection,
} from '@/components/seo/city/CityChrome';

/**
 * /export-packing-in-pune
 *
 * Fourth city page, second on the `serviceArea` shape: no plant in Pune, so
 * Service + areaServed with the head office as provider and no Pune address.
 *
 * This page had to earn its existence against /export-packing-in-nashik, not
 * just against the head-term pages, so it is built on a different problem
 * rather than a different city name. Nashik's page is about the Thal ghat
 * descent and how cargo is braced for it. Pune's is about repeatability: the
 * district exports automotive components on standing container schedules, so
 * the question is rarely "pack this machine" and almost always "pack four
 * hundred of these a month to a spec a tier-1 customer has already written".
 * Different commercial problem, different page, no overlapping paragraphs.
 *
 * Head terms stay with /seaworthy-packing and /export-packing.
 *
 * No Pune presence, client count or volume is asserted. The industrial
 * geography is public fact.
 */

const PATH = '/export-packing-in-pune';
const IMAGE = '/images/products/four-way-pallets.webp';

const AREA_SERVED = [
  'Pune',
  'Pimpri-Chinchwad',
  'Chakan',
  'Bhosari',
  'Talegaon',
  'Ranjangaon',
  'Hadapsar',
];

const FAQ = [
  {
    q: 'Do you have a plant in Pune?',
    a: 'No. We manufacture at Mumbai, Bhiwandi, Vadodara and Jamshedpur, and Pune is served from Bhiwandi, about 150 km away on the Expressway. For repeat programmes that distance matters less than it looks, because the packaging is made to a fixed specification in batches and delivered to a schedule rather than mixed and cut per order. Where an item has to be crated at your plant, our crew travels.',
  },
  {
    q: 'Our customer has its own packing standard. Can you build to it?',
    a: 'That is the normal case in this district rather than the exception. Tier-1 and OEM customers around Chakan and Bhosari usually arrive with a written standard covering case construction, labelling position, barcode format, timber treatment and sometimes a no-wood requirement. Send us the standard rather than a description of it. Where it conflicts with ISPM-15 or with what will survive the route, we will say so before quoting instead of after the first rejection.',
  },
  {
    q: 'We ship the same component every month. Can we fix a specification and price?',
    a: 'Yes, and for repeat work that is a better arrangement than quoting each release. Once a format is agreed we hold the specification — dimensions, timber grade, fixings, treatment, markings — and produce against your release schedule, which keeps the packaging identical from one consignment to the next. Consistency matters here as much as cost: a case that changes between shipments is a case your customer has to re-approve.',
  },
  {
    q: 'Can the packaging come back and be used again?',
    a: 'Sometimes, and it is worth asking before assuming not. A closed loop to a known consignee can justify a returnable format — bolted cases that strip down flat, collapsible crates, plastic or metal pallets. It depends on whether the empties genuinely come back; where they do not, a returnable format is a more expensive one-way case. We will do that arithmetic with you rather than sell the dearer option by default.',
  },
  {
    q: 'Do automotive export cases need ISPM-15 treatment?',
    a: 'If any part of them is solid wood and the shipment leaves India, yes — heat treatment at 56 °C and the IPPC stamp. Plywood cases are exempt, which is why a lot of component packing in this belt is plywood: not because the timber rules were avoided, but because plywood is dimensionally consistent for a repeat format and already heat-processed.',
  },
  {
    q: 'How do you handle knocked-down and part-consignment shipments?',
    a: 'By packing to the assembly sequence rather than to the parts list. A knocked-down consignment that arrives in the wrong unpacking order costs the consignee assembly time, so the useful question is what gets unpacked first at the far end. We mark and number to that sequence and keep the packing list consistent with the case numbering.',
  },
  {
    q: 'Can you collect from multiple Pune suppliers and consolidate?',
    a: 'We pack and we can receive at Bhiwandi, which sits on the route to JNPT, so staging there before a container is stuffed is straightforward. The freight consolidation itself — the collections, the documentation, the booking — belongs with your forwarder or CHA, and we work to their timeline rather than trying to replace them.',
  },
];

const BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Export Packing', path: '/export-packing' },
  { name: 'Pune', path: PATH },
];

const TITLE = 'Export & Seaworthy Packing in Pune | Europack';
const DESCRIPTION =
  'Export and seaworthy packing for the Pune automotive belt — Chakan, Bhosari, Talegaon and Ranjangaon. Fixed-specification repeat programmes, OEM packing standards, ISPM-15 and plywood cases, on-site crating.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://europackindia.com${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://europackindia.com${PATH}`,
    images: [IMAGE],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

export default function ExportPackingPunePage() {
  return (
    <>
      <CityJsonLd
        mode="serviceArea"
        serviceType="Export and seaworthy packing"
        path={PATH}
        name="Europack — Export & Seaworthy Packing, Pune"
        description={DESCRIPTION}
        image={IMAGE}
        areaServed={AREA_SERVED}
        faq={FAQ}
        breadcrumbs={BREADCRUMBS}
      />

      <CityHero
        eyebrow="Pune · Chakan · Bhosari · Talegaon"
        h1="Export & Seaworthy Packing in Pune"
        facts={[
          { label: 'Served from', value: 'Bhiwandi plant, ≈150 km on the Expressway' },
          { label: 'Repeat programmes', value: 'Fixed specification, produced to your release schedule' },
          { label: 'Customer standards', value: 'Built to OEM and tier-1 packing specifications' },
          { label: 'On-site crating', value: 'Crews travel to Chakan, Bhosari and Ranjangaon' },
        ]}
        lead={
          <>
            <p>
              Pune exports components, not one-offs. Across Chakan, Bhosari and Talegaon the packing question
              is rarely how to crate a single machine — it is how to produce the same case four hundred times
              a month, to a specification a customer in Stuttgart or Detroit has already written down, without
              it drifting between consignments.
            </p>
            <p>
              That makes this a production problem more than a packing problem, and it is why we treat Pune
              work as a standing specification rather than a sequence of quotations. We have no plant in the
              district; the work is made at Bhiwandi, on the road to JNPT, or crated at your own site.
            </p>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <CityBreadcrumbs trail={BREADCRUMBS} />

        <CitySection
          id="pune-repeatability"
          label="What this district actually needs"
          title="The same case, four hundred times"
        >
          <div className="max-w-3xl space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              A one-off crate is an engineering exercise: look at the load, work out how it should sit, build
              around it. A repeat component programme is the opposite. The specification is settled once and
              then the only thing that matters is that nothing changes — same internal dimensions, same timber
              grade, same fixings, same label in the same place on the same face.
            </p>
            <p>
              The failure mode is drift. A case that is ten millimetres different, or has its marking on the
              adjacent panel, or is built from a slightly heavier section because that was what was on the
              floor that week, is a case your customer&rsquo;s goods-inward has to treat as a new article. At
              best that is a delay; at a tier-1 plant running to a sequenced line it can be a rejection.
            </p>
            <p>
              So for repeat work we hold the specification rather than re-deriving it, produce in batches
              against your release schedule, and keep the packing list numbering consistent across
              consignments. The price is agreed against the specification, which also means a change is a
              conversation rather than a surprise on an invoice.
            </p>
          </div>
        </CitySection>

        <CitySection
          id="pune-standards"
          label="Someone else's drawing"
          title="Building to a customer's packing standard"
        >
          <div className="max-w-3xl space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              Most exporters in this belt are supplying an OEM that has a packing standard of its own, and
              those documents are specific in ways that general packing practice is not: where the label goes,
              which barcode symbology, how the case is numbered, what may and may not be in contact with the
              part, and increasingly whether solid timber is permitted at all.
            </p>
            <p>
              Send us the standard itself rather than a summary. Two things usually need resolving before
              anything is built — a clause that assumes a material which will not survive the sea leg, and a
              timber instruction that sits awkwardly against ISPM-15. Both are easier to settle in advance
              than after a consignment has been turned away, and where plywood is the right answer we will say
              so: it is exempt from ISPM-15, dimensionally consistent for a repeat format, and usually
              cheaper to hold as stock.
            </p>
            <p>
              Case construction and the standards behind it are set out on our{' '}
              <Link
                href="/plywood-boxes"
                className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
              >
                plywood boxes
              </Link>{' '}
              and{' '}
              <Link
                href="/wooden-boxes"
                className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
              >
                wooden boxes and crates
              </Link>{' '}
              pages.
            </p>
          </div>
        </CitySection>

        <CitySection
          id="pune-returnable"
          label="Worth asking"
          title="When the packaging should come back"
        >
          <div className="max-w-3xl space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              Component exporters shipping repeatedly to the same consignee are the one group for whom
              returnable packaging genuinely pays. A bolted case that strips flat, a collapsible crate, or a{' '}
              <Link
                href="/plastic-pallets"
                className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
              >
                plastic pallet
              </Link>{' '}
              that cycles for years can beat one-way timber across enough trips, and it takes the ISPM-15
              question off the table entirely.
            </p>
            <p>
              It only works if the empties actually return. A returnable format that goes one way is simply an
              expensive one-way case, and we have seen that decision made on optimism more than once. The
              arithmetic is the number of trips, the cost of the return leg, and how many units are in
              circulation at any moment — we will work through it with you rather than default to the dearer
              option.
            </p>
          </div>
        </CitySection>

        <CitySection id="pune-faq" label="Common questions" title="Export packing in Pune — FAQ">
          <CityFaq items={FAQ} />
        </CitySection>

        <CityCta
          heading="Send the part, the standard and the release schedule"
          body="Component drawing or dimensions, your customer's packing standard if there is one, the monthly quantity and where the container is stuffed. Say whether it is packed at Bhiwandi or at your plant. We come back with a specification and a per-unit price rather than a one-off quotation."
        />

        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl mt-12">
          This page is about supplying the Pune belt. The method itself is on{' '}
          <Link
            href="/seaworthy-packing"
            className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
          >
            seaworthy packing
          </Link>{' '}
          and{' '}
          <Link
            href="/export-packing"
            className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
          >
            export packing
          </Link>
          . Cargo out of{' '}
          <Link
            href="/export-packing-in-nashik"
            className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
          >
            Nashik
          </Link>{' '}
          has a different problem — the Thal ghat descent — and is covered separately.
        </p>
      </div>
    </>
  );
}

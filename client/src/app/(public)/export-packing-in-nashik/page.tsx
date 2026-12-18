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
 * /export-packing-in-nashik
 *
 * The third city page on the site, and the first to use CityJsonLd's
 * `serviceArea` shape: Europack has no plant in Nashik, so this page emits
 * Service + areaServed with the head office as provider, and no address in
 * Nashik. Claiming a LocalBusiness here would be a fabricated location.
 *
 * Why this city and not "seaworthy packing in Navi Mumbai": Nashik is a
 * genuinely different supply problem, and the page is built on the one fact
 * that makes it different — cargo leaving Nashik for JNPT descends the Thal
 * ghat before it reaches a port. That is a real packing constraint, it does
 * not apply to a Mumbai-local shipment, and it cannot be produced by swapping
 * a city token in a template. Navi Mumbai is the same metropolitan region as
 * /seaworthy-packing already covers and would have been a near-duplicate of
 * it before a word was written.
 *
 * Head term discipline: the unqualified terms stay with /seaworthy-packing
 * and /export-packing, which this page links up to.
 *
 * Nothing here asserts a Nashik presence, a client count or a tonnage. The
 * industrial geography is public fact; the routing and ghat detail is the
 * ordinary experience of sending cargo down that road.
 */

const PATH = '/export-packing-in-nashik';
const IMAGE = '/images/products/ispm-15-certified-pinewood-boxes-for-export-cargo-shipping.png';

const AREA_SERVED = ['Nashik', 'Satpur', 'Ambad', 'Sinnar', 'Igatpuri', 'Dindori', 'Ozar'];

const FAQ = [
  {
    q: 'Does Europack have a factory in Nashik?',
    a: 'No, and it is worth being straight about that. Our factories are at Mumbai, Bhiwandi, Vadodara and Jamshedpur, and Nashik is served from Bhiwandi. That is less of a disadvantage than it sounds: Bhiwandi sits on the road your cargo already takes to JNPT, so packing at Bhiwandi happens on the route rather than as a detour. Where the job has to be done at your plant, our crews travel to Nashik and pack on site.',
  },
  {
    q: 'How far is Nashik from JNPT, and does that change the packing?',
    a: 'Around 180 km by road, and yes it does. The route drops off the Deccan plateau through the Thal ghat near Igatpuri — a long, steep descent with sustained braking and a lot of vibration before the cargo ever sees a crane. Packing specified for a flat Mumbai-to-port run is sometimes under-braced for that descent, and the usual symptom is a load that has shifted inside its case on arrival rather than one that is visibly damaged.',
  },
  {
    q: 'What do you pack most often out of the Nashik belt?',
    a: 'Engineering and auto-component consignments from Satpur and Ambad, switchgear and electrical assemblies, pharmaceutical plant and machined parts from Sinnar. The common thread is machined metal going to a humid destination, which is a corrosion problem before it is a handling problem.',
  },
  {
    q: 'Can you pack at our Nashik plant rather than ours?',
    a: 'Yes, and for anything heavy or awkward it is usually the right answer. Crating a machine at the plant that built it avoids loading it twice, and a case built around the machine in situ fits better than one built to a drawing. We bring timber, fixings and the crew; you provide the floor space and a lifting point.',
  },
  {
    q: 'Do pallets and cases from Nashik need ISPM-15 treatment?',
    a: 'If they are solid wood and the shipment leaves India, yes — heat treatment at 56 °C and the IPPC stamp, exactly as for anything else. Nothing about Nashik changes the standard. Cargo moving to a domestic customer needs none of it, and we will not quote treatment onto an order that is not crossing a border.',
  },
  {
    q: 'We ship grapes and onions. Can you handle that?',
    a: 'Not really, and we would rather say so. Perishable agricultural export out of Nashik is a reefer and ventilation problem handled by specialists in that trade. Our work is industrial: machinery, components, electrical assemblies and capital equipment. If your consignment is both — plant going out alongside produce — we can pack the industrial half.',
  },
  {
    q: 'How do you schedule against a stuffing date at JNPT?',
    a: 'We work back from the stuffing date, not forward from the order date, and the ghat run is part of that arithmetic rather than an afterthought. Send us the shipping bill timeline and the date the container is booked; a required-by date tells us less than the date the box has to be loaded.',
  },
];

const BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Seaworthy Packing', path: '/seaworthy-packing' },
  { name: 'Nashik', path: PATH },
];

const TITLE = 'Export & Seaworthy Packing in Nashik | Europack';
const DESCRIPTION =
  'Seaworthy and export packing for Nashik industry — Satpur, Ambad, Sinnar and Igatpuri. ISPM-15 cases and pallets, VCI and barrier sealing, on-site crating, braced for the Thal ghat descent to JNPT.';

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

export default function ExportPackingNashikPage() {
  return (
    <>
      <CityJsonLd
        mode="serviceArea"
        serviceType="Export and seaworthy packing"
        path={PATH}
        name="Europack — Export & Seaworthy Packing, Nashik"
        description={DESCRIPTION}
        image={IMAGE}
        areaServed={AREA_SERVED}
        faq={FAQ}
        breadcrumbs={BREADCRUMBS}
      />

      <CityHero
        eyebrow="Nashik · Satpur · Ambad · Sinnar"
        h1="Export & Seaworthy Packing in Nashik"
        facts={[
          { label: 'Served from', value: 'Bhiwandi plant, on the Nashik–JNPT road' },
          { label: 'On-site packing', value: 'Crews travel to Satpur, Ambad, Sinnar and Ozar' },
          { label: 'Export treatment', value: 'ISPM-15 heat treatment at 56 °C, IPPC stamped' },
          { label: 'Route', value: '≈180 km to JNPT, down the Thal ghat' },
        ]}
        lead={
          <>
            <p>
              Nashik sits on the plateau, and everything it exports has to come down off it. Cargo leaving
              Satpur or Sinnar for Nhava Sheva spends an hour descending the Thal ghat near Igatpuri — a
              steep, sustained drop with heavy braking and constant vibration — before it reaches anything
              resembling a port. That descent is the part most packing specifications leave out.
            </p>
            <p>
              We have no factory in Nashik and will not pretend otherwise. The work is done either at our
              Bhiwandi plant, which sits on the road your consignment already travels, or at your own plant
              with our crew on site.
            </p>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <CityBreadcrumbs trail={BREADCRUMBS} />

        <CitySection
          id="nashik-ghat"
          label="The constraint nobody quotes for"
          title="Packing for the descent, not just the voyage"
        >
          <div className="max-w-3xl space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              Seaworthy packing is usually specified against the sea — moisture, salt air, condensation in
              the container, and the roll of the vessel. All of that applies. But cargo out of Nashik meets
              its first real test about two hours into the journey, on a gradient, and a case that is braced
              for a crane lift is not automatically braced for ninety minutes of downhill vibration.
            </p>
            <p>
              The failure is rarely dramatic. A machine arrives looking intact and turns out to have moved
              fifteen millimetres inside its case, sheared its own mounting bolts, or chafed through its
              wrapping where it rested against a batten. We see it most in machined assemblies that were
              blocked against movement in one axis and left free in another.
            </p>
            <p>
              So for consignments on this route we specify blocking and chocking in all three axes rather
              than two, screw-nail the critical joints rather than gun-nail them, and fix the load to the
              case base rather than relying on the case to contain it. Where the load warrants it, the same
              logic carries into the container itself with{' '}
              <Link
                href="/services/container-lashing-stuffing"
                className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
              >
                lashing and chocking
              </Link>
              .
            </p>
          </div>
        </CitySection>

        <CitySection
          id="nashik-industry"
          label="What ships from here"
          title="The Nashik industrial belt, by what it sends out"
        >
          <div className="max-w-3xl space-y-8">
            <div>
              <h3 className="text-base font-black text-slate-900 tracking-tight mb-2">
                Satpur and Ambad MIDC
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Auto components, machined parts and engineering subassemblies — the densest concentration of
                export cargo in the district. Consignments here tend to be mid-weight, high-value and
                corrosion-sensitive, which puts the emphasis on barrier sealing and desiccant rather than on
                timber section.
              </p>
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 tracking-tight mb-2">
                Sinnar and the Mumbai–Agra corridor
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Heavier plant and process equipment, pharmaceutical machinery and fabricated structures.
                This is where on-site crating earns its cost: the items are often too awkward to load twice,
                and a case built around the machine beats a case built to a drawing of it.
              </p>
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 tracking-tight mb-2">
                Electrical and switchgear work
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Panels and assemblies that cannot be allowed to flex. These travel best fixed to a skid base
                with the load path running into the structure rather than the cladding, and they are the
                consignments most often damaged by a descent rather than by a sea voyage.
              </p>
            </div>
          </div>
        </CitySection>

        <CitySection
          id="nashik-corrosion"
          label="The second problem"
          title="Machined metal, humid destination"
        >
          <div className="max-w-3xl space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              Nashik is dry. Most of where its cargo goes is not. A bright machined surface that looked
              perfect when the case was closed can arrive bloomed with surface rust after six weeks in a
              container, and no amount of timber prevents that — it is a vapour problem, not a handling one.
            </p>
            <p>
              The answer is barrier rather than bracing:{' '}
              <Link
                href="/vacuum-packing"
                className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
              >
                aluminium barrier foil sealed around the item
              </Link>{' '}
              with desiccant sized to the enclosed volume, or VCI film and paper where the geometry is too
              complex to seal cleanly. Which one depends on the surface, the transit time and whether the
              consignee can be relied upon to open it properly.
            </p>
          </div>
        </CitySection>

        <CitySection id="nashik-faq" label="Common questions" title="Export packing in Nashik — FAQ">
          <CityFaq items={FAQ} />
        </CitySection>

        <CityCta
          heading="Send us the consignment and the container booking"
          body="Weight, dimensions, how it lifts, where it is going and when the box has to be stuffed. Say whether you want it packed at Bhiwandi or at your own plant in Nashik. We come back with a specification and a landed price, usually within one business day."
        />

        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl mt-12">
          This page covers supply into the Nashik district specifically. The method itself — case
          construction, barrier systems, ISPM-15 treatment and the standards behind them — is set out in
          full on{' '}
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
          , and compliant timber on our{' '}
          <Link
            href="/ispm-15-pallets"
            className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
          >
            ISPM-15 pallets
          </Link>{' '}
          page. Cargo out of{' '}
          <Link
            href="/export-packing-in-pune"
            className="font-bold text-slate-900 underline decoration-orange-200 underline-offset-4 hover:text-[#FF6600] hover:decoration-[#FF6600] transition-colors"
          >
            Pune
          </Link>{' '}
          has a different problem again — repeat component programmes built to a customer&rsquo;s own
          packing standard — and is covered separately.
        </p>
      </div>
    </>
  );
}

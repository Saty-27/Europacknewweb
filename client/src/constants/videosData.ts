/**
 * The video library, and the content that goes with each video.
 *
 * WHY THIS FILE EXISTS
 * Videos used to be an array inside videos/page.tsx that opened a player in
 * place. Every video therefore lived on one URL, so none of them could be found
 * on its own, and the detail in the three process videos — real temperatures,
 * film thicknesses, barrier figures, compliance numbers — existed nowhere on
 * the site as text.
 *
 * That detail is the valuable part. Search engines and AI assistants alike
 * surface pages that answer a specific question with a specific number from a
 * named source. "We use high-quality shrink film" is worth nothing; "300 micron
 * UV-stabilised polyethylene, shrunk with a flame gun at 165-230 °C" is
 * quotable, checkable and rare.
 *
 * THE RULE FOR THIS FILE
 * Every figure below comes from Europack's own process videos. Nothing is
 * rounded up, inferred from a competitor or invented to fill a table. Where the
 * video does not state something — price, lead time, load rating — the text
 * says to ask rather than guessing, exactly as the product FAQs do.
 */

export interface VideoStep {
  /** Timestamp in the source video, so a reader can check the claim. */
  time: string;
  title: string;
  body: string;
}

export interface VideoSpec {
  label: string;
  value: string;
}

export interface VideoFaq {
  q: string;
  a: string;
}

export interface VideoEntry {
  slug: string;
  youtubeId: string;
  /** H1 and card title. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** Display duration, e.g. "2:45". */
  duration: string;
  /** ISO 8601 for VideoObject.duration, e.g. "PT2M45S". */
  durationIso: string;
  uploadDate: string;
  /** One line, used on the card and as the schema description. */
  summary: string;
  /** Opening paragraph on the page. */
  intro?: string;
  /** The process, step by step. Drives the HowTo schema. */
  steps?: VideoStep[];
  specs?: VideoSpec[];
  benefits?: string[];
  faq?: VideoFaq[];
  /** The service or product page this video belongs to. */
  related?: { path: string; label: string }[];
  /**
   * Whether the page is worth indexing. A video page with a real written
   * process behind it is; one that is an embed and two sentences is not, and
   * would only add thin pages to a site that has just finished removing 92 of
   * them. Those still get a page — people can link to them — with
   * "noindex, follow" so the links they carry still pass through.
   */
  indexable: boolean;
}

export const videos: VideoEntry[] = [
  // ───────────────────────── SHRINK WRAPPING ─────────────────────────
  {
    slug: 'shrink-wrapping-process',
    youtubeId: '10on8X3Rl24',
    title: 'How Industrial Shrink Wrapping Works, Step by Step',
    metaTitle: 'Industrial Shrink Wrapping Process — Film, Temperature & ISPM-15 | Europack',
    metaDescription:
      'How heavy export cargo is shrink wrapped: 300 micron UV-stabilised film, VCI film for metal, a flame gun at 165-230 °C, desiccant and breathing vents, zipper doors for customs, and ISPM-15 heat-treated bases. Filmed on our shop floor.',
    duration: '2:45',
    durationIso: 'PT2M45S',
    uploadDate: '2026-01-15',
    summary:
      'The complete shrink wrapping workflow for heavy export cargo — film selection, flame shrinking, moisture control and export compliance.',
    intro:
      'Shrink wrapping a wind turbine blade mould is not the same job as shrink wrapping a pallet of cartons. The film is thicker, the heat is applied by hand, and the wrap has to survive weeks of sun, rain, salt air and rough handling without splitting. This is the whole process as we run it, from the shop floor to the sealed container.',
    steps: [
      {
        time: '00:12',
        title: 'Shop floor preparation and surface cleaning',
        body:
          'Every job starts with the equipment dusted, cleaned and inspected. The cargo is then lifted and repositioned so that every surface is reachable — film applied over a face nobody could get to is where a wrap fails first.',
      },
      {
        time: '00:30',
        title: 'EPE foam cushioning at every contact point',
        body:
          'EPE foam is placed at each point where the cargo will touch its base or its own structure, and fastened with nuts and bolts rather than tape so it cannot migrate in transit. Large units such as blade moulds and control panels get a final clean and inspection before any film goes on.',
      },
      {
        time: '00:46',
        title: 'Film selection — 300 micron, UV stabilised',
        body:
          'Heavy-duty polyethylene shrink film, typically 300 microns thick and UV stabilised so it survives prolonged outdoor sunlight rather than going brittle in a yard. For metal equipment we use VCI shrink film instead, which releases corrosion inhibitors inside the wrap and stops rust forming on surfaces the film never touches.',
      },
      {
        time: '01:14',
        title: 'Draping and the belly band',
        body:
          'The film is draped over the unit and anchored around the base with a strapped belly band. That anchor is what keeps the shell in place while the heat goes on.',
      },
      {
        time: '01:21',
        title: 'Hot flame shrinking at 165–230 °C',
        body:
          'A flame gun running at roughly 165 to 230 °C is passed evenly across the draped film. The polyethylene contracts onto the exact contours of the equipment and forms one continuous, seamless, sealed shell — not a wrapped parcel with seams to leak through.',
      },
      {
        time: '01:30',
        title: 'Desiccant, breathing vents and zipper doors',
        body:
          'Desiccant bags go inside the wrap to manage internal humidity, and breathing vents are installed to limit condensation. Where the cargo will need to be opened, zipper doors are fitted so customs can inspect it without cutting the shell open and destroying the protection.',
      },
      {
        time: '01:47',
        title: 'ISPM-15 compliance and cargo marking',
        body:
          'Wooden bases and skids are heat treated to ISPM-15 — a 56 °C core temperature held for at least 30 minutes — and carry the IPPC stamp. Each package is then stencilled with handling symbols, lifting points and consignment details.',
      },
      {
        time: '02:28',
        title: 'Final inspection, stacking and container loading',
        body:
          'Finished packages go onto multi-stacking stands for a last wrap inspection. Loose hardware and smaller items are boxed and stretch wrapped separately. The units are then lifted into the container, lashed and chocked so nothing shifts at sea, and the container is sealed.',
      },
    ],
    specs: [
      { label: 'Standard shrink film', value: 'Heavy-duty polyethylene, typically 300 microns, UV stabilised for long outdoor storage' },
      { label: 'Film for metal cargo', value: 'VCI shrink film, releasing corrosion inhibitors inside the wrap' },
      { label: 'Shrinking temperature', value: 'Hot flame gun at approximately 165–230 °C' },
      { label: 'Internal moisture control', value: 'Desiccant bags plus breathing vents to limit condensation' },
      { label: 'Inspection access', value: 'Zipper doors fitted so customs can open the pack without cutting it' },
      { label: 'Timber compliance', value: 'ISPM-15 heat treatment — 56 °C core for at least 30 minutes, IPPC stamped' },
      { label: 'Cushioning', value: 'EPE foam at every contact point, bolted rather than taped' },
    ],
    benefits: [
      'A waterproof, puncture-resistant shell that is also tamper evident',
      'One seamless sealed surface rather than a wrap with seams to leak through',
      'Takes less container space and less time than building a case around the same cargo',
      'The same protection whether the cargo moves by air, sea, rail or road',
    ],
    faq: [
      {
        q: 'What thickness of shrink film is used for export cargo?',
        a: 'Typically 300 microns of heavy-duty polyethylene, UV stabilised. That is several times the thickness of retail shrink film, because the wrap has to survive outdoor storage and handling rather than a trip from a warehouse to a shelf.',
      },
      {
        q: 'What temperature is shrink wrap applied at?',
        a: 'A hot flame gun at roughly 165 to 230 °C, passed evenly across the film. Even application is what matters — an uneven pass leaves thin spots that split under handling.',
      },
      {
        q: 'Does shrink wrapping stop rust on metal equipment?',
        a: 'Ordinary film does not; it only keeps water off. For metal we use VCI shrink film, which releases corrosion inhibitors into the air inside the wrap so every exposed surface is protected, including ones the film never touches. Desiccant inside the wrap controls the humidity that causes the problem in the first place.',
      },
      {
        q: 'How does customs inspect shrink-wrapped cargo without ruining the wrap?',
        a: 'Zipper doors are fitted into the shell where access will be needed. An inspector opens and closes them, and the protection is intact afterwards. Without one, an inspection means cutting the wrap and re-wrapping at the port.',
      },
      {
        q: 'Is shrink wrapping cheaper than a wooden case?',
        a: 'Usually, and it takes less container space, because the shell follows the contours of the equipment rather than enclosing a box of air around it. Where the cargo needs structural protection as well as a weather barrier, a case or a skid is still the right answer — often with the shrink wrap over it.',
      },
      {
        q: 'Can the wrapped cargo be stored outdoors?',
        a: 'Yes, that is what the UV stabilisation is for. Unstabilised film goes brittle and powders in sunlight within weeks; stabilised 300 micron film holds through prolonged outdoor storage.',
      },
      {
        q: 'Do shrink-wrapped packages still need ISPM-15?',
        a: 'The film does not, but any wooden base or skid under it does — heat treated to a 56 °C core for at least 30 minutes and IPPC stamped. That timber is what customs inspects, not the wrap.',
      },
      {
        q: 'What does shrink wrapping cost?',
        a: 'It depends on the surface area, the film grade and whether VCI, desiccant and zipper doors are needed. Send us the dimensions, the cargo metal and how long it will be in transit or stored, and we will quote against that rather than a rate per square metre that would be wrong for most jobs.',
      },
    ],
    related: [
      { path: '/shrink-wrapping', label: 'Shrink wrapping service' },
      { path: '/services/shrink-wrapping', label: 'Shrink wrapping — service overview' },
      { path: '/seaworthy-packing', label: 'Seaworthy packing' },
      { path: '/vci-film', label: 'VCI film' },
    ],
    indexable: true,
  },

  // ───────────────────────── SEAWORTHY PACKING ─────────────────────────
  {
    slug: 'seaworthy-packing-process',
    youtubeId: 'D5p830ylSVY',
    title: 'Seaworthy Export Packing: The Seven Layers of Protection',
    metaTitle: 'Seaworthy Export Packing Process — ISPM-15, VCI, Vacuum & Barrier Sealing | Europack',
    metaDescription:
      'How industrial machinery is packed for ocean freight: ISPM-15 certified timber, VCI film, vacuum packing, multi-layer waterproof barrier sealing, international stencilling, heavy-duty shrink and thermal packing, with on-site crating and loading.',
    duration: '2:20',
    durationIso: 'PT2M20S',
    uploadDate: '2026-01-15',
    summary:
      'The seven layers of seaworthy protection that take industrial machinery from the factory floor to a foreign port intact.',
    intro:
      'A container crossing an ocean is a hostile place: salt air, humidity near saturation, weeks sealed in the dark, and a deck that never stops moving. Seaworthy packing is not one product but a stack of measures, each answering a specific way cargo is lost. This is the system we build, layer by layer.',
    steps: [
      {
        time: '00:29',
        title: 'ISPM-15 certified timber',
        body:
          'Every wooden crate and pallet is ISPM-15 certified, heat treated and stamped for international customs clearance. This is the layer that stops a shipment being rejected, fumigated at the border or held at a port — problems that cost far more than the packing did.',
      },
      {
        time: '00:49',
        title: 'VCI film against corrosion',
        body:
          'Vapour Corrosion Inhibitor film releases protective compounds inside the pack and stops rust before it forms. It is specified for motors, machine parts and precision equipment facing a long humid voyage, where surface condition on arrival is inspected.',
      },
      {
        time: '01:00',
        title: 'Vacuum packing',
        body:
          'Air is extracted and the equipment is sealed inside a tight, moisture-free barrier. Removing the air removes the trapped moisture that drives oxidation on sensitive cargo.',
      },
      {
        time: '01:19',
        title: 'Waterproof barrier sealing',
        body:
          'Multi-layer barrier sheets with sealed seams block water from entering the pack. The three sources are rain at the port, sea spray on deck, and condensation inside the container itself — the last of which catches people out, because it forms inside a container that never leaked.',
      },
      {
        time: '01:28',
        title: 'International marking and stencilling',
        body:
          'Every package is marked to international standards with handling symbols, sling points, weights and destination details, so it is handled correctly by people who do not share a language with the shipper.',
      },
      {
        time: '01:39',
        title: 'Heavy-duty shrink packing',
        body:
          'Thick shrink wrap locks the load together as one mass and shields the surfaces from dust, scratches and moisture.',
      },
      {
        time: '01:48',
        title: 'Thermal packing',
        body:
          'Insulating layers protect the cargo against the temperature swings of a voyage, from scorching heat on deck to freezing conditions at the other end.',
      },
      {
        time: '01:57',
        title: 'Custom crating and on-site loading',
        body:
          'Each crate is built around the exact equipment and load tested for heavy machinery, rather than fitting the cargo into a standard box. Our crew packs, lashes and loads at the customer’s own facility — from a single motor to a full plant relocation.',
      },
    ],
    specs: [
      { label: 'Wood packaging', value: 'ISPM-15 heat treated, certified and IPPC stamped crates and pallets' },
      { label: 'Corrosion control', value: 'VCI film releasing vapour corrosion inhibitors inside the pack' },
      { label: 'Moisture control', value: 'Vacuum packing to a tight, air-free seal' },
      { label: 'Water barrier', value: 'Multi-layer barrier sheets with sealed seams' },
      { label: 'Marking', value: 'International handling symbols, sling points, weights and destination' },
      { label: 'Outer protection', value: 'Heavy-duty shrink packing plus thermal insulation layers' },
      { label: 'Crating', value: 'Custom built around the equipment and load tested for heavy machinery' },
      { label: 'Execution', value: 'Packing, lashing and container loading carried out at the customer’s site' },
    ],
    benefits: [
      'Customs rejections, fumigation delays and border holds designed out rather than risked',
      'Rust prevented on motors, machine parts and precision surfaces across a long humid voyage',
      'Rain at the port, deck spray and in-container condensation all addressed separately',
      'One partner for the whole stack, so no layer is left to somebody else to remember',
    ],
    faq: [
      {
        q: 'What is seaworthy packing?',
        a: 'Packing engineered for the specific hazards of ocean freight rather than general transport: salt air, humidity near saturation, weeks sealed in a container, and constant movement. In practice it is a stack of measures — certified timber, corrosion control, a moisture barrier, waterproof sealing, marking, outer protection and correct loading — not a single product.',
      },
      {
        q: 'Why is ISPM-15 the first thing on the list?',
        a: 'Because it is the layer that fails commercially rather than physically. Uncertified timber can see a shipment rejected, fumigated or held at the border, and the delay costs far more than the packing. Every crate and pallet we supply is heat treated, certified and stamped.',
      },
      {
        q: 'Where does the water inside a sealed container come from?',
        a: 'Condensation, mostly. A container crossing climates goes through repeated dew-point cycles, and moisture already inside it condenses on the cargo. That is why a waterproof outer barrier on its own is not enough, and why desiccant and VCI sit inside the pack.',
      },
      {
        q: 'Do I need both VCI and vacuum packing?',
        a: 'Often yes, because they work differently. Vacuum packing removes the air and the moisture in it. VCI protects the metal in whatever air remains, and keeps protecting it if the seal is ever broken. For high-value machinery on a long voyage, running both is normal.',
      },
      {
        q: 'Can you pack at our factory rather than yours?',
        a: 'Yes, and for heavy machinery it is usually the right answer — the crew packs, lashes and loads at your site, so the machine is handled once instead of twice. We scale from a single motor to a full plant relocation.',
      },
      {
        q: 'How is a seaworthy crate different from an ordinary wooden box?',
        a: 'It is built around the specific equipment and load tested for its weight, rather than being a standard box the cargo is fitted into. The difference shows up at the lifting points and the internal blocking, which is where a general-purpose box fails under a machine that shifts.',
      },
      {
        q: 'What should I send you to get a seaworthy packing quote?',
        a: 'The cargo weight and dimensions, the metal involved, the destination port and the voyage length, and whether we are packing at your plant. A photograph of the machine on the floor tells us more than a specification sheet.',
      },
      {
        q: 'Does seaworthy packing cover air and road freight too?',
        a: 'The same layers apply, but the specification changes — air freight pays for weight, so the barrier and the case get lighter, and the thermal layer matters less. Tell us the mode and we will specify for it rather than over-packing.',
      },
    ],
    related: [
      { path: '/seaworthy-packing', label: 'Seaworthy packing service' },
      { path: '/vacuum-packing', label: 'Vacuum packing' },
      { path: '/vci-film', label: 'VCI film' },
      { path: '/wooden-boxes', label: 'Wooden boxes and crates' },
    ],
    indexable: true,
  },

  // ───────────────────────── VACUUM PACKING ─────────────────────────
  {
    slug: 'vacuum-packing-process',
    youtubeId: 'GxYHV_Nxofo',
    title: 'Vacuum Barrier Packing: The Four-Layer Aluminium Laminate',
    metaTitle: 'Vacuum Barrier Packing — 4-Layer Aluminium Laminate, WVTR 0.005 g/m²/day | Europack',
    metaDescription:
      'Aluminium foil vacuum barrier packing for precision machinery: a four-layer PET / aluminium / nylon / VCI-polyethylene laminate, water vapour and oxygen transmission of 0.005 g per m² per day, desiccant to 40% RH, VCI within 30 mm of metal, 6 to 24 month protection.',
    duration: '2:15',
    durationIso: 'PT2M15S',
    uploadDate: '2026-01-15',
    summary:
      'How precision equipment is sealed inside a four-layer aluminium laminate shroud that blocks moisture, oxygen, light and salt air for up to 24 months.',
    intro:
      'On a cargo ship deck, temperatures reach 52 °C and humidity approaches 99%. The condensation that follows is what turns a delivered machine into a warranty claim. Vacuum barrier packing answers it by sealing the equipment inside an aluminium laminate shroud and then controlling what little air is left inside. Protection is specified for 6, 12, 18 or up to 24 months.',
    steps: [
      {
        time: '01:26',
        title: 'Surface cleaning and drying',
        body:
          'Every surface is cleaned and dried before any material is applied. Sealing moisture in is worse than not sealing at all, because the barrier that keeps water out also keeps it in.',
      },
      {
        time: '01:26',
        title: 'Padding every sharp edge',
        body:
          'Protrusions and sharp edges are padded so they cannot puncture or abrade the laminate during evacuation and transit. A single pinhole takes the barrier from near-zero transmission to none at all.',
      },
      {
        time: '01:35',
        title: 'Certified desiccant to 40% RH',
        body:
          'Certified desiccant is placed inside to hold internal relative humidity at or below 40% — the threshold at which corrosion stops. The quantity follows the enclosed volume and the voyage length, not the size of the part.',
      },
      {
        time: '01:44',
        title: 'VCI material within 30 mm of metal',
        body:
          'Vapour corrosion inhibitor material is positioned within 30 mm of the metal components. Further away and the vapour concentration at the surface drops below what is needed to hold the protective layer.',
      },
      {
        time: '01:44',
        title: 'Heat sealing and airtightness inspection',
        body:
          'The aluminium laminate shroud is heat sealed around the cargo and every seam is inspected for airtight integrity. The inspection is the step that makes the barrier figures mean anything.',
      },
      {
        time: '01:51',
        title: 'Humidity indicators fitted',
        body:
          'Humidity indicators are installed so the internal condition can be read on arrival without opening the pack. If protection failed in transit, the indicator says so before the machine is unwrapped and the claim becomes an argument.',
      },
      {
        time: '01:51',
        title: 'Outer case and ISPM-15 compliance',
        body:
          'The sealed package goes into a custom case, crate, skid or cradle engineered for its weight and load profile. All outer timber is ISPM-15 compliant and marked for safe handling and customs clearance.',
      },
    ],
    specs: [
      { label: 'Layer 1', value: '12 micron PET — outer surface, engineered for clear printing' },
      { label: 'Layer 2', value: '9 micron aluminium foil — the primary barrier against light, UV, water vapour, oils and oxygen' },
      { label: 'Layer 3', value: '15 micron biaxially oriented nylon — structural strength and puncture resistance' },
      { label: 'Layer 4', value: '100 micron VCI-impregnated polyethylene — the heat-seal layer, with active corrosion protection' },
      { label: 'Water vapour transmission', value: '0.005 g per square metre per day' },
      { label: 'Oxygen transmission', value: '0.005 g per square metre per day' },
      { label: 'Corrosion testing', value: 'No corrosion reported' },
      { label: 'Internal humidity target', value: '40% RH or below, held by certified desiccant' },
      { label: 'VCI placement', value: 'Within 30 mm of metal surfaces' },
      { label: 'Protection duration', value: 'Configurable for 6, 12, 18 or up to 24 months' },
      { label: 'Outer packaging', value: 'Custom case, crate, skid or cradle, ISPM-15 compliant timber' },
    ],
    benefits: [
      'Blocks moisture, oxygen, light and salt air in one sealed envelope',
      'Barrier performance stated as a measured figure rather than a claim',
      'Internal humidity held below the threshold at which corrosion stops',
      'A humidity indicator on arrival, so protection can be verified rather than assumed',
    ],
    faq: [
      {
        q: 'What is vacuum barrier packing?',
        a: 'The equipment is sealed inside a heat-sealed aluminium laminate shroud with the air drawn out, then desiccant and VCI control whatever is left inside. The laminate blocks moisture, oxygen, light and salt air; the desiccant and VCI handle the enclosed environment.',
      },
      {
        q: 'What are the four layers of the laminate?',
        a: '12 micron PET on the outside for printing, 9 micron aluminium foil as the primary barrier, 15 micron biaxially oriented nylon for puncture resistance, and 100 micron VCI-impregnated polyethylene as the heat-seal layer with active corrosion protection built in.',
      },
      {
        q: 'How good is the barrier, in numbers?',
        a: 'Water vapour and oxygen transmission are both 0.005 grams per square metre per day. Corrosion testing on the system reported no corrosion. Those figures only hold on an intact, properly sealed pack, which is why every seam is inspected.',
      },
      {
        q: 'How long does vacuum barrier packing protect for?',
        a: 'It is specified for the voyage: 6, 12, 18 or up to 24 months. The duration drives the desiccant load rather than the laminate, so tell us how long the machine will be sealed, including any storage at the far end.',
      },
      {
        q: 'Why does VCI have to sit within 30 mm of the metal?',
        a: 'The inhibitor works by maintaining a vapour concentration at the metal surface. Beyond about 30 mm that concentration falls below what is needed to hold the protective layer, so VCI placed at the edge of a large pack leaves the centre of the machine unprotected.',
      },
      {
        q: 'Why 40% relative humidity?',
        a: 'That is the threshold below which corrosion stops. Certified desiccant holds the sealed interior at or below it. Above that line, the barrier is keeping water in rather than out.',
      },
      {
        q: 'How do I know the protection held during the voyage?',
        a: 'A humidity indicator is fitted inside so the internal condition can be read on arrival before the pack is opened. If it shows the humidity rose, you know at once, and you know before the machine is unwrapped and the evidence is gone.',
      },
      {
        q: 'Does vacuum packing replace a crate?',
        a: 'No. The sealed package still goes into a case, crate, skid or cradle engineered for its weight, with ISPM-15 compliant timber. The laminate is a barrier, not structure.',
      },
      {
        q: 'What conditions is this designed for?',
        a: 'Cargo-ship deck conditions: up to 52 °C and humidity approaching 99%, with repeated condensation cycles. That combination is what causes the rust, mould and corrosion that ordinary wrapping does not stop.',
      },
      {
        q: 'What should I send to get a quote?',
        a: 'The equipment dimensions and weight, the metals involved, the voyage length including storage at the far end, and whether an outer case is needed. The enclosed volume is what sets the desiccant load, so dimensions matter more than the part’s value.',
      },
    ],
    related: [
      { path: '/vacuum-packing', label: 'Vacuum packing service' },
      { path: '/services/vacuum-packing', label: 'Vacuum packing — service overview' },
      { path: '/seaworthy-packing', label: 'Seaworthy packing' },
      { path: '/vci-film', label: 'VCI film' },
    ],
    indexable: true,
  },

  // ─────────────── Library videos: a page each, not indexed ───────────────
  // These have no written process behind them, so they get a usable page and
  // "noindex, follow" rather than adding thin pages to the index.
  {
    slug: 'europack-plywood-boxes',
    youtubeId: 'BDI5S6lmr-Y',
    title: 'Europack Plywood Boxes',
    metaTitle: 'Europack Plywood Boxes — Video',
    metaDescription: 'Industrial plywood boxes for export packaging and heavy equipment.',
    duration: '4:32',
    durationIso: 'PT4M32S',
    uploadDate: '2025-01-01',
    summary: 'High-quality industrial plywood boxes for export packaging and heavy equipment.',
    related: [
      { path: '/plywood-boxes', label: 'Plywood boxes' },
      { path: '/wooden-boxes', label: 'Wooden boxes and crates' },
    ],
    indexable: false,
  },
  {
    slug: 'europack-wooden-pallets',
    youtubeId: 'QtF8aynp2PM',
    title: 'Europack Wooden Pallets',
    metaTitle: 'Europack Wooden Pallets — Video',
    metaDescription: 'ISPM-15 compliant wooden pallets for global logistics and storage.',
    duration: '3:45',
    durationIso: 'PT3M45S',
    uploadDate: '2025-01-01',
    summary: 'Durable, ISPM-15 compliant wooden pallets designed for global logistics and storage.',
    related: [
      { path: '/wooden-pallets', label: 'Wooden pallets' },
      { path: '/four-way-pallet', label: 'Four-way pallets' },
    ],
    indexable: false,
  },
  {
    slug: 'pallets-buying-guide',
    youtubeId: '1xEEsgImnvA',
    title: 'Pallets Buying Guide',
    metaTitle: 'Pallets Buying Guide — Video',
    metaDescription: 'How to choose the right pallet for your industrial requirement.',
    duration: '5:10',
    durationIso: 'PT5M10S',
    uploadDate: '2025-01-01',
    summary: 'A guide to choosing the right pallet for your industrial requirements.',
    related: [
      { path: '/wooden-pallets', label: 'Wooden pallets' },
      { path: '/plastic-pallets', label: 'Plastic pallets' },
      { path: '/metal-pallets', label: 'Metal pallets' },
    ],
    indexable: false,
  },
  {
    slug: 'europack-introduction',
    youtubeId: 'xGLzD-Rl-j4',
    title: 'Europack Introduction Video',
    metaTitle: 'Europack Introduction — Video',
    metaDescription: 'An introduction to Europack industrial packaging and logistics.',
    duration: '1:20',
    durationIso: 'PT1M20S',
    uploadDate: '2025-01-01',
    summary: "Introduction to Europack's industrial packaging and logistics solutions.",
    related: [{ path: '/about', label: 'About Europack' }],
    indexable: false,
  },
  {
    slug: 'europack-shuttering-plywood',
    youtubeId: 'ZVik4Qk0Y6Y',
    title: 'Europack Shuttering Plywood',
    metaTitle: 'Europack Shuttering Plywood — Video',
    metaDescription: 'Shuttering plywood for construction and industrial infrastructure.',
    duration: '2:55',
    durationIso: 'PT2M55S',
    uploadDate: '2025-01-01',
    summary: 'Premium grade shuttering plywood for construction and industrial infrastructure.',
    related: [{ path: '/plywood-wood-material', label: 'Plywood and timber' }],
    indexable: false,
  },
  {
    slug: 'europack-capsule-bunk-bed',
    youtubeId: '2Ah9304AH80',
    title: 'Europack Capsule Bunk Bed',
    metaTitle: 'Europack Capsule Bunk Bed — Video',
    metaDescription: 'Capsule bunk beds for worker accommodation and industrial housing.',
    duration: '4:30',
    durationIso: 'PT4M30S',
    uploadDate: '2025-01-01',
    summary: 'Capsule bunk bed solutions for worker accommodation and industrial housing.',
    related: [{ path: '/contact', label: 'Enquire' }],
    indexable: false,
  },
];

export function getVideo(slug: string): VideoEntry | undefined {
  return videos.find((v) => v.slug === slug);
}

export function getIndexableVideos(): VideoEntry[] {
  return videos.filter((v) => v.indexable);
}

export function videoThumbnail(v: VideoEntry): string {
  return `https://img.youtube.com/vi/${v.youtubeId}/maxresdefault.jpg`;
}

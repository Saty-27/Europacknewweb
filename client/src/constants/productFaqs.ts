/**
 * Hand-written, product-specific FAQs for the pages that are actually indexed.
 *
 * WHY THIS FILE EXISTS, AND THE RULE IT KEEPS
 *
 * generateProductContent() gives every catalog page the same eight questions with
 * the product name substituted in. That is fine as a floor and useless as a
 * differentiator: measured on the live pages, any two catalog pages in the same
 * category already shared 85-90% of their body copy, and eight more shared
 * questions would have made that worse, not better.
 *
 * So the entries here REPLACE most of the generated set rather than adding to it
 * (see PRODUCT_FAQ_TAIL in productContentGenerator.ts — only four genuinely
 * generic questions survive). The shared portion of these pages goes DOWN while
 * the useful portion goes up.
 *
 * THE RULE: every answer below is traceable to data already in this repo —
 * productsData's `spec` tables, the certifications, the real addresses and the
 * delivery footprint in AreasWeServe. No figure is invented. Commits c555d4f and
 * 1e690ac removed fabricated load numbers, fake case-study savings and claims the
 * repo could not support; nothing here reintroduces any of that. If a question
 * cannot be answered from real data, it is not asked.
 *
 * NOT a template multiplied across products. The CP pages look similar because
 * buyers genuinely search "cp3 pallet size" — but each answer carries that
 * pallet's own dimensions, its own deck construction and its own reason for
 * existing in the series, because those genuinely differ. Where two products
 * differ only in name, they do not get an entry.
 */

export interface ProductFaq {
  q: string;
  a: string;
}

/** CP-series facts, straight from each product's `spec` in productsData. */
const CP = {
  cp1: { size: '1000 × 1200 mm', deck: 'a peripheral deck built to stack', use: 'bagged chemical goods' },
  cp2: { size: '800 × 1200 mm', deck: 'the Euro-pallet footprint in a more robust build', use: 'general chemical-industry handling on a Euro footprint' },
  cp3: { size: '1140 × 1140 mm', deck: 'a container-optimised, stable loading base', use: 'drummed goods and container loads' },
  cp4: { size: '1140 × 1140 mm', deck: 'a peripheral deck with smooth decking and no sharp edges', use: 'bagged goods that would snag or tear on a rough deck' },
  cp5: { size: '760 × 1140 mm', deck: 'the standard CP design in a small format', use: 'small-format bags' },
  cp6: { size: '1200 × 1000 mm', deck: 'a double-deck design', use: 'high stack loading' },
  cp7: { size: '1300 × 1100 mm', deck: 'an extra-wide base', use: 'oversized bags that overhang a standard footprint' },
  cp8: { size: '1140 × 1140 mm', deck: 'a solid perimeter drilled for drum discharge', use: 'drum discharge, where liquid has to leave the drum while it sits on the pallet' },
  cp9: { size: '1140 × 1140 mm', deck: 'a full peripheral base', use: 'international export and stacked loads' },
} as const;

function cpFaqs(key: keyof typeof CP, label: string): ProductFaq[] {
  const me = CP[key];
  return [
    {
      q: `What size is a ${label} pallet?`,
      a: `${me.size}. The CP series is a fixed dimensional standard agreed across the European chemical industry, so a ${label} is the same footprint from any compliant maker — that is the point of ordering by CP number rather than by description.`,
    },
    {
      q: `What is a ${label} pallet used for?`,
      a: `${me.use.charAt(0).toUpperCase() + me.use.slice(1)}. It carries ${me.deck}, which is what separates it from the other CP numbers at a similar size.`,
    },
    {
      q: `How is ${label} different from the other CP pallets?`,
      a: `Footprint and deck. ${label} is ${me.size} with ${me.deck}. Several CP numbers share the 1140 × 1140 mm footprint and differ only in decking — CP3 is container-optimised, CP4 has smooth decking for bags, CP8 is drilled for drum discharge and CP9 has a full peripheral base. If your consignee has specified a CP number, order that number rather than matching the dimensions.`,
    },
    {
      q: `Is the ${label} pallet ISPM-15 certified?`,
      a: `Yes. It is heat-treated at 56 °C and carries the IPPC / ISPM-15 stamp, so it clears phytosanitary inspection as solid wood packaging. Treatment records go out with the consignment — paperwork arriving after the cargo is what actually holds a shipment at a checkpoint.`,
    },
    {
      q: `What timber is a ${label} pallet made from?`,
      a: `Heat-treated pine or hardwood. Which one depends on the load and how long the pallet is in transit; pine is the usual choice for single-trip export and hardwood where the pallet is carrying dense weight or coming back.`,
    },
    {
      q: `Who specifies which CP pallet to use?`,
      a: `Usually your customer or their plant, not you. Chemical consignees standardise their intake on a CP number so that bags and drums land the same way every time. If nobody has specified one, tell us the package type, the weight and how it stacks and we will suggest the CP number that fits.`,
    },
    {
      q: `Do you supply ${label} pallets to the Gujarat chemical belt?`,
      a: `Yes. CP formats are the common specification across Makarpura, Nandesari, Savli, Halol, Padra, Por and Ranoli, and bulk orders for the GIDC estates can be consolidated so one delivery covers a production run. We also supply the Maharashtra belt and deliver direct to JNPT.`,
    },
  ];
}

export const PRODUCT_FAQS: Record<string, ProductFaq[]> = {
  // ── CP series ──────────────────────────────────────────────────────────────
  'cp1-pallets': cpFaqs('cp1', 'CP1'),
  'cp2-pallets': cpFaqs('cp2', 'CP2'),
  'cp3-pallets': cpFaqs('cp3', 'CP3'),
  'cp4-pallets': cpFaqs('cp4', 'CP4'),
  'cp5-pallets': cpFaqs('cp5', 'CP5'),
  'cp6-pallets': cpFaqs('cp6', 'CP6'),
  'cp7-pallets': cpFaqs('cp7', 'CP7'),
  'cp8-pallets': cpFaqs('cp8', 'CP8'),
  'cp9-pallets': cpFaqs('cp9', 'CP9'),
  // ── Wooden pallets, by entry type and timber ───────────────────────────────
  'euro-pallets': [
    { q: 'What size is a Euro pallet?',
      a: '1200 × 800 mm. That is the EPAL standard footprint, and it is the reason the Euro pallet exists — it fits European racking, trucks and handling equipment that are all built around the same number.' },
    { q: 'What load will a Euro pallet take?',
      a: 'The dynamic load rating is 1,500 kg — that is the weight it will carry while being moved by forklift or pallet truck. Static load, sitting still in a rack, is higher and depends on how the rack supports it. Send us the load and how it sits and we will confirm against your racking.' },
    { q: 'Are your Euro pallets EPAL certified?',
      a: 'Yes, EPAL certified and ISPM-15 / IPPC stamped. EPAL governs the construction and the footprint; ISPM-15 governs the heat treatment that lets it cross a border. A pallet needs both to move as a Euro pallet internationally.' },
    { q: 'What is the difference between a Euro pallet and a CP2 pallet?',
      a: 'They share the 800 × 1200 mm footprint. The Euro pallet is the EPAL-certified general standard; CP2 is the chemical industry’s variant of the same footprint in a more robust build. If your consignee asked for CP2, a Euro pallet is not a substitute even though it measures the same.' },
    { q: 'Can a Euro pallet be entered from all four sides?',
      a: 'Yes. Ours are four-way entry, so a forklift or pallet truck can pick it up from any side. That matters most in a container or a tight warehouse aisle where you cannot choose your approach.' },
    { q: 'Do you supply Euro pallets in bulk?',
      a: 'Yes, and it is the normal order. Because the footprint is standardised we hold the configuration rather than engineering it per order, which is why Euro pallets usually run at the quick end of our 3–10 working day window.' },
    { q: 'What timber are your Euro pallets built from?',
      a: 'Heat-treated pine or hardwood. Pine is the usual choice for single-trip export; hardwood where the pallet is in a returnable loop or carrying dense weight across many cycles.' },
  ],

  'four-way-pallet': [
    { q: 'What is a four-way pallet?',
      a: 'A pallet a forklift or pallet truck can enter from all four sides, rather than only two. Ours use a reinforced block design, which is what creates the openings on the short sides without weakening the base.' },
    { q: 'When is a four-way pallet worth the extra cost over two-way?',
      a: 'When the pallet will be handled by people who cannot choose their approach — container stuffing, tight warehouse aisles, high-turnover picking. If the pallet is loaded once, racked longitudinally and never turned, a two-way pallet does the same job for less.' },
    { q: 'What load will a four-way pallet carry?',
      a: 'It depends on the block spacing, the deck thickness and the timber, so there is no single catalogue figure. Send us the cargo weight and how it sits on the deck and we will specify to it — this is a design question, not a selection from a list.' },
    { q: 'What timber do you use for four-way pallets?',
      a: 'Pine or rubberwood. Rubberwood is denser and holds a nail better under repeated handling, which suits a pallet that is going to be picked up from several directions over its life.' },
    { q: 'Are four-way pallets ISPM-15 certified for export?',
      a: 'Yes. Heat-treated at 56 °C and stamped IPPC / ISPM-15, and built to ISO 9001:2015 and BIS IS:1276. The treatment certificate ships with the consignment.' },
    { q: 'Can I get four-way pallets in a custom size?',
      a: 'Yes, and it is the normal case rather than a special order. Give us the cargo footprint, weight, stacking pattern and forklift type and the pallet is built to those rather than to a standard you then have to work around.' },
    { q: 'What is the difference between block and stringer construction?',
      a: 'Stringer pallets use long runners, which is why they are usually two-way. Block pallets sit on nine blocks, leaving openings on all four sides. Four-way entry is a consequence of block construction, not an option added to a stringer pallet.' },
  ],

  'two-way-pallet': [
    { q: 'What is a two-way pallet?',
      a: 'A pallet with forklift openings on two opposite sides only, running longitudinally. Ours are dual loading direction, so the load can be built either way along that axis.' },
    { q: 'Why choose a two-way pallet over a four-way?',
      a: 'Cost and static strength. Without openings cut into the short sides the runners stay continuous, which suits warehouse racking and high static-load storage. If your handling is predictable and the pallet sits in a rack, two-way is the more efficient choice.' },
    { q: 'What is the maximum static load for a two-way pallet?',
      a: 'It depends on runner depth, deck board thickness and timber, so we do not publish a single number that would be wrong for most orders. Tell us the weight, how it is distributed and whether it is racked or floor-stacked, and we will specify to that.' },
    { q: 'Can a two-way pallet be used for export?',
      a: 'Yes. It is heat-treated at 56 °C and carries the IPPC / ISPM-15 stamp, and is built to ISO 9001:2015 and BIS IS:1276. The limitation is handling, not compliance — make sure the consignee can approach it on the right axis.' },
    { q: 'What timber are two-way pallets made from?',
      a: 'Pine or hardwood. Hardwood where the pallet is carrying dense static weight in a rack; pine where it is a single-trip export pallet.' },
    { q: 'Can you convert our two-way spec to four-way?',
      a: 'Yes, but it is a redesign rather than a modification — four-way entry needs block construction, not notches cut into existing runners. Send us the current drawing and the handling problem you are hitting and we will quote both.' },
  ],

  'hardwood-pallet': [
    { q: 'What makes a hardwood pallet different from a pine pallet?',
      a: 'Density. Ours use dense jungle wood, which holds a fastener under repeated load far better than softwood. That is why they are specified for heavy machinery and capital equipment rather than general unitisation.' },
    { q: 'How are hardwood pallets fastened?',
      a: 'Screw-nail fastened rather than plain nailed. Under a dense, shifting load a plain nail works loose; a screw-nail resists withdrawal, which is the failure mode that actually matters on a heavy pallet.' },
    { q: 'What load will a hardwood pallet take?',
      a: 'Hardwood is specified where the load exceeds what softwood will carry, but the figure depends on section sizes and bearer spacing. Send us the weight, the footprint and the lifting points and we will engineer to it. We will not quote a number before we know the load.' },
    { q: 'Are hardwood pallets suitable for export?',
      a: 'Yes. Heat-treated at 56 °C, IPPC / ISPM-15 stamped, built to ISO 9001:2015 and BIS IS:1276. Low moisture content matters as much as the stamp on a long sea voyage — it is what stops the timber warping and splitting in transit.' },
    { q: 'Why does moisture content matter on a hardwood pallet?',
      a: 'A dense timber holds more water, and water leaving the wood mid-voyage is what causes warping, splitting and mould under a load that cannot move. Ours are supplied at low moisture content for that reason.' },
    { q: 'Should I use a hardwood pallet or a wooden skid for heavy machinery?',
      a: 'A pallet if the machine sits on a deck and is handled by forklift; a skid if it needs a bearer base for crane lifting or is going into a crate. Tell us the weight, the lifting method and whether it will be boxed and we will tell you which.' },
  ],

  'plywood-pallet': [
    { q: 'Are plywood pallets exempt from ISPM-15?',
      a: 'Yes. Plywood is a processed wood product, so it falls outside ISPM-15 and needs no heat treatment or IPPC stamp. For an exporter that removes the treatment step and the certificate from the critical path entirely.' },
    { q: 'Why choose a plywood pallet over solid wood?',
      a: 'A smooth, splinter-free loading face. Solid timber sheds splinters and dust, which is unacceptable for pharmaceutical and hygiene-sensitive cargo. Plywood gives a continuous surface instead.' },
    { q: 'Are plywood pallets suitable for cleanroom or pharma use?',
      a: 'They are the usual choice for hygiene-sensitive cargo for exactly that reason — no splintering, no loose fibre, and a face that can be wiped. Tell us the cleanliness standard you work to and we will confirm the grade against it.' },
    { q: 'Do plywood pallets still need a phytosanitary certificate?',
      a: 'No. Being ISPM-15 exempt, they do not carry the IPPC mark and do not require treatment documentation as wood packaging. If your consignee’s paperwork asks for an ISPM-15 stamp, tell them the pallet is plywood — the exemption is the answer, not a missing stamp.' },
    { q: 'What quality standard do your plywood pallets meet?',
      a: 'ISO 9001:2015 production, with ISPM-15 exemption on the material. The structural specification is set per order against your load.' },
    { q: 'Can plywood pallets be reused?',
      a: 'Yes, and the smooth face survives repeated handling better than sawn timber. Whether it is the right economics depends on whether the pallet comes back — ask us about collar or collapsible systems if it does.' },
  ],

  // ── Reusable and moulded systems ───────────────────────────────────────────
  'reusable-collar': [
    { q: 'What is a pallet collar?',
      a: 'A hinged wooden frame that sits on a pallet and turns it into a box. Stack more collars and the box gets taller; fold them flat and the whole system returns in a fraction of the space.' },
    { q: 'How does a collar box save money over a wooden crate?',
      a: 'It collapses. A crate goes out full and comes back as volume you pay to ship, or as waste. Collars fold, so the return leg costs a fraction, and the same collars take a different height of load next time.' },
    { q: 'Can I change the height of a collar box?',
      a: 'Yes, that is the point of the system — height is scalable by collar count rather than fixed at manufacture. One pallet and a stack of collars covers several load heights.' },
    { q: 'Are pallet collars ISPM-15 certified?',
      a: 'Yes. Heat-treated at 56 °C with the IPPC / ISPM-15 stamp, to ISO 9001:2015 and BIS IS:1276 — so the whole assembly is export-legal, not just the pallet under it.' },
    { q: 'What are collar boxes used for?',
      a: 'Returnable and reusable box systems, typically in a closed loop between two known plants. They are strongest where the same route runs repeatedly and the empties come back.' },
    { q: 'Do the collars fit our existing pallets?',
      a: 'They fit the footprint they are built for, so tell us your pallet size. If you are already standardised on a Euro or CP footprint, the collars are built to match it.' },
  ],

  'collapsible-reusable': [
    { q: 'How do collapsible pallet boxes fold?',
      a: 'The structure folds flat with zero-tool assembly — no fasteners to remove, no parts to lose. One person can collapse it and stack it, which is what makes the return leg practical.' },
    { q: 'What are collapsible pallet boxes made from?',
      a: 'A pine and metal mix — timber for the panels, metal for the hinge and corner hardware that takes the wear of repeated folding. That is where a timber-only box fails first.' },
    { q: 'Are they export legal?',
      a: 'Yes. The timber is heat-treated at 56 °C and carries the IPPC / ISPM-15 stamp, to ISO 9001:2015 and BIS IS:1276.' },
    { q: 'When does a collapsible box make economic sense?',
      a: 'In closed-loop logistics, where the box returns to you. The purchase cost is higher than a one-trip crate and it pays back over cycles, so the question is how many trips the route actually generates — tell us and we will work it through with you.' },
    { q: 'How is a collapsible box different from a collar system?',
      a: 'A collar system builds height by stacking separate frames on a pallet. A collapsible box is one assembly that folds. Collars are more flexible on height; a folding box is faster to put up and take down.' },
    { q: 'Do you supply them for returnable automotive loops?',
      a: 'Yes — closed-loop reusable logistics is the use they are designed for. Send us the component, the cycle count and the route and we will specify against it.' },
  ],

  'molded-pallets': [
    { q: 'What is a moulded pallet?',
      a: 'A one-piece pallet pressed from recycled wood fibre under heat — no nails, no screws, no joints. There is nothing in it to work loose, and nothing protruding to snag a bag.' },
    { q: 'Are moulded pallets ISPM-15 exempt?',
      a: 'Yes. The heat-moulding process itself takes it outside ISPM-15, so there is no separate treatment step and no IPPC stamp required. For export that removes a certificate from your paperwork.' },
    { q: 'Why are moulded pallets nestable, and does it matter?',
      a: 'They stack into each other like trays, so a shipment of empties takes a fraction of the volume of the same count in solid pallets. If you are paying to position empty pallets, that is the saving.' },
    { q: 'What are moulded pallets made from?',
      a: 'Recycled wood fibre. It is a genuine recycled-content product, which is increasingly what a European or Japanese consignee asks about in a packaging questionnaire.' },
    { q: 'What load suits a moulded pallet?',
      a: 'They are built for nestable export and return logistics rather than heavy capital equipment. Tell us the weight and how it sits and we will say whether moulded fibre is right or whether you need a timber pallet.' },
    { q: 'What is the difference between moulded and press wood pallets?',
      a: 'They are the same family — both heat-moulded fibre, both nestable, both ISPM-15 exempt. Our press wood version is specified as 100% bio-material with rounded corners and carries ECO certification as well.' },
  ],

  'press-wood-pallet': [
    { q: 'What is a press wood pallet?',
      a: 'A pallet heat-moulded from wood fibre into one nestable piece with rounded corners. No fasteners, no sharp edges, and nothing in the structure to come apart.' },
    { q: 'Is a press wood pallet ISPM-15 exempt?',
      a: 'Yes. The moulding process satisfies the requirement, so no heat treatment and no IPPC stamp are needed for export. That also means no treatment certificate to chase.' },
    { q: 'Are press wood pallets environmentally certified?',
      a: 'They are specified as 100% bio-material and carry ECO certification alongside ISO 9001:2015 production. If your customer runs a packaging sustainability questionnaire, this is the pallet that answers it.' },
    { q: 'How much space do nestable pallets save on the return leg?',
      a: 'They nest into each other rather than stacking flat, so a given volume of empties carries several times the pallet count. The exact ratio depends on the profile — ask us for the figure on the size you are considering.' },
    { q: 'What are press wood pallets used for?',
      a: 'Space-saving export and FMCG logistics, where volume on the empty leg and a clean, splinter-free deck both matter.' },
    { q: 'Do they have rounded corners for a reason?',
      a: 'Yes. A moulded radius does not snag shrink film, tear a bag or catch a hand, which is the common complaint about a sawn timber corner in a fast-moving FMCG line.' },
  ],

  // ── Timber ────────────────────────────────────────────────────────────────
  'nz-pine': [
    { q: 'What is NZ pine and why is it used for pallets?',
      a: 'Radiata pine grown in New Zealand — a plantation softwood with consistent, predictable grain. That consistency is why it is the default export pallet timber: a pallet built from it behaves the same way every time.' },
    { q: 'Is NZ pine kiln dried?',
      a: 'Yes, kiln dried (KD). Drying before the pallet is built is what stops the timber moving once the load is on it — warping, splitting and mould are all moisture leaving the wood at the wrong moment.' },
    { q: 'Is NZ pine strong enough for export pallets?',
      a: 'It is the standard pallet timber for export packing and carries the great majority of general cargo. Where the load is dense metal or capital equipment, we move to hardwood instead — tell us the weight and we will say which.' },
    { q: 'Does NZ pine still need ISPM-15 treatment?',
      a: 'Kiln drying and ISPM-15 heat treatment are different processes. KD controls moisture; ISPM-15 requires 56 °C for the specified period and the IPPC stamp. A pallet for export gets the ISPM-15 treatment regardless of whether the timber arrived kiln dried.' },
    { q: 'Do you supply NZ pine as timber rather than finished pallets?',
      a: 'Yes, we supply industrial timber as well as finished packaging. Tell us the sections and volume you need.' },
    { q: 'Why choose NZ pine over local softwood?',
      a: 'Consistency and documentation. Plantation radiata arrives graded and kiln dried with a known provenance, which matters when a consignee audits the packaging as well as the goods.' },
  ],

  'jungle-wood': [
    { q: 'What is jungle wood?',
      a: 'Local native hardwood, used where density is the requirement. It is the counterpart to pine in our range — heavier, harder, and specified when a softwood pallet would not take the load.' },
    { q: 'What is jungle wood used for in packaging?',
      a: 'Heavy skid bases and high static-load pallets — the parts that sit under capital equipment and dense metal, where the timber is carrying concentrated weight rather than spreading a general load.' },
    { q: 'Is jungle wood kiln dried?',
      a: 'Yes. A dense timber holds more moisture, so drying matters more rather than less — undried hardwood under a heavy load on a long voyage is how splitting and warping happen.' },
    { q: 'Jungle wood or NZ pine — how do I choose?',
      a: 'By load and by journey. Pine for general export unitisation; jungle wood where the weight is concentrated, the pallet is racked under high static load, or it is going back into service repeatedly. Send us the weight and the handling and we will specify.' },
    { q: 'Does jungle wood need ISPM-15 treatment for export?',
      a: 'Yes, like any solid wood packaging. It is heat-treated at 56 °C and stamped IPPC / ISPM-15 when it goes into export packing.' },
    { q: 'Do you supply jungle wood as sawn timber?',
      a: 'Yes, alongside finished pallets and skids. Tell us the sections and quantities.' },
  ],

  // ── VCI ───────────────────────────────────────────────────────────────────
  'vci-paper': [
    { q: 'How does VCI paper actually stop rust?',
      a: 'The paper carries a corrosion inhibitor that vaporises inside the package and settles as an invisible molecular layer on every exposed metal surface, including ones the paper never touches. It is not a barrier coating — it works in the air around the part.' },
    { q: 'How long does VCI paper protect for?',
      a: 'Protection lasts while the package stays closed and the vapour stays contained; opening it repeatedly vents the inhibitor. For a sea voyage, tell us the route and duration and we will specify the grade and the wrapping method together — the paper alone is only half the answer.' },
    { q: 'Does VCI paper leave a residue on the part?',
      a: 'No. It leaves no residue, which is why it is specified for machined parts that go straight to assembly. There is no degreasing step on arrival and no oil to dispose of.' },
    { q: 'Which metals does VCI paper protect?',
      a: 'Ours is a multimetal grade, so it covers ferrous and non-ferrous together. That matters on an assembly with mixed metals, where a ferrous-only inhibitor can leave the aluminium or copper unprotected.' },
    { q: 'Is VCI paper recyclable?',
      a: 'It is an eco-friendly kraft base, so it disposes of like paper rather than as a coated composite. For a consignee running a packaging waste audit that is usually the deciding factor against an oiled wrap.' },
    { q: 'VCI paper or VCI film — which should I use?',
      a: 'Paper where the part needs to breathe, where you want a wrap that conforms to an awkward shape, and where no residue is critical. Film where you need to see the part without opening it, or where the pack is being heat sealed. Many export packs use both.' },
    { q: 'Can VCI paper be used inside a wooden export box?',
      a: 'Yes, and that is the normal combination for machinery — VCI paper against the metal, desiccant in the void, and a sealed liner inside an ISPM-15 box. We build the whole assembly rather than supplying the paper alone.' },
  ],

  'vci-film': [
    { q: 'What is VCI film?',
      a: 'Polyethylene film with the corrosion inhibitor built into the resin rather than coated on. The inhibitor vaporises inside the sealed pack and protects every metal surface in the enclosed air, not just where the film makes contact.' },
    { q: 'Do I still need to oil parts wrapped in VCI film?',
      a: 'No. No oiling is required, which removes both the application step and the degreasing step at the other end. For automotive parts going straight onto a line, that is usually the whole reason for choosing it.' },
    { q: 'Why is VCI film tinted blue or yellow?',
      a: 'The tint identifies it as inhibited film so nobody on the shop floor mistakes it for ordinary polythene and wraps a part in the wrong material. It stays transparent enough to inspect the part without opening the pack.' },
    { q: 'Can VCI film be heat sealed?',
      a: 'Yes, it has hermetic sealing capability. A sealed pack is what keeps the inhibitor vapour where it is needed — an open or loosely taped wrap vents it and the protection goes with it.' },
    { q: 'Is VCI film suitable for automotive components?',
      a: 'It is an automotive-grade film and that is its main use — machined and pressed components, often in returnable crates, where surface condition on arrival is inspected.' },
    { q: 'VCI film or VCI poly bags?',
      a: 'Film where you are wrapping to shape, lining a crate or covering a large assembly; bags where the part fits a standard size and you want a quick seal. Tell us the part and the quantity and we will say which is cheaper to run.' },
    { q: 'Can VCI film be combined with vacuum packing?',
      a: 'Yes — our multilayer laminated VCI with nylon is built for exactly that, combining vacuum sealing with an active VCI barrier for long-duration machinery export. Ask us about it if the voyage is long or the cargo is high value.' },
  ],
};

/** The hand-written FAQs for a flat slug, or an empty list. */
export function getProductFaqs(slug: string): ProductFaq[] {
  return PRODUCT_FAQS[slug] ?? [];
}

/**
 * Extra FAQs for the category landing pages, appended to the set already written
 * in categoryLandingPages.ts (which runs 5-6 each and covers the technical side
 * well). These are the BUYER-side questions the technical set does not answer:
 * how to order, what decides the price, what to send with an enquiry, how this
 * category compares with the obvious alternative, and whether Europack can
 * actually do the job at the scale being asked about.
 *
 * Same rule as PRODUCT_FAQS: grounded in what the repo already states. Where a
 * real answer would be a price or a lead time we do not hold, the answer says
 * what the enquiry needs instead of inventing a figure.
 */
const ORDER_HOW = 'Send us the cargo, not a product code: weight, dimensions, how it stacks, the transport mode and the destination. A photograph of the load helps more than a specification sheet. We quote against that, and our packaging engineers will tell you if a cheaper format does the same job.';

export const CATEGORY_EXTRA_FAQS: Record<string, ProductFaq[]> = {
  'metal-pallets': [
    { q: 'How do I order metal pallets from Europack?', a: ORDER_HOW + ' For metal specifically, tell us whether the pallet is racked, washed down or craned — those three decide the construction more than the footprint does.' },
    { q: 'What decides the price of a metal pallet?', a: 'Material and construction, not size. Hot-dip galvanized steel, powder-coated mild steel and 6061-T6 aluminium sit at different price points, and reinforcement for crane lifting or ASRS tolerances adds to all three. A pallet that returns hundreds of times is usually costed per cycle rather than per unit.' },
    { q: 'Are metal pallets cheaper than wooden pallets over time?', a: 'Per unit, no. Over a closed loop, often yes — a metal pallet that returns hundreds of times replaces many one-trip timber pallets and removes the heat treatment step each time. The crossover depends on how reliably your pallets come back; tell us the route and we will work it through.' },
    { q: 'Can you supply metal pallets in small quantities?', a: 'Yes. Quantity affects the price rather than whether we will take the order. Tell us what you actually need rather than rounding up to a number you think we require.' },
    { q: 'Do you supply metal pallets outside Mumbai and Vadodara?', a: 'Yes. Those are our two plant locations; supply runs across the Mumbai metropolitan region, Navi Mumbai, Thane, Bhiwandi, Pune, the Gujarat GIDC belt, Jamshedpur and Hosur, with direct delivery to JNPT and the other major ports.' },
    { q: 'Can we trial a few pallets before committing to a standard?', a: 'That is the sensible way to adopt one. Changing a plant over to a new pallet standard affects racking, handling and the consignee at the other end, so a sample run on one line first is normal. Ask for it when you enquire.' },
  ],
  'paper-pallets': [
    { q: 'How do I order paper pallets?', a: ORDER_HOW + ' For paper, the critical numbers are the load weight, whether the journey is one-way, and whether the pallet will ever be exposed to damp.' },
    { q: 'What makes paper pallets cheaper to ship than timber?', a: 'Chargeable weight. On air freight every kilogram of packaging is paid for twice — once as material and once as freight — and a honeycomb paper deck carries a genuine compressive load at a fraction of timber weight. The saving is in the airway bill, not the pallet price.' },
    { q: 'Are paper pallets strong enough for my load?', a: 'The honeycomb variant carries real compressive load; the kraft-core and disposable variants are lighter duty. Send us the weight and how it is distributed and we will tell you which variant applies, or say plainly if timber is the right answer instead.' },
    { q: 'Can I use paper pallets for sea freight?', a: 'They are engineered for air freight and one-way dry cargo. A container crossing the equator goes through repeated dew-point cycles and a paper deck is not the right specification for that unless the load is sealed and the pallet stays dry. Tell us the route before you standardise.' },
    { q: 'Do paper pallets need any export paperwork?', a: 'No ISPM-15 treatment certificate, because they are not solid wood packaging material. That removes both the treatment step and the certificate from your export process.' },
    { q: 'What quantity do you supply paper pallets in?', a: 'From trial quantities to production volume. Because these are a standard-format product rather than an engineered one, repeat orders run quickly — tell us your monthly consumption and we will quote against that rather than a one-off.' },
  ],
  'plastic-pallets': [
    { q: 'How do I choose and order the right plastic pallet?', a: ORDER_HOW + ' For plastic, the deciding questions are whether the pallet is washed down, whether it goes into racking, and whether it comes back to you.' },
    { q: 'What makes one plastic pallet more expensive than another?', a: 'The moulding method and the resin. Injection moulding gives consistent weight and precision for pharma-certified handling; rotational moulding gives a seamless impact-resistant body. Virgin HDPE costs more than recycled and is what food and pharma usually require. Tell us the audit standard you work to and the choice narrows itself.' },
    { q: 'Are plastic pallets worth it compared with wood?', a: 'In a closed loop with a hygiene audit, almost always — no nails, no splinters, no pathogen risk, washable between cycles, and no ISPM-15 treatment. For one-way export of general cargo, timber is usually still the economic answer. The question is whether the pallet returns.' },
    { q: 'Can you supply food-grade plastic pallets?', a: 'Yes, food-grade and chemical-resistant options are part of the range. Tell us which standard your auditor applies and we will confirm the resin and the design against it rather than claiming a blanket approval.' },
    { q: 'Do you stock plastic pallets or make them to order?', a: 'Standard formats move faster than engineered ones. Send us the footprint and quantity and we will tell you the realistic lead time for that specification rather than quoting a generic window.' },
    { q: 'Can plastic pallets be used in automated racking?', a: 'Rackable designs are built for it, but automated systems have tolerances a general-purpose pallet will not meet. Send us the ASRS specification and we will match the pallet to it.' },
  ],
  'pressed-wood-pallets': [
    { q: 'How do I order moulded pressed-wood pallets?', a: ORDER_HOW + ' For moulded fibre the key questions are the load weight, whether you need the pallets to nest for return, and whether your customer audits packaging sustainability.' },
    { q: 'What is the real saving from nestable pallets?', a: 'Floor space and return freight. Nested empties occupy a fraction of the volume of the same count in solid pallets, so you pay to position far fewer loads. If you currently ship or store empty pallets, that is where the money is.' },
    { q: 'Are moulded pallets cheaper than timber pallets?', a: 'Not necessarily per unit. They win on export paperwork — ISPM-15 exempt, so no treatment step and no certificate — and on the empty leg. For a single local delivery, timber is usually cheaper.' },
    { q: 'Will a moulded pallet satisfy a sustainability questionnaire?', a: 'The press-wood variant is specified as 100% bio-material with ECO certification, and the fibre is recycled. That is usually what a European or Japanese consignee is asking about. Send us the questionnaire and we will answer it against the actual specification.' },
    { q: 'Can moulded pallets take heavy machinery?', a: 'No — they are built for nestable export and return logistics, not capital equipment. For machinery you want a hardwood pallet or an engineered skid. Tell us the weight and we will point you at the right one.' },
    { q: 'What quantity do you supply?', a: 'Moulded pallets come from tooling, so quantity affects price more sharply than on a sawn timber pallet. Tell us your annual volume as well as the first order and we will quote both.' },
  ],
  'wooden-skids': [
    { q: 'How do I order a wooden skid for a machine?', a: 'Send us the machine drawing if you have one, and the weight, bearing points, lifting method and whether it will be enclosed. A skid is engineered to a specific load path, so a drawing gets you a real answer where a size does not.' },
    { q: 'What decides the cost of a skid?', a: 'Beam section and timber. Thickness is specified to the load, and a hardwood base costs more than engineered pine. Bolted construction, crane lifting points and weatherproof casing each add. It is engineered per cargo, which is why there is no catalogue price.' },
    { q: 'Do I need a skid or a pallet?', a: 'A pallet if the cargo sits on a deck and is handled by forklift. A skid if the weight has to be distributed into specific beam lines, or the unit is craned, dragged or jacked. Tell us the weight and the lifting method and we will say which.' },
    { q: 'Can you pack the machine onto the skid at our plant?', a: 'Yes. Our on-site teams work at customer plants and at the port, which is usually the right answer for a machine too heavy to move twice.' },
    { q: 'How long does a custom skid take?', a: 'Engineered work runs longer than a standard configuration because the design comes first. Send us the drawing early — the design stage is where the time goes, not the building.' },
    { q: 'Are skids reusable?', a: 'A bolted skid can be dismantled and rebuilt, which is one reason we bolt rather than only nail. Whether that is worth it depends on whether the skid comes back; tell us the route.' },
  ],
  'wooden-boxes': [
    { q: 'How do I order wooden boxes or crates?', a: ORDER_HOW + ' For casing, also tell us whether the cargo needs to stay visible for inspection and how long it will be stored before use.' },
    { q: 'What decides the price of a wooden box?', a: 'How much of the cargo you enclose, and the timber section. An open-slat crate uses far less material than a fully sheathed heavy equipment box with internal framing and bolted latches. Internal blocking, shock dampening and CNC-cut panels each add. Tell us the cargo and we will price the options side by side.' },
    { q: 'Should I choose a crate or a fully sheathed box?', a: 'A crate where cost matters, the cargo is robust and inspection visibility helps. A sheathed box where the contents need to be fully enclosed against weather, dust and handling. If it is going to sit outdoors for months, the box wins.' },
    { q: 'Can you build to our machine drawings?', a: 'Yes, and that is the normal case. Panels are CNC cut and the internal framing is built against the cargo’s actual bearing points rather than to a nominal size.' },
    { q: 'How fast can you supply export boxes?', a: 'Standard sizes move quickly; custom casing depends on the design and the panel cutting. If you have a stuffing date, send us that rather than a required-by date and we will work back from it.' },
    { q: 'Do wooden boxes come with the ISPM-15 certificate?', a: 'Yes. They are heat-treated and IPPC marked, and the treatment documentation ships with the consignment rather than following it.' },
  ],
  'plywood-boxes': [
    { q: 'How do I order plywood boxes?', a: ORDER_HOW + ' For plywood casing, tell us whether you want them delivered flat for assembly on your side, and whether the interior needs a VCI or foam fit-out.' },
    { q: 'Why would a plywood box cost more than a timber crate?', a: 'Engineered board costs more than sawn timber, and a nail-less steel-profile system more again. What you buy back is ISPM-15 exemption in bulk, flat-pack delivery, tool-free assembly and reusability. On a repeated export lane that usually pays for itself; on a one-off it may not.' },
    { q: 'Can we assemble the boxes ourselves?', a: 'Yes — the nail-less system is designed for tool-free assembly and ships flat. That is often the point: you store flat panels and build a box when a machine is ready, rather than storing finished boxes.' },
    { q: 'Which plywood box suits sea freight?', a: 'Marine-grade WBP plywood, boiling-water-proof and termite resistant, usually with a foil-lined VCI interior. Send us the voyage duration and the cargo metal and we will specify the liner and desiccant with it.' },
    { q: 'Do plywood boxes need a treatment certificate?', a: 'Bulk plywood boxes are ISPM-15 exempt as an engineered board, so there is no heat treatment and no IPPC marking. If a consignee asks for the stamp, the exemption is the answer.' },
    { q: 'Can plywood boxes hold very heavy machinery?', a: 'Up to a point — past it you want a timber box on an engineered skid or a steel fixture. Tell us the weight and the lifting method and we will tell you honestly which side of that line you are on.' },
  ],
  'packaging-materials': [
    { q: 'How do I order protective packaging consumables?', a: 'Tell us the cargo metal, the voyage duration and the destination climate, and the quantities follow from that. Buying a desiccant without knowing the enclosed volume, or a VCI grade without knowing the metal, is how packs fail.' },
    { q: 'What quantity do you supply, and is there a minimum?', a: 'Consumables run from trial quantities to bulk. Rather than publish a minimum that is wrong for most orders, tell us your consumption — monthly volume usually gets a better price than a single purchase.' },
    { q: 'Can I buy consumables without buying cases from you?', a: 'Yes. We supply the protective range on its own, including to customers who build their own casing.' },
    { q: 'How much desiccant do I actually need?', a: 'It depends on the enclosed volume, the barrier material and the voyage length — not on the size of the part. Send us those three and we will calculate the load rather than guess it. Getting this wrong is the most common cause of corrosion inside an otherwise correct pack.' },
    { q: 'Which is cheaper, VCI or anti-rust coating?', a: 'They solve different problems, so the cheaper one is the one that fits. VCI protects inside a closed pack and leaves no residue to remove. A coating protects a part that is handled, stored open or left on site. Tell us how the part is stored and we will say which.' },
    { q: 'Do you deliver consumables to site or only to the factory?', a: 'Both, across the Mumbai region, Pune, Nashik and the Gujarat GIDC belt, and direct to the ports. For on-site packing work we bring the consumables with the team.' },
  ],
  'packaging-laminates': [
    { q: 'How do I order barrier laminates and foils?', a: 'Tell us the cargo, the voyage and the metal. A barrier is specified as a system — foil or film, desiccant load and sealing method together — so quoting the laminate alone usually means quoting the wrong thing.' },
    { q: 'What decides the cost of a barrier laminate?', a: 'Layer count and material. A three or four layer PET/ALU/PE triplex costs more than a VCI film, which costs more than a kraft laminate. What you are buying is water vapour transmission approaching zero, which only matters if the pack is genuinely sealed.' },
    { q: 'Can I buy foil by the roll rather than as a packed service?', a: 'Yes, we supply the barrier range as material. If you are sealing it yourself, tell us and we will confirm the heat-seal parameters for the grade.' },
    { q: 'Do you supply MIL-SPEC grade material?', a: 'The aluminium foil laminate is MIL-SPEC grade and is the export sea-freight specification. Tell us the standard your customer cites and we will confirm against it rather than assume equivalence.' },
    { q: 'Which is right for my cargo — foil, VCI film or hessian?', a: 'Foil where the internal environment must stop changing for months. VCI film where you need to see the part and protect bare metal without oiling. Hessian for traditional wrapping and surface protection. Send us the cargo and route and we will specify.' },
    { q: 'Can you seal the barrier envelope for us?', a: 'Yes, including on site. A hermetic envelope is only hermetic if it is sealed properly, which is usually the step worth having done by the people who supplied it.' },
  ],
  'plywood-wood-material': [
    { q: 'Can I buy board and timber without buying packaging?', a: 'Yes. We buy, grade and store board and timber at volume for our own case building and supply the same stock to manufacturers, pattern shops and fabricators who need material rather than a finished case.' },
    { q: 'How do I order, and what quantities do you supply?', a: 'Tell us the board or timber, the thickness and sections, and the volume. Pricing on material moves with grade and quantity, so give us the real figure rather than a rounded one.' },
    { q: 'What grade of plywood should I ask for?', a: 'For structural export work, WBP marine grade — boiling-water-proof and termite resistant, with face and back grades selectable depending on whether the surface is seen. For bracing and low-cost packaging, OSB. For precision pattern work, industrial MDF.' },
    { q: 'Is your timber kiln dried?', a: 'The New Zealand radiata pine is kiln dried, and so is the jungle hardwood. Drying before use is what stops timber moving after the load is on it.' },
    { q: 'Do you supply CARB2-compliant MDF?', a: 'Yes, the industrial MDF is CARB2 compliant, with homogeneous density and a prime paint surface. Tell us if your customer requires the compliance documentation and it goes with the delivery.' },
    { q: 'Can you cut board to size?', a: 'We CNC cut panels for our own casing, so cutting to your sizes is usually possible. Send the cutting list with the enquiry.' },
  ],
  'packaging-hardware': [
    { q: 'Can I buy hardware without buying cases from you?', a: 'Yes. We supply the same hardware we specify in our own cases — eye bolts, L brackets, coil nails, strapping and corner protectors — to customers building their own.' },
    { q: 'How do I order, and is there a minimum quantity?', a: 'Tell us the item, the size or thread, and the volume. Hardware is the cheapest line on most case quotations and the one that decides whether the case arrives intact, so buy the right grade rather than the round number.' },
    { q: 'Which eye bolt do I need for my crate?', a: 'Forged rather than cast, in the thread your fixture takes, rated above the lifted weight with a margin. Send us the weight and the lifting arrangement — the number of points and the sling angle change the rating each bolt needs.' },
    { q: 'What strapping should I use for a sea voyage?', a: 'High-tensile steel with a sealless join, over corner protectors so the tension is not cutting into the cargo. Tension held through a voyage is what keeps a load together; strapping that has bitten into a corner has already lost it.' },
    { q: 'Do you supply coil nails for pneumatic tools?', a: 'Yes, ring-shank wire-collated coil nails for pneumatic driving. Ring shank resists withdrawal, which is the failure that matters when a case is handled repeatedly.' },
    { q: 'Can you advise on hardware for a case we designed?', a: 'Yes. Send the drawing and the lifted weight. We specify this hardware daily and would rather tell you a bracket gauge is too light before it ships than after.' },
  ],
  'antirust-treatment': [
    { q: 'How do I order anti-rust treatment?', a: 'Tell us the part, the metal, how it will be stored and how long before it goes into service. We both apply the coating as a service and supply it for you to apply.' },
    { q: 'Do you apply it, or do we?', a: 'Either. For parts already in our packing scope we apply it as part of the work; for a plant doing its own finishing we supply the material. Tell us which you want when you enquire.' },
    { q: 'What does anti-rust treatment cost?', a: 'It scales with surface area and the protection period, not with the part’s value. A part sitting in stores for a month and one waiting on a site for two years are different specifications. Give us the duration.' },
    { q: 'Coating or VCI — which should I buy?', a: 'A coating for a part that is handled, stored in the open, or left on site, because the protection travels with the surface. VCI for a part sealed inside a pack, because it leaves no residue to remove. If a part is sealed now and exposed later, you may want both.' },
    { q: 'Will the coating damage the finish underneath?', a: 'No. It is built to be reversible — it removes cleanly, which is the whole reason for using a barrier coating rather than paint on a machined surface.' },
    { q: 'Is it approved for automotive and marine parts?', a: 'Yes, Ashfosil Gold is automotive and marine approved. Tell us the specification your customer cites and we will confirm against it.' },
  ],
  'heavy-engineering-packaging': [
    { q: 'How do I start a heavy engineering packaging enquiry?', a: 'With the machine, not a box size: weight, dimensions, centre of gravity, anchor and lifting points, and how many times it will be lifted before it reaches the ship. A general arrangement drawing gets a real answer immediately.' },
    { q: 'What does this kind of packaging cost?', a: 'It is engineered per machine, so there is no unit price. Cost follows the load path — the steel or timber needed to carry the weight through the lifting points without racking. A designed load path is usually cheaper than an oversized crate that still fails.' },
    { q: 'Do you provide the structural design?', a: 'Yes. Past a certain size, packaging is a structural engineering problem rather than a box, and that design is the work. Send the drawing and we will come back with the load path.' },
    { q: 'Can you pack at our factory?', a: 'Yes, and for a multi-ton machine it is usually the right answer — site deployment at your plant or at the port means the machine is handled once rather than twice.' },
    { q: 'How long does engineered packaging take?', a: 'The design stage drives the schedule more than the fabrication. Bring us in while the machine is still on the floor rather than when it is ready to ship, and the packaging stops being the thing that delays the despatch.' },
    { q: 'What is the largest cargo you handle?', a: 'We build hood packing, steel fixtures and MS crates with multi-point lifting for capital equipment and ODC cargo. Send the weight and dimensions and we will tell you directly whether it is within scope.' },
  ],
  'stretch-wrapping-film': [
    { q: 'How do I order stretch film, and in what quantity?', a: 'Tell us whether it is machine or manual application, the pallet size and your monthly consumption. Film is bought on throughput rather than per roll — a wrapper running all day and a hand-wrapped despatch bay want different gauges.' },
    { q: 'What decides the price of stretch film?', a: 'Gauge, resin and whether it is machine grade. A pre-stretch-ready eco-thin gauge costs more per kilo and less per pallet, because you use less of it. Compare on cost per wrapped pallet, not cost per roll.' },
    { q: 'How much film does one pallet need?', a: 'It depends on gauge, pre-stretch and wrap count, which is exactly why cost per roll misleads. Tell us your pallet height, weight and wrapper settings and we will work out the real per-pallet figure.' },
    { q: 'Can I use machine film by hand?', a: 'Not effectively — machine grade is designed to be pre-stretched by a wrapper and will not reach its intended tension by hand. Using the wrong grade is the usual reason a wrapped pallet still collapses.' },
    { q: 'Which film protects a load stored outdoors?', a: 'The UV-stabilised watertight grade. Ordinary pallet wrap unitises a load but is not a weather barrier and degrades in sunlight. If the pallet waits outside or travels on an open vehicle, specify for that.' },
    { q: 'Do you supply film and wrapping as a service?', a: 'Both. We supply film, and our teams perform pallet stretch wrapping on site as part of palletization work.' },
  ],
  'inflatable-dunnage-bags': [
    { q: 'How do I order dunnage bags, and which size?', a: 'Tell us the void you are filling — its width, the cargo weight either side and whether the container is 20 or 40 foot. Bag size follows the gap, and a bag that is wrong for the void either will not brace or will burst.' },
    { q: 'How many bags does a container need?', a: 'It depends on the void pattern and the cargo weight, not on the container size. Send us a loading plan or a photograph of a typical stuffed container and we will specify the count and the AAR level.' },
    { q: 'What does a dunnage bag cost compared with timber blocking?', a: 'Per container, bags are usually cheaper to place and far faster — blocking is labour and timber that also has to be disposed of at the far end. For irregular voids a bag conforms where a timber frame has to be cut to fit.' },
    { q: 'Which AAR level do I need?', a: 'Levels 1 to 5 cover increasing duty up to multi-ton void fill. The level follows the weight being restrained and the void width. Give us both and we will state the level rather than selling you the heaviest one.' },
    { q: 'Kraft paper or polywoven — which should I order?', a: 'Kraft for general dry cargo; polywoven where the environment is damp or the duty is heavy, because the outer is what fails first in those conditions.' },
    { q: 'Are reusable bags worth the extra cost?', a: 'Only if the bags come back. The reusable bag has an integrated pressure gauge and suits a closed loop between known sites. For one-way export, a single-use bag is the economic answer.' },
  ],
  'tool-cases': [
    { q: 'How do I order a case for our equipment?', a: 'Send the equipment dimensions and weight, and say how it travels — hand carried, flown as baggage, vehicle mounted or left on site. The interior fit-out matters more than the shell, and it is specified from the equipment.' },
    { q: 'What does a custom case cost?', a: 'Shell and interior are priced separately. A standard hard-shell case with pick-n-pluck foam is far cheaper than a precision-cut interior in a flight case with casting wheels. Tell us how many you need — a cut foam insert is tooling, so it amortises over quantity.' },
    { q: 'Can you fit a case to our specific instrument?', a: 'Yes. Precision-cut foam is made to the instrument profile; pick-n-pluck is the lower-cost route where the fit can be approximate. Send dimensions or the instrument itself.' },
    { q: 'Which case do I need for outdoor field use?', a: 'An IP67 instrument case with a pressure equalizer valve if it is sealed and flown or taken to altitude, otherwise a hard-shell tool case with a waterproof seal. Tell us whether it flies — that is what decides the valve.' },
    { q: 'Do you supply cases in small quantities?', a: 'Yes, including single cases for a specific instrument. Quantity changes the price of a cut interior more than the price of the shell.' },
    { q: 'Can cases carry our branding?', a: 'Ask when you enquire and we will confirm what is possible on the shell you are considering, rather than promising a finish the material will not take.' },
  ],
  'wood-fibre-packaging': [
    { q: 'How do I order protection for tubes, bars or profiles?', a: 'Send the profile — diameter or section, length, weight and how the bundle is handled. Long products damage themselves when the bundle shifts, so how it is strapped and lifted matters as much as the wrap.' },
    { q: 'Are standard sizes available or is everything custom?', a: 'Both, and the answer depends on the profile. Nolco-Flex wraps conform to shape rather than boxing it, so one wrap covers a range of sections. End caps are moulded to the tube diameter. Tell us the sizes you run most.' },
    { q: 'What does it cost compared with boxing the product?', a: 'Usually less, because conventional boxing is the wrong shape for a long product and you pay for the void. The wrap goes where the damage happens — the contact points and the ends — instead of enclosing air.' },
    { q: 'Can these be reused?', a: 'They are built as a reusable loop item rather than a consumable, so in a closed loop between two sites they pay back. On a one-way export leg, treat them as single use and price accordingly.' },
    { q: 'Is this an alternative to plastic protection?', a: 'Yes — it is fibre based rather than plastic, which is increasingly what a customer’s packaging audit asks for. If you are being asked to remove plastic from a packing specification, this is the usual substitution.' },
    { q: 'Do you supply the strapping and end caps too?', a: 'Yes. End caps are part of the range and we supply the strapping and corner protection that goes with a bundled load, so the whole assembly comes from one place.' },
  ],
  'palletization-services': [
    { q: 'How do I book an on-site palletization team?', a: 'Tell us the site, the cargo, the dates and whether there is a stuffing or vessel deadline. Teams, equipment and certification are deployed to site, so the lead item is scheduling rather than materials.' },
    { q: 'What does an on-site service cost?', a: 'It is priced on scope and duration — team size, days on site, equipment and the certification required — not on a unit rate. Give us the cargo and the window and we will scope it.' },
    { q: 'Do your teams work at our factory or only at your facility?', a: 'At your plant or at the port, which is the point of the service. Some packaging cannot be bought and shipped in; it has to be performed on your cargo where it stands.' },
    { q: 'Which areas do you deploy teams to?', a: 'The Mumbai metropolitan region, Navi Mumbai and the JNPT corridor, Pune, the Gujarat GIDC belt around Vadodara, Jamshedpur and Hosur. For sites further out, ask — it is a scheduling question rather than a refusal.' },
    { q: 'Can you handle hazardous or bulk liquid cargo?', a: 'Yes. Barrel and drum palletization secures bulk liquid on CP3 pallets, and hazardous-goods palletization is part of the scope. Tell us the UN classification when you enquire.' },
    { q: 'Will the work pass our customer’s audit?', a: 'Thermal palletization is documented to be audit ready against global cold-chain compliance requirements, and lashing is performed by certified riggers to Bureau Veritas standard. Tell us which audit you face and we will confirm the documentation that comes with it.' },
  ],
};

/** The extra buyer-side FAQs for a category landing page, or an empty list. */
export function getCategoryExtraFaqs(slug: string): ProductFaq[] {
  return CATEGORY_EXTRA_FAQS[slug] ?? [];
}

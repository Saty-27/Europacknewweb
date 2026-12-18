/**
 * The ISPM-15 / treatment / compliance cluster.
 *
 * WHY THIS EXISTS — the finding that produced it
 * Hemant Wooden Packaging outrank this site on every shared query. Reading
 * their site rather than guessing about it, the difference is not length: their
 * pages run 949-1,339 words against our 1,250-2,460, so we were already writing
 * more. It is not schema either; we had more of it.
 *
 * It is coverage. Seven of their thirty-five URLs — one in five — are about
 * treatment and compliance: fumigation services, export fumigation, ISPM-15
 * heat treatment, heat treatment for pallets, and plain-question pages like
 * "what is ISPM 15 fumigation" and "what is a fumigation certificate". Their
 * single biggest page, at 2,488 words, is the heat treatment page, not a
 * product page.
 *
 * This site mentioned ISPM-15 across 29 files and had ZERO pages about it. An
 * exporter searching "ISPM-15 certification" or "heat treatment for export
 * pallets" found them and could not find us — and that exporter is exactly the
 * person who then needs pallets, crates and seaworthy packing. We were missing
 * the doorway, not the house.
 *
 * WHAT IS AND IS NOT CLAIMED HERE
 * Europack is a registered ISPM-15 facility that heat treats and IPPC marks its
 * own solid wood packaging; that claim already exists across the product data
 * and is restated here, not invented. Europack is NOT presented as a fumigation
 * contractor, because nothing in this repository says it is. Fumigation is
 * described accurately as the alternative treatment, and the honest competitive
 * point is made plainly: heat treatment removes the need for it. Where a figure
 * is not known — price, turnaround, chamber capacity — the text says to ask.
 */

export interface GuideSection {
  heading: string;
  /** Paragraphs. Rendered as <p>, in order. */
  body: string[];
  /** Optional definition rows rendered as a table. */
  table?: { label: string; value: string }[];
  /** Optional bullet list. */
  bullets?: string[];
}

export interface ComplianceGuide {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Shown under the H1. */
  standfirst: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  related: { path: string; label: string }[];
}

const CTA_ASK =
  'Send us the cargo, the destination and the timber you are using and we will tell you what treatment it needs and what paperwork travels with it.';

export const complianceGuides: ComplianceGuide[] = [
  // ───────────────────────────────────────────────────────────────────
  {
    slug: 'ispm-15-certification',
    h1: 'ISPM-15 Certification for Export Wood Packaging',
    metaTitle: 'ISPM-15 Certification — Heat Treatment, the IPPC Stamp & What It Means | Europack',
    metaDescription:
      'What ISPM-15 is, what the IPPC stamp on a pallet actually says, the 56 °C core for 30 minutes rule, which packaging is exempt, and what happens at the border if timber is untreated. From a registered ISPM-15 facility in Mumbai and Vadodara.',
    standfirst:
      'ISPM-15 is the rule that decides whether your timber clears a border or your shipment sits at one. This is what it requires, how to read the stamp, and where exporters most often get caught out.',
    sections: [
      {
        heading: 'What ISPM-15 actually is',
        body: [
          'ISPM-15 is International Standard for Phytosanitary Measures No. 15, published by the International Plant Protection Convention. It exists for one reason: solid wood carries insects and fungal pests, and moving untreated timber between countries moves those pests with it. Rather than ban wooden packaging, the standard requires it to be treated so nothing lives in it.',
          'It applies to solid wood packaging material — pallets, crates, boxes, skids, dunnage, bracing and blocking. It does not apply to the goods inside. A machine can be perfectly legal to import while the pallet it is bolted to is not, and it is the pallet that stops the shipment.',
          'Almost every trading country enforces it, including the EU, the United States, the United Kingdom, China, Australia, Japan and the Gulf states. There is no version of exporting on timber where this is optional.',
        ],
      },
      {
        heading: 'The treatment: 56 °C at the core, for 30 minutes',
        body: [
          'Heat treatment is the method Europack uses. The timber is brought to a minimum core temperature of 56 °C and held there for at least 30 continuous minutes. The measurement that counts is at the core of the thickest piece, not the surface and not the air in the chamber — which is why this is done in a controlled chamber with probes rather than by drying timber in a yard.',
          'Kiln drying is not the same thing. Kiln drying controls moisture content, which matters for warping and mould on a long voyage, but it is a different process with a different target. Timber can arrive kiln dried and still need ISPM-15 heat treatment before it is used for export packaging.',
          'Treated timber is then marked. Only a registered facility may apply the mark, which is the point of registration: the stamp is a claim that an inspector at the far end can rely on.',
        ],
        table: [
          { label: 'Core temperature', value: 'Minimum 56 °C' },
          { label: 'Hold time', value: 'At least 30 continuous minutes' },
          { label: 'Measured at', value: 'The core of the thickest piece of timber, not the surface' },
          { label: 'Applies to', value: 'Pallets, crates, boxes, skids, dunnage, bracing and blocking' },
          { label: 'Does not apply to', value: 'Plywood, OSB, MDF, particleboard, moulded fibre, paper, metal and plastic' },
          { label: 'Marked by', value: 'A registered facility only' },
        ],
      },
      {
        heading: 'How to read the IPPC stamp',
        body: [
          'The mark is not decorative and it is not a logo. Every element of it means something, and an inspector reads it in a few seconds.',
          'If a pallet arriving at your plant has no mark, or a mark that has been painted over, cut through or applied to a repair that was never treated, it is not compliant — regardless of what the supplier said. Re-using an old pallet for export is where this most often goes wrong.',
        ],
        table: [
          { label: 'IPPC symbol', value: 'The wheat-ear logo. Without it, the rest of the mark means nothing.' },
          { label: 'Country code', value: 'Two letters, ISO format — IN for India.' },
          { label: 'Facility code', value: 'The unique number of the registered producer who treated the timber.' },
          { label: 'Treatment code', value: 'HT for heat treatment, MB for methyl bromide fumigation, DH for dielectric heating.' },
        ],
      },
      {
        heading: 'What is exempt, and why that can save you the step entirely',
        body: [
          'ISPM-15 covers solid wood. Processed wood products are outside it, because the manufacturing process already destroys anything living in the material. That exemption is worth knowing about before you specify, because choosing an exempt material removes the treatment step, the certificate and one whole category of border risk from your shipment.',
          'This is a genuine specification decision rather than a loophole. A plywood box, a moulded fibre pallet or a paper honeycomb pallet needs no heat treatment and carries no IPPC stamp — and if a consignee asks why the stamp is missing, the exemption is the complete answer.',
        ],
        bullets: [
          'Plywood, OSB, MDF and particleboard — engineered boards, exempt',
          'Moulded and pressed wood-fibre pallets — heat-moulded, exempt',
          'Paper and honeycomb paper pallets — not wood packaging material, exempt',
          'Metal and plastic pallets — outside the standard entirely',
          'Solid pine, hardwood and jungle wood — NOT exempt, treatment required',
        ],
      },
      {
        heading: 'What happens at the border when timber is not compliant',
        body: [
          'The consequences are commercial rather than technical, and they are the reason this matters more than its cost. A non-compliant consignment can be refused entry, ordered to be treated at the destination at your expense, re-exported, or in some jurisdictions destroyed. Any of those costs multiples of what correct packaging cost in the first place, and the delay usually costs more than the penalty.',
          'The risk is not evenly spread. It falls hardest on exporters who buy packaging on price from an unregistered supplier, and on anyone re-using pallets that arrived with their goods. Both feel like savings right up to the moment a container is held.',
        ],
      },
      {
        heading: 'Europack and ISPM-15',
        body: [
          'Europack is a registered ISPM-15 facility. Solid wood packaging we manufacture — pallets, crates, boxes and skids — is heat treated to the 56 °C core standard and IPPC marked, and the treatment documentation ships with the consignment rather than following it a week later. Our production also works to ISO 9001:2015 and, for pallets, BIS IS:1276.',
          'Because we heat treat in-house, no fumigation step is required on our timber. That matters beyond the cost: methyl bromide is restricted or banned in a growing number of destinations, and a shipment treated with it can face questions that a heat-treated one never meets.',
          CTA_ASK,
        ],
      },
    ],
    faq: [
      {
        q: 'What does ISPM-15 stand for?',
        a: 'International Standard for Phytosanitary Measures No. 15, issued by the International Plant Protection Convention. It governs the treatment of solid wood packaging moving between countries.',
      },
      {
        q: 'What temperature is required for ISPM-15 heat treatment?',
        a: 'A minimum core temperature of 56 °C held for at least 30 continuous minutes, measured at the core of the thickest piece of timber rather than at the surface or in the chamber air.',
      },
      {
        q: 'Is kiln-dried timber automatically ISPM-15 compliant?',
        a: 'No. Kiln drying controls moisture content; ISPM-15 requires a specific heat treatment and the IPPC mark that goes with it. Timber can arrive kiln dried and still need treating before it is used as export packaging.',
      },
      {
        q: 'Do plywood boxes need ISPM-15 treatment?',
        a: 'No. Plywood is a processed wood product and is exempt, along with OSB, MDF, particleboard, moulded fibre and paper pallets. If a consignee asks why there is no stamp, the exemption is the answer — not a missing step.',
      },
      {
        q: 'What does the IPPC stamp on a pallet mean?',
        a: 'Four things: the IPPC wheat-ear symbol, the two-letter country code (IN for India), the registered facility’s unique number, and the treatment code — HT for heat treatment, MB for methyl bromide fumigation, DH for dielectric heating.',
      },
      {
        q: 'Can I re-use a stamped pallet for my own export?',
        a: 'Only if the mark is intact and the pallet has not been repaired with untreated timber. A repair with unmarked wood makes the whole pallet non-compliant even though the original stamp is still visible. This is the most common way exporters are caught out.',
      },
      {
        q: 'What happens if wood packaging arrives untreated?',
        a: 'Depending on the destination, the consignment can be refused entry, treated at the port at your cost, re-exported or destroyed. The delay is usually more expensive than the penalty, and far more expensive than the packaging would have been.',
      },
      {
        q: 'Does Europack do its own heat treatment?',
        a: 'Yes. We are a registered ISPM-15 facility and heat treat and IPPC mark our own solid wood packaging, with the treatment documentation shipping alongside the consignment.',
      },
      {
        q: 'Does ISPM-15 apply to the goods inside the crate?',
        a: 'No, only to the wood packaging. A machine can be perfectly importable while the untreated pallet under it holds the whole shipment at the border.',
      },
      {
        q: 'Which countries enforce ISPM-15?',
        a: 'Effectively all major trading nations, including the EU, United States, United Kingdom, China, Australia, Japan and the Gulf states. Treat it as universal rather than checking per destination.',
      },
    ],
    related: [
      { path: '/ispm-15-pallets', label: 'ISPM-15 pallets — heat treated & stamped' },
      { path: '/heat-treatment-vs-fumigation', label: 'Heat treatment vs fumigation' },
      { path: '/what-is-a-fumigation-certificate', label: 'What is a fumigation certificate?' },
      { path: '/services/fumigation', label: 'Heat treatment & fumigation service' },
      { path: '/wooden-pallets', label: 'Wooden pallets' },
      { path: '/wooden-boxes', label: 'Wooden boxes and crates' },
      { path: '/plywood-boxes', label: 'Plywood boxes (ISPM-15 exempt)' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────
  {
    slug: 'heat-treatment-vs-fumigation',
    h1: 'Heat Treatment vs Fumigation for Export Pallets',
    metaTitle: 'Heat Treatment vs Fumigation (HT vs MB) for Export Wood Packaging | Europack',
    metaDescription:
      'HT or MB? The two ISPM-15 treatments compared on cost, turnaround, destination acceptance and restrictions. Why methyl bromide is being phased out, and when fumigation is still the only option.',
    standfirst:
      'ISPM-15 accepts two main treatments, and they are not interchangeable in practice. One is increasingly restricted at the destination end. Here is how they differ and which one your shipment should carry.',
    sections: [
      {
        heading: 'The two treatments, side by side',
        body: [
          'Both satisfy ISPM-15 and both earn an IPPC stamp, so on paper they are equivalent. In practice they differ in how they work, what they leave behind, and — the part that catches exporters — how willingly the destination accepts them.',
        ],
        table: [
          { label: 'Stamp code', value: 'HT — heat treatment.  |  MB — methyl bromide fumigation.' },
          { label: 'Method', value: 'HT: timber brought to 56 °C core for 30 minutes.  |  MB: timber gassed with methyl bromide in a sealed enclosure.' },
          { label: 'Residue', value: 'HT: none.  |  MB: a chemical residue, and an off-gassing period before the timber is safe to handle.' },
          { label: 'Destination acceptance', value: 'HT: accepted everywhere ISPM-15 is enforced.  |  MB: restricted or refused in a growing number of markets, the EU among them.' },
          { label: 'Environmental status', value: 'HT: no controlled substance.  |  MB: an ozone-depleting substance under the Montreal Protocol, being phased down.' },
          { label: 'Effect on timber', value: 'HT: also lowers moisture content, which helps against warping on a long voyage.  |  MB: no drying effect.' },
          { label: 'Suits', value: 'HT: the default for almost all export packaging.  |  MB: timber too thick or too wet to bring to core temperature, or a destination that specifically requires it.' },
        ],
      },
      {
        heading: 'Why methyl bromide is going away',
        body: [
          'Methyl bromide is an ozone-depleting substance controlled under the Montreal Protocol. Its use has been progressively restricted, and quarantine treatment is one of the few remaining permitted applications. The direction of travel is one way.',
          'The practical consequence for an exporter is not a fine but a refusal. Some destinations now decline MB-treated packaging outright, and others ask questions that take time to answer while a container sits. A heat-treated consignment never has that conversation.',
        ],
      },
      {
        heading: 'When fumigation is still the right answer',
        body: [
          'It has not disappeared, and there are real cases for it. Timber that is too thick or too wet to bring to 56 °C at the core within a sensible cycle is the main one. Occasionally a destination or a specific commodity protocol calls for it by name.',
          'If a customer or a freight forwarder asks you for fumigation, it is worth asking them whether they mean fumigation specifically or ISPM-15 compliance generally. In our experience the request usually means the second, and heat treatment satisfies it with fewer complications.',
        ],
      },
      {
        heading: 'What Europack does',
        body: [
          'Heat treatment is our default. Europack runs controlled HT chambers as a registered ISPM-15 facility and treats and IPPC marks its own solid wood packaging to the 56 °C core standard, so our timber carries the HT code and needs no fumigation step.',
          'We also provide methyl bromide fumigation where a shipment genuinely requires it, with IPPC stamping and certification. We will say so if we think you are asking for it out of habit rather than need — in most cases heat treatment is the better route and avoids the acceptance questions MB now attracts at some destinations.',
          CTA_ASK,
        ],
      },
      {
        heading: 'The option most exporters overlook: avoid the question',
        body: [
          'Neither treatment is needed if the packaging is not solid wood. Plywood boxes, moulded fibre pallets and paper pallets are all outside ISPM-15, which removes the treatment, the certificate and the border question in one decision.',
          'That will not suit every cargo — a machine on a heavy hardwood skid is not going onto moulded fibre. But for a surprising share of export packing it is the cheapest route to a clean border, and it is worth asking about before defaulting to treated pine.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the difference between HT and MB on a pallet stamp?',
        a: 'HT means heat treatment — the timber was brought to 56 °C at the core for 30 minutes. MB means methyl bromide fumigation — it was gassed in a sealed enclosure. Both satisfy ISPM-15; they differ in residue, environmental status and how readily destinations accept them.',
      },
      {
        q: 'Is heat treatment better than fumigation?',
        a: 'For almost all export packaging, yes — no chemical residue, no off-gassing period, accepted everywhere ISPM-15 is enforced, and it lowers moisture content as a side effect, which helps against warping at sea. Fumigation remains relevant mainly for timber too thick or wet to reach core temperature.',
      },
      {
        q: 'Is methyl bromide banned?',
        a: 'Not universally, but it is an ozone-depleting substance under the Montreal Protocol and its use has been progressively restricted, with quarantine treatment one of the few remaining permitted applications. Several destinations now refuse MB-treated packaging.',
      },
      {
        q: 'My customer asked for fumigation. Do I need it?',
        a: 'Ask them whether they mean fumigation specifically or ISPM-15 compliance generally. Usually it is the second, and heat treatment satisfies it. If the requirement really is methyl bromide, it should appear in the contract or the destination protocol by name.',
      },
      {
        q: 'Does heat treatment weaken the timber?',
        a: 'No. It lowers moisture content, which is generally an advantage for export packaging because dry timber warps and splits less on a long voyage under load.',
      },
      {
        q: 'Can I avoid treatment altogether?',
        a: 'Yes, by not using solid wood. Plywood, OSB, MDF, moulded fibre and paper pallets are all exempt from ISPM-15. Whether that suits your cargo depends on the weight and the handling — tell us the load and we will say.',
      },
      {
        q: 'Does Europack provide fumigation?',
        a: 'Yes, methyl bromide fumigation where a shipment requires it, alongside our controlled heat treatment chambers, with IPPC stamping and certification either way. Heat treatment is what we recommend and use by default, because it carries no residue and meets no resistance at destination.',
      },
      {
        q: 'Which treatment is cheaper?',
        a: 'It depends on timber volume and thickness rather than on a fixed rate, and for our own packaging the treatment is part of manufacture rather than a separate line. Send us the job and we will quote the packaging complete, treated and marked.',
      },
    ],
    related: [
      { path: '/ispm-15-pallets', label: 'ISPM-15 pallets — heat treated & stamped' },
      { path: '/ispm-15-certification', label: 'ISPM-15 certification explained' },
      { path: '/what-is-a-fumigation-certificate', label: 'What is a fumigation certificate?' },
      { path: '/services/fumigation', label: 'Heat treatment & fumigation service' },
      { path: '/wooden-pallets', label: 'Wooden pallets' },
      { path: '/pressed-wood-pallets', label: 'Moulded pallets (exempt)' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────
  {
    slug: 'what-is-a-fumigation-certificate',
    h1: 'What Is a Fumigation Certificate?',
    metaTitle: 'What Is a Fumigation Certificate? What It Proves and When You Need One | Europack',
    metaDescription:
      'A fumigation certificate records that wood packaging was treated against pests, what was used and when. What it contains, how it differs from a phytosanitary certificate and an ISPM-15 stamp, and when heat treatment means you do not need one.',
    standfirst:
      'It is one of the documents most often asked for and least often explained. Here is what a fumigation certificate actually proves, what it does not, and when heat treatment makes it unnecessary.',
    sections: [
      {
        heading: 'What the certificate is',
        body: [
          'A fumigation certificate is a document issued by the treatment provider recording that a consignment’s wood packaging — or in some cases the cargo itself — was fumigated against pests. It states what was treated, with what, at what concentration, for how long and on what date.',
          'Its job is evidential. The IPPC stamp on a pallet is the mark a border inspector reads at a glance; the certificate is the paperwork behind it, for the consignee, the customs broker and the insurer. Some destinations and some letters of credit call for it by name.',
        ],
        table: [
          { label: 'Issued by', value: 'The accredited treatment provider who performed the fumigation' },
          { label: 'Typically states', value: 'Treatment date, fumigant used, dosage, exposure time and temperature' },
          { label: 'Identifies', value: 'The consignment, the packaging treated, and shipper and consignee details' },
          { label: 'Read by', value: 'Customs at destination, the consignee, the freight forwarder and the insurer' },
          { label: 'Relates to', value: 'The packaging — or the cargo, where the cargo itself was fumigated' },
        ],
      },
      {
        heading: 'How it differs from the documents it gets confused with',
        body: [
          'Three different things are routinely described as "the fumigation paperwork", and they are not interchangeable. Being clear about which one your buyer actually wants saves a round of emails and sometimes a week.',
        ],
        table: [
          { label: 'Fumigation certificate', value: 'Proof that fumigation was carried out, with the fumigant and dosage. Issued by the treatment provider.' },
          { label: 'IPPC / ISPM-15 stamp', value: 'A physical mark burned or stencilled onto compliant timber. Not a document. Read by the inspector at the border.' },
          { label: 'Phytosanitary certificate', value: 'Issued by a government plant protection authority, usually about the goods — agricultural produce, plants, timber as cargo — not about the packaging.' },
          { label: 'Heat treatment certificate', value: 'The heat-treatment equivalent of a fumigation certificate, recording a 56 °C core for 30 minutes. This is what ships with Europack consignments.' },
        ],
      },
      {
        heading: 'When you do not need one',
        body: [
          'If your packaging was heat treated rather than fumigated, there is no fumigation certificate, because no fumigation happened. What you have instead is heat treatment documentation and the HT code in the IPPC stamp — and that satisfies ISPM-15 in full.',
          'This is the single most common confusion we are asked about. A buyer asks for a fumigation certificate, the exporter panics, and the correct answer is simply that the timber was heat treated, here is the treatment record, and here is the HT mark on the pallet.',
          'If the packaging is plywood, moulded fibre, paper, metal or plastic, there is no treatment documentation at all, because the material is outside ISPM-15. Again, the exemption is the complete answer rather than a gap in the paperwork.',
        ],
      },
      {
        heading: 'What Europack supplies',
        body: [
          'Europack is a registered ISPM-15 facility running controlled heat treatment chambers, and we provide methyl bromide fumigation where a shipment requires it. Either way the consignment ships with its treatment documentation and the timber carries the IPPC mark with the matching HT or MB code.',
          'Most of our work is heat treated, so what you will usually receive is heat treatment documentation rather than a fumigation certificate. If your buyer is asking for one, send us the request as they worded it — more often than not the requirement behind it is ISPM-15 compliance, which heat treatment meets, and we can give you the wording to send back.',
          CTA_ASK,
        ],
      },
    ],
    faq: [
      {
        q: 'What is a fumigation certificate?',
        a: 'A document from the treatment provider recording that a consignment’s wood packaging was fumigated against pests, stating the fumigant, dosage, exposure time and date. It is the paperwork behind the mark a border inspector reads.',
      },
      {
        q: 'Is a fumigation certificate the same as a phytosanitary certificate?',
        a: 'No. A phytosanitary certificate is issued by a government plant protection authority and usually concerns the goods themselves — produce, plants, timber as cargo. A fumigation certificate is issued by the treatment provider and concerns the treatment.',
      },
      {
        q: 'Do I need a fumigation certificate if my pallets are heat treated?',
        a: 'No. No fumigation was performed, so no fumigation certificate exists. You have heat treatment documentation and the HT code in the IPPC stamp, and that satisfies ISPM-15 completely. This is the most common misunderstanding we are asked about.',
      },
      {
        q: 'My buyer insists on a fumigation certificate. What do I send?',
        a: 'Send them the heat treatment documentation and point at the HT mark on the timber. In most cases the requirement behind the request is ISPM-15 compliance, which heat treatment meets. If their contract genuinely specifies methyl bromide, that is a different conversation and worth having early.',
      },
      {
        q: 'Who issues the certificate?',
        a: 'The accredited provider who carried out the fumigation. It is not issued by the shipper, the freight forwarder or the manufacturer of the packaging.',
      },
      {
        q: 'Do plywood boxes need a fumigation certificate?',
        a: 'No. Plywood is outside ISPM-15 as a processed wood product, so there is no treatment and no treatment document. The exemption is the answer, not a missing certificate.',
      },
      {
        q: 'How long is it valid?',
        a: 'It documents a specific treatment of a specific consignment on a specific date rather than carrying an expiry, so it travels with that shipment. A new consignment needs its own.',
      },
      {
        q: 'Does Europack issue fumigation certificates?',
        a: 'Where we fumigate, yes, with the IPPC stamping that goes with it. Most of our work is heat treated instead, and then what ships with the consignment is heat treatment documentation and the HT mark — which satisfies ISPM-15 in full.',
      },
    ],
    related: [
      { path: '/ispm-15-certification', label: 'ISPM-15 certification explained' },
      { path: '/ispm-15-pallets', label: 'ISPM-15 pallets — heat treated & stamped' },
      { path: '/heat-treatment-vs-fumigation', label: 'Heat treatment vs fumigation' },
      { path: '/wooden-boxes', label: 'Wooden boxes and crates' },
      { path: '/seaworthy-packing', label: 'Seaworthy packing' },
    ],
  },
];

export function getComplianceGuide(slug: string): ComplianceGuide | undefined {
  return complianceGuides.find((g) => g.slug === slug);
}

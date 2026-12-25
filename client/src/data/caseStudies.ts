/**
 * The case studies, in one place.
 *
 * Each of these pages writes its own `metadata` with `caseStudyMetadata`, and
 * nothing on the site linked to any of them — they existed only in
 * sitemap.xml, which is the definition of an orphan page: Google can find it,
 * a visitor never will, and it earns no internal link equity.
 *
 * This list is what /case-studies renders and what the Resources menu points
 * at. Adding a case study means adding its page AND a row here; the index is
 * deliberately explicit rather than derived, because Next cannot read another
 * route's `metadata` export at build time without rendering it.
 *
 * Titles and summaries below are copied from each page's own metadata, so the
 * card and the page it links to say the same thing.
 */
export type CaseStudySummary = {
  /** Site-root path, e.g. /odc-packing */
  path: string;
  /** Display title: the page's own title, minus the " | Europack" suffix. */
  title: string;
  /** The page's own meta description, used as the card blurb. */
  summary: string;
  /** The page's hero image. */
  image: string;
};

export const CASE_STUDIES: CaseStudySummary[] = [
  {
    path: '/drum-and-barrel-palletization',
    title: 'Drum & Barrel Palletization for Export',
    summary:
      'Unitising drums and barrels: polythene covers, strapping and stretch wrap, timber framing and plywood caps for stacking, and loading palletised barrels into containers.',
    image: '/images/case-studies/drum-palletization-polythene-cover.jpg',
  },
  {
    path: '/earth-moving-equipment-packing',
    title: 'Earth Moving Equipment Packing & Lashing for Export',
    summary:
      'Shipping excavators and heavy plant: wire rope lashing to the centre of gravity, timber dunnage under tracks, projection protection and weatherproofing for breakbulk and flat rack.',
    image: '/images/case-studies/earth-moving-equipment-wire-rope-lashing.png',
  },
  {
    path: '/gearbox-packing',
    title: 'Gearbox Packing for Export — Bolted Bases & Shaft Protection',
    summary:
      'How industrial gearboxes are packed for export: bolted to the case base, VCI lined, shafts foam-protected, and braced longitudinally and transversely against roll and drop.',
    image: '/images/case-studies/gearbox-packing-finished-case-ippc-stamp.jpg',
  },
  {
    path: '/generator-stator-rotor-packing',
    title: 'Generator Stator & Rotor Packing for Export',
    summary:
      'Packing generator stators, rotors and turbine parts: saddle-drawing bases, through-bolted runners, lashing to I-bolts, VCI with EPP foam and aluminium foil, sling brackets and tarpaulin covers.',
    image: '/images/case-studies/generator-stator-packing-base.jpg',
  },
  {
    path: '/odc-packing',
    title: 'ODC Packing — Over-Dimensional Cargo Protected On Site',
    summary:
      'Protecting over-dimensional cargo in place: shrink and PVC film weatherproofing, scaffolding access, foam and silicone gap filling, wire rope and turnbuckle securing. From a refinery coke drum job.',
    image: '/images/case-studies/odc-packing-coke-drum-site.png',
  },
  {
    path: '/returnable-packaging',
    title: 'Returnable Packaging — Collapsible Pallet Boxes & Bins',
    summary:
      'Collapsible, stackable, reusable plastic pallet boxes and bins for closed-loop supply. When returnable packaging pays back, how the arithmetic works, and where one-way timber still wins.',
    image: '/images/case-studies/returnable-collapsible-plastic-pallet-box.jpg',
  },
  {
    path: '/screen-and-panel-packing',
    title: 'Screen & Panel Packing — VCI, Vacuum and Stacked Cases',
    summary:
      'Packing filtration screens and flat panels for export: vacuum cleaning, oil film, VCI heat sealing, vacuum drawn barrier foil, desiccant, foam-blocked stacking and tarpaulin covers.',
    image: '/images/case-studies/screen-panel-packing-vci-vacuum.jpg',
  },
  {
    path: '/spindle-and-shaft-packing',
    title: 'Spindle & Shaft Packing — Matrix Bins & Barrier Foil',
    summary:
      'Packing forged spindles and shafts for export: layered matrix bins that hold each piece apart, AAA-flute cartons on ISPM-15 pallets, VCI and four-layer aluminium laminate, vacuum sealed and strapped.',
    image: '/images/case-studies/spindle-packing-matrix-layers.jpg',
  },
  {
    path: '/steam-turbine-packing',
    title: 'Steam Turbine Packing — MS Crate & Barrier Foil',
    summary:
      'Packing a steam turbine for export: foam and stretch wrap on critical parts, VCI with silica gel, vacuum-sealed 4-layer aluminium barrier foil, an MS crate, a timber box around it and a heat-shrunk cover.',
    image: '/images/case-studies/steam-turbine-packing-ms-crate.jpg',
  },
  {
    path: '/steel-coil-packing',
    title: 'Steel Coil & Sheet Packing for Export',
    summary:
      'Packing steel coils and sheets for export: timber saddle cradles for circular loads, edge protection, VCI and barrier wrap, strapping and container securing. From a real job.',
    image: '/images/case-studies/steel-coil-packing-timber-cradle.jpg',
  },
  {
    path: '/thermal-and-esd-covers',
    title: 'Thermal Pallet Covers & ESD Packaging',
    summary:
      'Thermal pallet covers for temperature-sensitive cargo and ESD packaging for electronics: how reflective laminate covers interrupt radiation, convection and conduction, and how static shielding bags work.',
    image: '/images/case-studies/thermal-esd-covers.jpg',
  },
];

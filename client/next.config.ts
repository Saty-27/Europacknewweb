import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5001',
        pathname: '/uploads/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '5001',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.europackindia.com' }],
        destination: 'https://europackindia.com/:path*',
        permanent: true,
      },
      {
        source: '/sitemap',
        destination: '/site-navigation',
        permanent: true,
      },
      {
        source: '/locations/:path*',
        destination: '/contact',
        permanent: true,
      },
      {
        // `:path*` matches ZERO or more segments, so this rule used to match
        // `/industries` itself and redirect it to `/industries` — an infinite
        // 308 loop on a page that is in the sitemap and linked from the
        // homepage. `:slug` requires exactly one segment, which is all the
        // retired /industries/<name> URLs ever had.
        source: '/industries/:slug',
        destination: '/industries',
        permanent: true,
      },
      {
        source: '/products/wooden-pallets',
        destination: '/wooden-pallets',
        permanent: true,
      },
      {
        source: '/products/special-services/seaworthy-packing',
        destination: '/seaworthy-packing',
        permanent: true,
      },
      {
        source: '/seaworthy-packaging',
        destination: '/seaworthy-packing',
        permanent: true,
      },
      {
        source: '/seaworthy-export-packing',
        destination: '/seaworthy-packing',
        permanent: true,
      },
      {
        source: '/seaworthy-packaging-solutions',
        destination: '/seaworthy-packing',
        permanent: true,
      },
      {
        source: '/seaworthy-packaging-mumbai',
        destination: '/seaworthy-packing',
        permanent: true,
      },
      {
        source: '/seaworthy-packaging-vadodara',
        destination: '/seaworthy-packing',
        permanent: true,
      },
      {
        source: '/products/wooden-pallets/four-way-pallet',
        destination: '/four-way-pallet',
        permanent: true,
      },
      {
        source: '/fourway-pallet',
        destination: '/four-way-pallet',
        permanent: true,
      },
      {
        source: '/products/pallet-systems/wooden-pallets',
        destination: '/wooden-pallets',
        permanent: true,
      },
      {
        source: '/products/pallet-systems/cp1-pallets',
        destination: '/cp1-pallets',
        permanent: true,
      },
      {
        source: '/products/pallet-systems/cp2-pallets',
        destination: '/cp2-pallets',
        permanent: true,
      },
      {
        source: '/products/pallet-systems/metal-pallets',
        destination: '/metal-pallets',
        permanent: true,
      },
      {
        source: '/products/pallet-systems/plastic-pallets',
        destination: '/plastic-pallets',
        permanent: true,
      },
      {
        source: '/products/pallet-systems/paper-pallets',
        destination: '/paper-pallets',
        permanent: true,
      },
      {
        source: '/products/wooden-boxes-crates/wooden-crates',
        destination: '/wooden-boxes',
        permanent: true,
      },
      {
        source: '/products/wooden-boxes-crates/heavy-equipment-boxes',
        destination: '/wooden-boxes',
        permanent: true,
      },
      {
        source: '/products/wooden-boxes-crates/plywood-boxes',
        destination: '/plywood-boxes',
        permanent: true,
      },
      {
        source: '/products/wooden-boxes-crates/ispm-15-certified-boxes',
        destination: '/plywood-boxes',
        permanent: true,
      },
      {
        source: '/products/protective-materials/vci-paper',
        destination: '/vci-paper',
        permanent: true,
      },
      {
        source: '/products/protective-materials/vci-film',
        destination: '/vci-film',
        permanent: true,
      },
      {
        source: '/products/protective-materials/silica-gel',
        destination: '/packaging-materials',
        permanent: true,
      },
      {
        source: '/products/protective-materials/aluminum-foil',
        destination: '/packaging-laminates',
        permanent: true,
      },
      {
        source: '/products/protective-materials/rust-preventive-spray',
        destination: '/packaging-materials',
        permanent: true,
      },
      {
        source: '/products/vacuum-wrapping/vacuum-packaging',
        destination: '/vacuum-packing',
        permanent: true,
      },
      {
        source: '/products/vacuum-wrapping/shrink-wrapping',
        destination: '/services/shrink-wrapping',
        permanent: true,
      },
      {
        source: '/products/vacuum-wrapping/stretch-wrapping',
        destination: '/services/stretch-wrapping',
        permanent: true,
      },
      {
        source: '/products/corrugated-cargo-securing/corrugated-boxes',
        destination: '/corrugated-boxes',
        permanent: true,
      },
      {
        source: '/products/corrugated-cargo-securing/dunnage-bags',
        destination: '/inflatable-dunnage-bags',
        permanent: true,
      },
      {
        source: '/products/corrugated-cargo-securing/ratchet-belts',
        destination: '/lashing-materials',
        permanent: true,
      },
      {
        source: '/products/corrugated-cargo-securing/container-lashing',
        destination: '/services/container-lashing-stuffing',
        permanent: true,
      },
    ]
  },
};


export default nextConfig;

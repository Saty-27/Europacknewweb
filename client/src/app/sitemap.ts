import { MetadataRoute } from 'next'
import { fetchAPI } from '@/lib/api'
import { getIndexableVideos } from '@/constants/videosData'
import { complianceGuides } from '@/constants/complianceGuides'
import { productsData } from '@/constants/productsData'
import { getAllProductSlugs } from '@/lib/productContentGenerator'
import { getFlatSeoRoutes, isFlatRouteIndexable } from '@/lib/flatSeoRoutes'
import { servicesData } from '@/data/servicesData'
import { getAllMockBlogs } from '@/data/allBlogs'
import { getCatalogProductPath } from '@/components/products/CatalogProductRoutePage'

// Static routes and hand-written articles don't change on a schedule. Stamping
// `new Date()` on every entry on every request told Google the whole site changes
// daily, which wrecks crawl-budget signalling — so they carry a fixed date that is
// bumped when the content actually changes. Only CMS-backed entries, which have a
// real updatedAt, get a live date.
const CONTENT_LAST_MODIFIED = new Date('2026-09-20T00:00:00.000Z')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://europackindia.com' // Should be your production URL
  const redirectedSitemapPaths = new Set([
    '/products/wooden-pallets',
    '/products/special-services/seaworthy-packing',
    '/products/wooden-pallets/four-way-pallet',
    '/products/pallet-systems/wooden-pallets',
    '/products/pallet-systems/cp1-pallets',
    '/products/pallet-systems/cp2-pallets',
    '/products/pallet-systems/metal-pallets',
    '/products/pallet-systems/plastic-pallets',
    '/products/pallet-systems/paper-pallets',
    '/products/wooden-boxes-crates/wooden-crates',
    '/products/wooden-boxes-crates/heavy-equipment-boxes',
    '/products/wooden-boxes-crates/plywood-boxes',
    '/products/wooden-boxes-crates/ispm-15-certified-boxes',
    '/products/protective-materials/vci-paper',
    '/products/protective-materials/vci-film',
    '/products/protective-materials/silica-gel',
    '/products/protective-materials/aluminum-foil',
    '/products/protective-materials/rust-preventive-spray',
    '/products/vacuum-wrapping/vacuum-packaging',
    '/products/vacuum-wrapping/shrink-wrapping',
    '/products/vacuum-wrapping/stretch-wrapping',
    '/products/corrugated-cargo-securing/corrugated-boxes',
    '/products/corrugated-cargo-securing/dunnage-bags',
    '/products/corrugated-cargo-securing/ratchet-belts',
    '/products/corrugated-cargo-securing/container-lashing',
  ])

  const isRedirectedUrl = (url: string) => {
    try {
      return redirectedSitemapPaths.has(new URL(url).pathname)
    } catch {
      return false
    }
  }

  // Static routes
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/products',
    '/blog',
    '/careers',
    '/contact',
    '/gallery',
    '/industries',
    '/company-facts'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // The two city pages. There are exactly two, they are hand-written, and they
  // are listed here one by one rather than generated from a list of cities —
  // deliberately, because a city array with a template behind it is how the
  // 7,700 doorway URLs came to exist in the first place. Adding a third means
  // writing a third page, not adding a string.
  const cityRoutes = [
    '/wooden-pallets-manufacturer-in-mumbai',
    '/wooden-pallets-manufacturer-in-vadodara',
    // The third, and written as the note above requires. Nashik earns a page
    // because it is a different supply problem rather than a different word:
    // the cargo descends the Thal ghat before it reaches JNPT, which changes
    // the bracing. Navi Mumbai was asked for and deliberately not added — it
    // is the same metropolitan region /seaworthy-packing already covers, so
    // the page would have been a near-duplicate before it was written.
    '/export-packing-in-nashik',
    // Pune earns its own page against Nashik's, not just against the head
    // terms: the district exports components on standing schedules, so its
    // page is about holding one specification across hundreds of repeat
    // consignments and building to a customer's own packing standard. No
    // paragraph is shared with the Nashik page.
    '/export-packing-in-pune',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // The nine service pages. They were never submitted — and until the params
  // bug in /services/[slug] was fixed they all returned 404, so nothing would
  // have been gained by submitting them anyway. Fumigation, ISPM-15 heat
  // treatment, palletization and on-site packing are commercial services with
  // real search demand that the site was entirely invisible for.
  const serviceRoutes = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // Only the routes that are actually indexable. Submitting a noindexed URL is a
  // contradictory instruction: the sitemap says "index this", the page says not to.
  // The generated catalog leaves stay crawlable and linked from /products — they
  // just stop being advertised. See isFlatRouteIndexable for which, and why.
  const flatSeoRoutes = getFlatSeoRoutes()
    .filter(isFlatRouteIndexable)
    .map((route) => ({
      url: `${baseUrl}/${route.slug}`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: route.slug === 'seaworthy-packing' ? 0.95 : 0.9,
    }));

  // The hand-written articles in src/data. They were never submitted before — the
  // sitemap only carried the 7,700 generated doorway stubs that have now been removed.
  //
  // One article ('post=3883', a leftover WordPress query string) has a slug that a
  // path segment can't carry: Next hands the route the percent-encoded form, so the
  // URL 404s. Don't submit a URL we know is dead — the slug needs renaming first.
  const articleRoutes = getAllMockBlogs()
    .filter((blog) => encodeURIComponent(blog.slug) === blog.slug)
    .map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  // Dynamic products (from CMS backend if any)
  //
  // CMS rows only. The 115 catalogue products are mirrored into the same
  // collection so the admin panel can edit them, but each already appears
  // here through its flat SEO route — including them again added 100 root
  // URLs to this file in one go, which is exactly the uncontrolled growth
  // this sitemap was trimmed to avoid. A retired product is dropped too.
  let productRoutes: any[] = []
  try {
    const productsRes = await fetchAPI('/products')
    if (productsRes.success) {
      productRoutes = (productsRes.data as any[])
        .filter((p) => p?.source !== 'catalog' && p?.active !== false)
        .map((p: any) => ({
        url: `${baseUrl}/${p.slug}`,
        lastModified: new Date(p.updatedAt || new Date()),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }))
    }
  } catch (e) {
    console.error('Sitemap: Failed to fetch products', e)
  }

  // Dynamic blogs
  let blogRoutes: any[] = []
  try {
    const blogsRes = await fetchAPI('/blogs?status=published')
    if (blogsRes.success) {
      blogRoutes = blogsRes.blogs.map((b: any) => ({
        url: `${baseUrl}/blog/${b.slug}`,
        lastModified: new Date(b.updatedAt || new Date()),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      }))
    }
  } catch (e) {
    console.error('Sitemap: Failed to fetch blogs', e)
  }

  // The ISPM-15 / treatment cluster. These are high priority deliberately: the
  // competitor who outranks us puts one URL in five on this topic and we had
  // none, and an exporter searching "ISPM-15 certification" is the same person
  // who then needs pallets and crates.
  const complianceRoutes = complianceGuides.map((g) => ({
    url: `${baseUrl}/${g.slug}`,
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Video pages that carry a written process. The library entries that are only
  // an embed are noindex, so they are left out here too — a sitemap should not
  // list a URL we are telling Google not to index.
  const videoRoutes = getIndexableVideos().map((v) => ({
    url: `${baseUrl}/videos/${v.slug}`,
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Dynamic job pages. Only active roles are listed, and the API only returns
  // active ones, so deactivating or deleting a role in the admin drops its URL
  // from the sitemap on the next revalidation — no manual step, and no sitemap
  // entry pointing at a 404.
  let jobRoutes: any[] = []
  try {
    const jobsRes = await fetchAPI('/jobs?active=true')
    if (jobsRes.success) {
      jobRoutes = (jobsRes.jobs || [])
        .filter((j: any) => j.slug)
        .map((j: any) => ({
          url: `${baseUrl}/careers/${j.slug}`,
          lastModified: new Date(j.updatedAt || new Date()),
          changeFrequency: 'weekly' as const,
          // Job pages turn over, but they reach Google's jobs index, which is a
          // far less contested surface than ordinary results.
          priority: 0.5,
        }))
    }
  } catch (e) {
    console.error('Sitemap: Failed to fetch jobs', e)
  }

  // The material-choice hub. Priority 0.9: it targets one of the four stated
  // priority keywords and is the parent of the five category pages.
  const industrialPalletsRoute = [
    {
      url: `${baseUrl}/industrial-pallets`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
  ]

  // The commercial page for the ISPM-15 search. The two explainers
  // (/ispm-15-certification, /heat-treatment-vs-fumigation) own the
  // informational query; this one is where a buyer sourcing compliant pallets
  // lands, so it carries the same priority as the other head-term pages.
  const ispm15PalletsRoute = [
    {
      url: `${baseUrl}/ispm-15-pallets`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
  ]

  // Written up from the job decks in the presentation library. Each one is a
  // real project documented photograph by photograph, so the content is
  // genuinely ours — the opposite of the generated pages this site removed.
  // One page per job, not one per slide: the decks average a couple of hundred
  // words of captions, and splitting those across three or four pages would
  // recreate thin content under a different name.
  const caseStudyRoutes = [
    '/transformer-bushing-packing',
    '/vci-packing',
    '/hazardous-cargo-packing',
    '/steel-coil-packing',
    '/gearbox-packing',
    '/earth-moving-equipment-packing',
    '/thermal-and-esd-covers',
    '/odc-packing',
    '/steam-turbine-packing',
    '/generator-stator-rotor-packing',
    '/drum-and-barrel-palletization',
    '/returnable-packaging',
    '/screen-and-panel-packing',
    '/spindle-and-shaft-packing',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const routes = [
    ...staticRoutes,
    ...industrialPalletsRoute,
    ...ispm15PalletsRoute,
    ...caseStudyRoutes, 
    ...cityRoutes,
    ...serviceRoutes,
    ...flatSeoRoutes,
    ...articleRoutes,
    ...productRoutes, 
    ...blogRoutes,
    ...jobRoutes,
    ...videoRoutes,
    ...complianceRoutes
  ]

  return Array.from(new Map(routes.map((route) => [route.url, route])).values())
    .filter((route) => !isRedirectedUrl(route.url))
}

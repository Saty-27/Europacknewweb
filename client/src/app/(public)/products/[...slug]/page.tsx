import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { fetchAPI } from '../../../../lib/api';
import { getCatalogProductPath } from '@/components/products/CatalogProductRoutePage';
import { getFlatSeoRoute, getProductFlatSlug } from '@/lib/flatSeoRoutes';

/**
 * Looks up a product added in the admin panel, to decide whether this address
 * forwards somewhere real or answers 404.
 *
 * Catalogue rows are excluded deliberately: they come from the catalogue file,
 * and are mirrored into the same collection only so the admin panel can edit
 * them. Their address is /<product-name> and the two-segment branch above
 * already forwards there.
 */
async function getCmsProduct(slug: string) {
  try {
    const res = await fetchAPI(`/products/slug/${slug}`, { next: { revalidate: 0 } });
    const data = res.success ? res.data : null;
    if (!data || data.source === 'catalog') return null;
    return data;
  } catch {
    return null;
  }
}


/**
 * Nothing is prebuilt here any more. Every catalogue product lives at
 * /<product-name>, and this route only sends the old nested URL there, so
 * there is no page worth generating ahead of time.
 */
export async function generateStaticParams() {
  return [];
}

// ────────────────────────────────────────────────────
// METADATA
// ────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;

  // A nested catalogue URL redirects before anything renders, so building its
  // full metadata would be work nobody ever sees.
  if (slug.length === 2) {
    return { robots: { index: false, follow: true } };
  }

  // CMS product: /products/[slug]
  const cmsSlug = slug[0];
  const product = await getCmsProduct(cmsSlug);
  if (!product) return { title: 'Product Not Found - Europack', robots: { index: false, follow: false } };
  return {
    title: `${product.title} - Industrial Packaging - Europack`,
    description: product.description,
    openGraph: { title: product.title, description: product.description, images: [product.image].filter(Boolean) },
  };
}

// ────────────────────────────────────────────────────
// PAGE COMPONENT
// ────────────────────────────────────────────────────
export default async function ProductCatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  /**
   * Every product has one address: /<product-name>.
   *
   * A product used to be reachable at /products/<category>/<name> as well,
   * with a canonical tag pointing at the short URL. A canonical is a hint —
   * Google is free to ignore it, and two URLs for one product still split the
   * signals between them. A permanent redirect is not a hint: the long URL
   * stops existing, and everything it had earned moves to the short one.
   *
   * These URLs are no longer linked from anywhere on the site, so this only
   * catches old links, bookmarks and whatever is still in the index.
   */
  if (slug.length === 2) {
    const [category, productSlug] = slug;
    const flatSlug = getProductFlatSlug(category, productSlug);
    // Redirecting a URL that was never a product onto one that does not exist
    // would turn a plain 404 into a redirect that ends in a 404. Only send
    // them somewhere real.
    if (!getFlatSeoRoute(flatSlug)) notFound();
    permanentRedirect(getCatalogProductPath(category, productSlug));
  }

  // ── ONE segment ─ a product added in the admin panel ──────────────────
  if (slug.length === 1) {
    const cmsSlug = slug[0];
    // Same rule for products added in the admin panel: they answer at
    // /<product-name> too, so this address only forwards.
    const product = await getCmsProduct(cmsSlug);
    // A real 404, not a 200 carrying a "not found" page: a soft 404 keeps the
    // URL in the index and invites Google to crawl it again.
    if (!product) notFound();
    permanentRedirect(`/${cmsSlug}`);
  }

  // Fallback
  notFound();
}


import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Package } from 'lucide-react';
import { fetchAPI } from '../../../../lib/api';
import { productsData } from '../../../../constants/productsData';
import {
  getAllProductSlugs,
} from '../../../../lib/productContentGenerator';
import CatalogProductRoutePage, { buildCatalogProductMetadata } from '@/components/products/CatalogProductRoutePage';
import ProductDetailClient from './ProductDetailClient';

// ────────────────────────────────────────────────────
// CMS PRODUCT HELPERS (single-slug: /products/cms-slug)
// ────────────────────────────────────────────────────
/**
 * Single-segment /products/<slug> serves CMS-only products.
 *
 * Catalogue rows are excluded deliberately. They are mirrored into the same
 * collection so the admin panel can edit them, but each already has its real
 * page at /products/<category>/<slug> and a flat route besides. Letting them
 * answer here too would publish a thin third copy of all 115 — three URLs
 * competing for one query, which is the duplication this site has spent a
 * long time removing.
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

async function getAllCmsProducts() {
  try {
    const res = await fetchAPI('/products', { next: { revalidate: 0 } });
    const rows = res.success ? res.data : [];
    return Array.isArray(rows) ? rows.filter((p: any) => p?.source !== 'catalog') : [];
  } catch {
    return [];
  }
}

// ────────────────────────────────────────────────────
// STATIC PARAMS: all 130+ catalog products
// ────────────────────────────────────────────────────
export async function generateStaticParams() {
  return getAllProductSlugs(productsData).map(({ category, productSlug }) => ({
    slug: [category, productSlug],
  }));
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

  if (slug.length === 2) {
    // Catalog product: /products/[category]/[productSlug]
    const [category, productSlug] = slug;
    return await buildCatalogProductMetadata(category, productSlug);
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

  // ── TWO segments ─ catalog product ──────────────────
  if (slug.length === 2) {
    const [category, productSlug] = slug;
    return <CatalogProductRoutePage categorySlug={category} productSlug={productSlug} />;
  }

  // ── ONE segment ─ CMS product ─────────────────────
  if (slug.length === 1) {
    const cmsSlug = slug[0];
    const [product, allProducts] = await Promise.all([getCmsProduct(cmsSlug), getAllCmsProducts()]);
    // A real 404, not a 200 carrying a "not found" page: a soft 404 keeps the
    // URL in the index and invites Google to crawl it again.
    if (!product) notFound();
    return <ProductDetailClient product={product} allProducts={allProducts} />;
  }

  // Fallback
  notFound();
}

function ProductNotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-12 text-center bg-slate-50 m-8 rounded-[60px]">
      <div className="w-24 h-24 bg-orange-100 rounded-3xl flex items-center justify-center text-[#FF6600] mx-auto mb-8">
        <Package size={48} />
      </div>
      <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Product Not Found</h2>
      <p className="text-slate-500 max-w-md mx-auto mb-10 font-medium">
        The product you are looking for might have been archived or moved to a different category.
      </p>
      <Link href="/products" className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-[#FF6600] transition-all no-underline">
        Browse All Products
      </Link>
    </div>
  );
}

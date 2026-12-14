import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { productsData } from '@/constants/productsData';
import {
  findProductBySlug,
  generateProductContent,
  getAllProductSlugs,
} from '@/lib/productContentGenerator';
import ProductSubDetailClient from '@/app/(public)/products/[...slug]/ProductSubDetailClient';
import { getFlatSeoRoute, getProductFlatSlug, isFlatRouteIndexable } from '@/lib/flatSeoRoutes';
import { getCatalog, isProductHidden } from '@/lib/catalogSource';

export function getCatalogProductPath(categorySlug: string, productSlug: string) {
  return `/${getProductFlatSlug(categorySlug, productSlug)}`;
}

export function getCatalogProductStaticParams() {
  return getAllProductSlugs(productsData);
}

/**
 * Reads the overlaid catalogue, so an edit made in the admin panel shows on
 * this page. `getCatalog` falls back to the file on any failure, so the page
 * renders either way.
 *
 * Static params above still come from the FILE, deliberately: which URLs
 * exist is a structural fact, and letting a database row decide it would mean
 * a failed query could un-build pages that are already indexed.
 */
export async function getCatalogProductPageData(categorySlug: string, productSlug: string) {
  const catalog = await getCatalog();
  const result =
    findProductBySlug(categorySlug, productSlug, catalog) ??
    // Hidden or newly added products are no longer in the merged catalogue;
    // fall back to the file so the URL still resolves rather than 404ing.
    findProductBySlug(categorySlug, productSlug, productsData);
  if (!result) return null;

  const { product, category, subCategory } = result;
  // Same flat slug the canonical uses, so the nested URL shows the same FAQs
  // (and the same FAQPage schema) as the page it canonicalises to.
  const content = generateProductContent(product, category, getProductFlatSlug(categorySlug, productSlug));
  const relatedProducts = category.subCategories
    .flatMap((sub) => sub.products)
    .filter((item) => item.id !== product.id)
    .slice(0, 6);

  return { product, category, subCategory, content, relatedProducts };
}

export async function buildCatalogProductMetadata(categorySlug: string, productSlug: string): Promise<Metadata> {
  const data = await getCatalogProductPageData(categorySlug, productSlug);
  if (!data) return { title: 'Product Not Found - Europack', robots: { index: false, follow: false } };

  const { product, content } = data;
  const canonical = getCatalogProductPath(categorySlug, productSlug);

  // This nested URL already canonicalises to the flat one. When the flat page is
  // noindexed, say so here too rather than leaving an indexable URL pointing its
  // canonical at a page that refuses indexing — that is a contradiction Google
  // resolves by guessing.
  const flatRoute = getFlatSeoRoute(canonical.replace(/^\//, ''));
  // Retiring a product in the admin panel deindexes its page rather than
  // deleting it: the URL keeps working for anyone holding a link, but it
  // leaves the index and the sitemap.
  const retired = await isProductHidden(productSlug);
  const noindex = retired || (flatRoute ? !isFlatRouteIndexable(flatRoute) : false);

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      images: [product.img].filter(Boolean),
      type: 'website',
      url: canonical,
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
    },
    alternates: { canonical },
  };
}

export default async function CatalogProductRoutePage({
  categorySlug,
  productSlug,
}: {
  categorySlug: string;
  productSlug: string;
}) {
  const data = await getCatalogProductPageData(categorySlug, productSlug);
  if (!data) notFound();

  return (
    <ProductSubDetailClient
      product={data.product}
      category={data.category}
      subCategory={data.subCategory}
      content={data.content}
      relatedProducts={data.relatedProducts}
    />
  );
}

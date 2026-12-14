import { productsData, type Category, type Product, type PalletSpec } from '@/constants/productsData';
import { API_URL } from '@/lib/api';

/**
 * The catalogue the site renders: productsData.ts with the admin panel's
 * edits laid over it.
 *
 * The file stays the source of truth and the database is an overlay. That
 * direction is deliberate. These 115 products generate the catalogue pages,
 * the 47 indexable flat routes, their FAQs and the sitemap, so if the
 * database were authoritative then an empty collection, a failed query or a
 * database that is simply down would blank the catalogue and drop every one
 * of those URLs out of the sitemap at once. As an overlay the worst case is
 * that an edit does not show yet — the pages keep rendering exactly as they
 * do today.
 *
 * What an overlay row can do:
 *   - change title, subtitle, image, feature bullets, spec table, SEO title, H1
 *   - hide the product, with active: false
 * What it cannot do:
 *   - delete the underlying page, which is why the admin's Delete on a
 *     catalogue row deactivates rather than destroys
 */

export interface CatalogOverlayRow {
  slug: string;
  source?: string;
  title?: string;
  subTitle?: string;
  description?: string;
  image?: string;
  features?: string[];
  specTable?: { key: string; value: string }[];
  seoTitle?: string;
  h1?: string;
  active?: boolean;
}

/** Blank strings must not wipe a real value from the file. */
function pick<T>(override: T | undefined | null, fallback: T): T {
  if (override === undefined || override === null) return fallback;
  if (typeof override === 'string' && override.trim() === '') return fallback;
  if (Array.isArray(override) && override.length === 0) return fallback;
  return override;
}

function applyRow(p: Product, row: CatalogOverlayRow): Product {
  const spec: PalletSpec | undefined =
    row.specTable && row.specTable.length
      ? (Object.fromEntries(
          row.specTable.filter((r) => r?.key && r?.value).map((r) => [r.key, r.value])
        ) as PalletSpec)
      : p.spec;

  return {
    ...p,
    name: pick(row.title, p.name),
    subTitle: pick(row.subTitle ?? row.description, p.subTitle),
    img: pick(row.image, p.img),
    specs: pick(row.features, p.specs),
    seoTitle: pick(row.seoTitle, p.seoTitle) as string | undefined,
    h1: pick(row.h1, p.h1) as string | undefined,
    spec,
  };
}

/** Merge rows onto the file. Pure, so it can be unit-reasoned about. */
export function mergeCatalog(rows: CatalogOverlayRow[]): Category[] {
  if (!rows || rows.length === 0) return productsData;

  const bySlug = new Map<string, CatalogOverlayRow>();
  for (const r of rows) if (r?.slug) bySlug.set(r.slug, r);

  return productsData.map((cat) => ({
    ...cat,
    subCategories: cat.subCategories.map((sub) => ({
      ...sub,
      products: sub.products
        .filter((p) => bySlug.get(p.id)?.active !== false)
        .map((p) => {
          const row = bySlug.get(p.id);
          return row ? applyRow(p, row) : p;
        }),
    })),
  // A category whose products were all hidden should not render as an empty shell.
  })).filter((cat) => cat.subCategories.some((s) => s.products.length > 0));
}

/**
 * Server-side only. Fetched directly rather than through fetchAPI so the
 * timeout stays short: a slow database must not hold up a page render, and
 * falling back to the file is always a correct answer.
 */
export async function getCatalog(): Promise<Category[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`${API_URL}/products?source=catalog&limit=1000`, {
      signal: controller.signal,
      next: { revalidate: 300 },
    });
    clearTimeout(timer);
    if (!res.ok) return productsData;
    const json = await res.json();
    const rows: CatalogOverlayRow[] = json?.data || json?.products || [];
    return mergeCatalog(Array.isArray(rows) ? rows : []);
  } catch {
    // Database down, slow or empty — the file is still a complete catalogue.
    return productsData;
  }
}

/**
 * True when the admin panel has retired this product.
 *
 * Retiring deindexes and delists rather than deleting: the page keeps
 * answering 200 for anyone holding a link or a bookmark, which is what you
 * want for a URL that has been in the index, while it drops out of the
 * catalogue listing and the sitemap.
 */
export async function isProductHidden(slug: string): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`${API_URL}/products?source=catalog&limit=1000`, {
      signal: controller.signal,
      next: { revalidate: 300 },
    });
    clearTimeout(timer);
    if (!res.ok) return false;
    const json = await res.json();
    const rows: CatalogOverlayRow[] = json?.data || [];
    const row = Array.isArray(rows) ? rows.find((r) => r?.slug === slug) : undefined;
    return row?.active === false;
  } catch {
    // Unknown means visible: never hide a page because a query failed.
    return false;
  }
}

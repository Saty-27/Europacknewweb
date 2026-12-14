import React from 'react';
import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';
import { getCatalog } from '@/lib/catalogSource';

export const metadata: Metadata = {
  alternates: { canonical: 'https://europackindia.com/products' },
  title: 'Industrial Products Catalog | Europack - Master Supply Chain Solutions',
  description: 'Pro-grade industrial packaging catalog. Explore 23 categories and 130+ products including ISPM-15 wooden pallets, metal pallets, plastic pallets, and specialized engineering systems.',
};

/**
 * Revalidated rather than rendered per request: the catalogue changes when
 * somebody edits it in the admin panel, which is rare, and this page is one
 * of the most visited on the site.
 */
export const revalidate = 300;

export default async function ProductsPage() {
  const catalog = await getCatalog();
  return <ProductsClient catalog={catalog} />;
}

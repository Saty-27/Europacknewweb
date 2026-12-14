import type { Metadata } from 'next';

/**
 * blog/page.tsx is a client component, so it cannot export `metadata` — which is
 * why /blog was served with the homepage's title and description. The article
 * route below has its own generateMetadata and is unaffected by this layout.
 */
export const metadata: Metadata = {
  title: 'Industrial Packaging Guides & Technical Insights | Europack',
  description:
    'Technical guides on wooden pallets, ISPM-15 heat treatment, seaworthy packing, VCI corrosion protection and corrugated boxes, written by Europack’s packaging engineers.',
  alternates: { canonical: 'https://europackindia.com/blog' },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

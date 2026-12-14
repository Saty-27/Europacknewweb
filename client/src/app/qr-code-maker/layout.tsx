import type { Metadata } from 'next';

/**
 * The maker and viewer are a private share surface, not public pages. They are
 * kept out of the index — and out of the sitemap — because a QR profile can
 * expose the internal presentation library, which holds customer-confidential
 * decks.
 */
export const metadata: Metadata = {
  title: 'QR Code Maker | Europack',
  description: 'Build the profile behind your Europack QR code.',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

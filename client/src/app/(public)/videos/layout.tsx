import type { Metadata } from 'next';

/** videos/page.tsx is a client component and cannot export `metadata`, so this
 *  page was served with the homepage's title and description. */
export const metadata: Metadata = {
  title: 'Packing & Palletisation Videos | Europack',
  description:
    'Watch Europack’s on-site export packing, crating, palletisation and container lashing work filmed at customer plants in Mumbai and Vadodara.',
  alternates: { canonical: 'https://europackindia.com/videos' },
};

export default function VideosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from 'next';

/** contact/page.tsx is a client component and cannot export `metadata`, so this
 *  page was served with the homepage's title and description. */
export const metadata: Metadata = {
  title: 'Contact Europack | Industrial Packaging in Mumbai & Vadodara',
  description:
    'Request a quote for wooden pallets, export crates, seaworthy packing or VCI protection. Europack works from Mumbai and Vadodara and delivers across India.',
  alternates: { canonical: 'https://europackindia.com/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

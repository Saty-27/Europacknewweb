import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Europack',
  description: 'Links, videos, products and presentations from Europack.',
  // Private share surface — see the note in qr-code-maker/layout.tsx.
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

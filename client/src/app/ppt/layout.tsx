import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Presentation Library',
  // Belt and braces alongside robots.txt: this route must never be indexed.
  robots: { index: false, follow: false, nocache: true },
};

export default function PptLayout({ children }: { children: React.ReactNode }) {
  return children;
}

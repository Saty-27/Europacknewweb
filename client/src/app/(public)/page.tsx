import { Metadata } from 'next';
import NewHomepageClient from './HomepageClient';

export const metadata: Metadata = {
  alternates: { canonical: 'https://europackindia.com/' },
  title: "Europack - India’s Largest Industrial Packaging Experts",
  description: "Europack is India's trusted leader in ISPM-15 certified wooden crates, wooden pallets, corrugated boxes, dunnage bags, and precision industrial packaging. 33+ years, 3000+ customers.",
  openGraph: {
    title: "Europack - India’s Largest Industrial Packaging Experts",
    description: "India's trusted leader in ISPM-15 certified industrial packaging. 3000+ customers, 33+ years.",
    siteName: "Europack",
    type: "website"
  }
};

/*
 * The Organization and WebSite nodes that used to be declared here are gone,
 * not moved. `layout.tsx` already emits both inside a proper `@graph`, with
 * `@id`s (`#organization`, `#website`, `#localbusiness`), the logo as an
 * ImageObject, the LinkedIn `sameAs`, the postal address and all four factory
 * locations.
 *
 * These two had no `@id`, so Google could not reconcile them with that graph
 * and read them as separate, competing entities — on the one page that matters
 * most for working out who this business is. Worse, the duplicate Organization
 * carried a different phone number (+91-98190-30303) from the one in the graph
 * (+91-9820090775), which appears nowhere else in the codebase. A homepage that
 * states two phone numbers for the same company undermines exactly the NAP
 * consistency the Mumbai local pack is decided on.
 */

export default function Home() {
  return (
    <>
      <NewHomepageClient />
    </>
  );
}

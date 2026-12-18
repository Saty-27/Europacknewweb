import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import PageTracker from "@/components/shared/PageTracker";
import { Suspense } from "react";
import { fetchAPI } from "../lib/api";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  // The token of the Search Console property as of December 2026. The CMS
  // field below overrides it when set; it is empty today, so this is what
  // actually ships. The previous token belonged to a property that was
  // deleted, which made it verify nothing.
  let googleVerification = 'AJB51Zt0wma1_RXMUgLWHDFnFQadoZ9mYC58FAs0obo';
  let yahooVerification = '';
  let bingVerification = '';

  try {
    const res = await fetchAPI('/site-settings');
    if (res && res.success && res.data) {
      // The CMS field had a whole `<meta ... />` tag pasted into it, so Next
      // emitted a second verification meta whose content was escaped HTML.
      // Take the token out of whatever shape the field is in.
      const raw = res.data.googleSiteVerification;
      if (raw) {
        const tagged = /content\s*=\s*["']([^"']+)["']/i.exec(raw);
        const token = (tagged ? tagged[1] : raw).trim();
        if (token && !token.includes('<')) googleVerification = token;
      }
      yahooVerification = res.data.yahooSiteVerification || '';
      bingVerification = res.data.bingSiteVerification || '';
    }
  } catch (err) {
    console.error("Failed to fetch dynamic site-settings metadata:", err);
  }

  const baseMetadata: Metadata = {
    metadataBase: new URL('https://europackindia.com'),
    title: "Europack - India’s Largest Industrial Packaging Experts",
    description: "Europack is India's trusted leader in ISPM-15 certified wooden crates, wooden pallets, corrugated boxes, dunnage bags, and precision industrial packaging. 33+ years, 3000+ clients.",
  // No `keywords` meta. Google has ignored it since 2009, Bing treats a stuffed
  // one as a spam signal, and this domain has a doorway-page history that makes
  // gratuitous spam signals a bad trade. The homepage's copy carried deliberate
  // misspellings ("Euroapack", "EuropackIndia") to catch typo searches — exactly
  // the pattern not worth carrying for zero ranking value.
    openGraph: {
      title: "Europack - India’s Largest Industrial Packaging Experts",
      description: "India's trusted leader in ISPM-15 certified industrial packaging. 3000+ clients, 33+ years.",
      siteName: "Europack",
      type: "website"
    },
    icons: {
      icon: '/images/logo/favicon.png',
    },
    verification: {
      google: googleVerification,
      yahoo: yahooVerification,
      ...(bingVerification ? { other: { 'msvalidate.01': [bingVerification] } } : {})
    }
  };

  return baseMetadata;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let googleAnalyticsId = '';
  try {
    const res = await fetchAPI('/site-settings');
    if (res && res.success && res.data) {
      googleAnalyticsId = res.data.googleAnalyticsId || '';
    }
  } catch (err) {
    console.error("Failed to fetch dynamic site-settings in layout:", err);
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          The google-site-verification meta is emitted once, by
          `verification.google` in generateMetadata above. A hardcoded copy here
          meant the page carried two of them.
        */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        {googleAnalyticsId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${googleAnalyticsId}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
        {/*
          Microsoft Clarity — heatmaps and session replay. The ?ref=bwt on the
          tag URL is what links this project to Bing Webmaster Tools, so the
          Clarity data shows up there alongside the search reports.

          Loaded the same way as gtag above, i.e. unconditionally. Note that the
          cookie banner writes a `cookie-consent` value to localStorage and
          nothing currently reads it, so neither this nor Google Analytics is
          actually gated by it. Clarity records session replays, which is a
          bigger ask than page views — if that banner is ever meant to mean
          something, this is the first script that should respect it.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "ypu737axe5");
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://europackindia.com/#website",
                  "url": "https://europackindia.com/",
                  "name": "Europack",
                  "description": "India's trusted leader in ISPM-15 certified industrial packaging.",
                  "publisher": {
                    "@id": "https://europackindia.com/#organization"
                  },
                  "potentialAction": [{
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate": "https://europackindia.com/search?q={search_term_string}"
                    },
                    "query-input": "required name=search_term_string"
                  }],
                  "inLanguage": "en-US"
                },
{
                  // The head office as a place of business, on every page.
                  //
                  // It was previously declared only on the two city pages, i.e.
                  // 2 of 187. Competitors ranking for the local terms carry a
                  // LocalBusiness node site-wide, and there is no reason not to:
                  // the address is real, verified against the company's own card
                  // and its Google Business Profile listing.
                  //
                  // The @id is stable and site-wide, and the Mumbai city page
                  // reuses this exact @id rather than minting a second node, so
                  // the two describe one entity instead of competing.
                  "@type": "LocalBusiness",
                  "@id": "https://europackindia.com/#localbusiness",
                  "name": "Europack",
                  "url": "https://europackindia.com/",
                  "image": "https://europackindia.com/images/logo/logo.png",
                  "telephone": "+91-9820090775",
                  "email": "sales@europackindia.in",
                  "parentOrganization": { "@id": "https://europackindia.com/#organization" },
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "101, ML Spaces, Railway Station Rd, near Vile Parle, above Bharat Bank, Navpada, Kamala Nagar, Vile Parle West",
                    "addressLocality": "Mumbai",
                    "addressRegion": "Maharashtra",
                    "postalCode": "400056",
                    "addressCountry": "IN"
                  },
                  // Hemant Wooden Packaging, who outrank us on every shared
                  // query, carry GeoCoordinates on every page and we carried
                  // none. It is a modest signal on its own, but it is one of
                  // the few local ones that costs nothing to supply.
                  // NOTE: this is the Vile Parle West / 400056 locality centre.
                  // Replace it with the exact pin from the Google Business
                  // Profile once that profile exists — the profile is what
                  // actually drives the local pack; this only corroborates it.
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 19.0994,
                    "longitude": 72.8434
                  },
                  "openingHoursSpecification": [{
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
                    "opens": "09:00",
                    "closes": "19:00"
                  }],
                  "areaServed": [
                    { "@type": "City", "name": "Mumbai" },
                    { "@type": "City", "name": "Navi Mumbai" },
                    { "@type": "City", "name": "Thane" },
                    { "@type": "City", "name": "Bhiwandi" },
                    { "@type": "City", "name": "Pune" },
                    { "@type": "City", "name": "Nashik" },
                    { "@type": "City", "name": "Vadodara" }
                  ]
                },
                {
                  "@type": "Organization",
                  "@id": "https://europackindia.com/#organization",
                  "name": "Europack",
                  "url": "https://europackindia.com/",
                  "logo": {
                    "@type": "ImageObject",
                    "inLanguage": "en-US",
                    "@id": "https://europackindia.com/#/schema/logo/image/",
                    "url": "https://europackindia.com/images/logo/logo.png",
                    "contentUrl": "https://europackindia.com/images/logo/logo.png",
                    "width": 500,
                    "height": 150,
                    "caption": "Europack Logo"
                  },
                  "image": {
                    "@id": "https://europackindia.com/#/schema/logo/image/"
                  },
                  "sameAs": [
                    "https://www.linkedin.com/company/europack/"
                  ],
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+91-9820090775",
                    "contactType": "sales",
                    "areaServed": "IN",
                    "availableLanguage": ["English", "Hindi"]
                  },
                  "email": "sales@europackindia.in",
                  // Head office, in the form the Google Business Profile listing
                  // states it. NAP matching is literal, so this string is kept
                  // identical to the one in CityJsonLd and the footer.
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "101, ML Spaces, Railway Station Rd, near Vile Parle, above Bharat Bank, Navpada, Kamala Nagar, Vile Parle West",
                    "addressLocality": "Mumbai",
                    "addressRegion": "Maharashtra",
                    "postalCode": "400056",
                    "addressCountry": "IN"
                  },
                  // The four manufacturing sites, transcribed from the company's
                  // own card. These say where Europack operates — they are what
                  // lets a search engine resolve the business to four real places
                  // instead of one. Deliberately Place nodes under the one
                  // Organization, never separate LocalBusiness entities: a factory
                  // is not a branch that takes walk-in customers, and minting a
                  // storefront per site is how local profiles get suspended.
                  "location": [
                    {
                      "@type": "Place",
                      "name": "Europack Factory 1 — Mumbai",
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "3rd Lane, Gulabshah Estate",
                        "addressLocality": "Mumbai",
                        "addressRegion": "Maharashtra",
                        "postalCode": "400070",
                        "addressCountry": "IN"
                      }
                    },
                    {
                      "@type": "Place",
                      "name": "Europack Factory 2 — Bhiwandi",
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "Gala No. A-11/1-4, Shakti Industrial Complex, Vadu Navghar, Kaman, Vasai Road",
                        "addressLocality": "Bhiwandi",
                        "addressRegion": "Maharashtra",
                        "postalCode": "421302",
                        "addressCountry": "IN"
                      }
                    },
                    {
                      "@type": "Place",
                      "name": "Europack Factory 3 — Jamshedpur",
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "Krishnapur, near Soma Puff Metal, Adityapur Industrial Area, Phase 1, Plot No. 10, Adityapur",
                        "addressLocality": "Jamshedpur",
                        "addressRegion": "Jharkhand",
                        "postalCode": "381014",
                        "addressCountry": "IN"
                      }
                    },
                    {
                      "@type": "Place",
                      "name": "Europack Factory 4 — Vadodara",
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "G.J. Patel Estate, Plot No. 42/B, Harni Dena Road, Dena Chokadi, NH 48",
                        "addressLocality": "Vadodara",
                        "addressRegion": "Gujarat",
                        "postalCode": "390022",
                        "addressCountry": "IN"
                      }
                    }
                  ]
                }
              ]
            })
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
        <Toaster position="top-right" />
        <Suspense fallback={null}>
          <PageTracker />
        </Suspense>
        {children}
      </body>
    </html>
  );
}

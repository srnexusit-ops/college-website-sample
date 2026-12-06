import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Ticker } from "@/components/layout/Ticker";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnquireButton } from "@/components/layout/EnquireButton";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.address.city}`, template: `%s | ${site.shortName} ${site.address.city}` },
  description: site.description,
  keywords: ["engineering college Bhubaneswar", "B.Tech admission Odisha", "M.Tech", "MBA", "NAAC A+ college", site.shortName],
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: site.url, title: site.name, description: site.description, images: [{ url: "/images/og-image.svg", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  alternates: { canonical: site.url },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#14365C" };

// Structured data: CollegeOrUniversity (schema.org)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: `${site.url}/favicon.svg`,
  description: site.description,
  foundingDate: String(site.established),
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: site.address.countryCode },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  parentOrganization: { "@type": "CollegeOrUniversity", name: site.affiliation },
  sameAs: Object.values(site.social),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal animations only when JS is available, so content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand-800 focus:shadow-lg">Skip to main content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Ticker />
        <Navbar />
        <main id="main" tabIndex={-1} className="focus:outline-none">{children}</main>
        <Footer />
        <EnquireButton />
      </body>
    </html>
  );
}

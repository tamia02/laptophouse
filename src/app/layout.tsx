import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import { business } from "@/lib/site-data";

const notoHindi = Noto_Sans_Devanagari({
  variable: "--font-noto-hindi",
  subsets: ["devanagari"],
  display: "swap",
});

const siteUrl = "https://www.laptophousekanpur.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Laptop House Kanpur | लैपटॉप हाउस — Best Laptop Store in Civil Lines",
    template: "%s | Laptop House Kanpur",
  },
  description:
    "Laptop House (लैपटॉप हाउस) — Kanpur's most trusted laptop store since 2009. New & pre-owned laptops, genuine accessories, expert repairs. 4.7★ rated, 1,533+ reviews. Somdutt Plaza, Civil Lines, Kanpur. Call, WhatsApp or visit today.",
  keywords: [
    "laptop store Kanpur",
    "laptop shop Civil Lines Kanpur",
    "Laptop House Kanpur",
    "लैपटॉप हाउस कानपुर",
    "laptop repair Kanpur",
    "laptop dealer Somdutt Plaza",
    "second hand laptop Kanpur",
    "buy laptop Kanpur",
  ],
  authors: [{ name: "Laptop House" }],
  openGraph: {
    title: "Laptop House Kanpur | लैपटॉप हाउस",
    description:
      "Kanpur's most trusted laptop destination since 2009 — 4.7★, 1,533+ reviews. Civil Lines, Kanpur.",
    url: siteUrl,
    siteName: "Laptop House Kanpur",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Laptop House Kanpur | लैपटॉप हाउस",
    description:
      "Kanpur's most trusted laptop destination since 2009 — 4.7★, 1,533+ reviews.",
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ElectronicsStore",
  name: "Laptop House",
  alternateName: "लैपटॉप हाउस",
  image: `${siteUrl}/og-image.jpg`,
  telephone: "+91-8957197878",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "UGC 6, Second Floor, Somdutt Plaza, Civil Lines",
    addressLocality: "Kanpur",
    addressRegion: "Uttar Pradesh",
    postalCode: "208001",
    addressCountry: "IN",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
  },
  openingHoursSpecification: business.hours
    .filter((h) => !h.closed)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: "11:00",
      closes: "20:00",
    })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${notoHindi.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyCTA />
      </body>
    </html>
  );
}

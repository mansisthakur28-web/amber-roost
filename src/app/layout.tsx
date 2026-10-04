import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cafeConfig } from "@/data/cafe";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { MobileActionBar } from "@/components/layout/MobileActionBar";

const serifFont = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#231B15",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(cafeConfig.seo.siteUrl),
  title: {
    default: `${cafeConfig.name} | Specialty Coffee & Sourdough Kitchen in Bhopal`,
    template: `%s | ${cafeConfig.name}`,
  },
  description: cafeConfig.seo.description,
  keywords: cafeConfig.seo.keywords,
  authors: [{ name: cafeConfig.name }],
  creator: cafeConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: cafeConfig.seo.siteUrl,
    title: cafeConfig.name,
    description: cafeConfig.seo.description,
    siteName: cafeConfig.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85",
        width: 1200,
        height: 630,
        alt: `${cafeConfig.name} - Artisan Roastery & Kitchen in Bhopal`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: cafeConfig.name,
    description: cafeConfig.seo.description,
    images: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data Schema for LocalBusiness (CafeOrCoffeeShop)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: cafeConfig.name,
    image: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85",
    ],
    telephone: cafeConfig.phone,
    email: cafeConfig.email,
    priceRange: "₹₹",
    servesCuisine: ["Specialty Coffee", "Sourdough Bakes", "Continental", "Pastas"],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${cafeConfig.address.line1}, ${cafeConfig.address.line2}`,
      addressLocality: cafeConfig.address.city,
      addressRegion: cafeConfig.address.state,
      postalCode: cafeConfig.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: cafeConfig.geo.latitude,
      longitude: cafeConfig.geo.longitude,
    },
    url: cafeConfig.seo.siteUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:00",
        closes: "22:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "23:30",
      },
    ],
    sameAs: [
      cafeConfig.social.instagramUrl,
      cafeConfig.social.facebookUrl,
    ],
    hasMenu: `${cafeConfig.seo.siteUrl}/menu`,
  };

  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#F7F4EE] text-[#231B15] selection:bg-terracotta-500/20 selection:text-espresso-950">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
        <MobileActionBar />
      </body>
    </html>
  );
}

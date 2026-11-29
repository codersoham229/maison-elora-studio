import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SALON_INFO } from "@/data/salonData";

export const viewport: Viewport = {
  themeColor: "#151312",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Maison Élora Studio | Luxury Haute Coiffure, Beauty & Spa Sanctuary",
  description:
    "An editorial haven for bespoke hair artistry, couture coloring, rejuvenating facial rituals, and bridal excellence in Indiranagar, Bengaluru. Experience mindful luxury personal care at Maison Élora Studio.",
  keywords: [
    "luxury salon Bengaluru",
    "Maison Élora Studio",
    "haute coiffure",
    "French balayage",
    "bridal hair and makeup",
    "caviar hair treatment",
    "24K gold facial",
    "Indiranagar salon",
    "premium personal care",
  ],
  authors: [{ name: "Maison Élora Studio" }],
  creator: "Maison Élora Studio",
  publisher: "Smritora Showcase",
  metadataBase: new URL("https://maison-elora-demo.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Maison Élora Studio | Luxury Haute Coiffure & Beauty Sanctuary",
    description:
      "Bespoke hair design, master colorists, and couture beauty rituals crafted with editorial elegance.",
    url: "https://maison-elora-demo.vercel.app",
    siteName: "Maison Élora Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Maison Élora Studio Luxury Salon Interior",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Élora Studio | Luxury Haute Coiffure & Beauty",
    description:
      "Bespoke hair design, master colorists, and couture beauty rituals.",
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: SALON_INFO.name,
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    telephone: SALON_INFO.phone,
    email: SALON_INFO.email,
    priceRange: "₹₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SALON_INFO.address.line1}, ${SALON_INFO.address.line2}`,
      addressLocality: SALON_INFO.address.city,
      addressRegion: SALON_INFO.address.state,
      postalCode: SALON_INFO.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.9784,
      longitude: 77.6408,
    },
    url: "https://maison-elora-demo.vercel.app",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "11:00",
        closes: "19:00",
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="font-sans antialiased bg-elora-ivory text-elora-noir selection:bg-elora-champagne selection:text-elora-noir min-h-screen flex flex-col"
      >
        {children}
      </body>
    </html>
  );
}

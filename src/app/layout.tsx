import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Best Ladies Tailor in Thoothukudi | Bridal Blouse & Aari Work - House of Fashion",
  description: "House of Fashion is the premier ladies' boutique and tailor in Thoothukudi. We specialize in custom designer blouses, bridal Aari maggam work embroidery, lehengas, designer salwars, and custom tailoring with perfect fit guarantee.",
  keywords: ["ladies tailor in thoothukudi", "best ladies tailor in tuticorin", "bridal blouse stitching thoothukudi", "aari work blouse stitching thoothukudi", "ladies boutique thoothukudi", "tailor shop in thoothukudi", "school uniform stitching thoothukudi", "custom dress stitching tuticorin"],
  alternates: {
    canonical: "https://houseoffashionthoothukudi.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "House of Fashion - Premium Ladies Tailor & Boutique",
  "image": "/images/hero-bg-new.png",
  "@id": "https://houseoffashionthoothukudi.com/#localbusiness",
  "url": "https://houseoffashionthoothukudi.com",
  "telephone": "+91 98765 43210",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot No. 45, WGC Road, Opp. Cathedral Church",
    "addressLocality": "Thoothukudi",
    "addressRegion": "Tamil Nadu",
    "postalCode": "628002",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 8.8052,
    "longitude": 78.1460
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "10:00",
    "closes": "20:00"
  },
  "sameAs": [
    "https://www.instagram.com/houseoffashion_tky",
    "https://www.facebook.com/houseoffashiontky"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${playfair.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/content";

const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const sans = DM_Sans({ variable: "--font-dm", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NAILART Glam Studio | Nail Art & Extensions in Marathahalli, Bengaluru",
  description:
    "Editorial nail art, gel & acrylic extensions, bridal nails. Studio near Spice Garden Road, Marathahalli and home service across Bengaluru. Open 9 AM – 11:30 PM daily.",
  keywords: [
    "nail art studio in Marathahalli",
    "nail extensions near Spice Garden Road",
    "home service nail extensions Bengaluru",
    "late night nail salon Whitefield Marathahalli",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  name: business.name,
  telephone: business.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: "CRM, Sowbhagya, Varthur Main Rd, Lakshminarayana Pura, Marathahalli",
    addressLocality: "Bengaluru",
    postalCode: "560037",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: business.lat, longitude: business.lng },
  openingHours: "Mo-Su 09:00-23:30",
  aggregateRating: { "@type": "AggregateRating", ratingValue: business.rating, reviewCount: business.reviewCount },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

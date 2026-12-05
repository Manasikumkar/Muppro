import { RetreatPageClient } from "@/components/RetreatPageClient";
import { RETREAT_BRAND, RETREAT_CONTACT } from "@/data/retreat";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "MUPPRA Nature Retreat & Holiday Stay",
  description:
    "A peaceful 25-acre agro-wellness retreat and holiday stay at MUPPRA's Bhukum campus in Khatpewadi, Pune—featuring hill-view AC cottages, Pathyam Satvik dining, a 100+ Tharparkar cow Gaushala, and quiet digital-detox experiences.",
  ...(siteUrl ? { url: `${siteUrl}/` } : {}),
  telephone: "+91-9175692255",
  email: RETREAT_CONTACT.email,
  image: siteUrl ? `${siteUrl}/images/hero-bhukum.webp` : "/images/hero-bhukum.webp",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Off Bharat Petroleum Petrol Pump, near Pathyam Ayurvedic Restaurant, Khatpewadi, Bhukum",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "412115",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: RETREAT_CONTACT.coordinates.lat,
    longitude: RETREAT_CONTACT.coordinates.lng,
  },
  sameAs: [
    RETREAT_CONTACT.instagramUrl,
    RETREAT_CONTACT.facebookUrl,
    RETREAT_BRAND.hospitalWebsiteUrl,
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <RetreatPageClient />
    </>
  );
}

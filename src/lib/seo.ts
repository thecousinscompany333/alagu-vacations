import type { SiteSettings } from "./types";
import { SITE_URL, phoneDigits } from "./site";

export const DEFAULT_KEYWORDS = [
  "Alagu Vacations",
  "Alagu Travels Dindigul",
  "Force Urbania rental Dindigul",
  "16 seater van Tamil Nadu",
  "tempo traveller Dindigul",
  "all India tour booking",
  "family tour van",
  "college trip bus Dindigul",
  "pilgrimage tour Tamil Nadu",
  "honeymoon trip package enquiry",
  "Kerala tour from Dindigul",
  "Kodaikanal van rental",
  "outstation van hire",
];

export function homeDescription(settings: SiteSettings): string {
  return [
    `${settings.business_name} — tours and holiday packages from Dindigul since 1992.`,
    "All-India family, group, college, pilgrimage and honeymoon enquiries in our 16-seater A/C Force Urbania.",
    "Book online or WhatsApp. Prices confirmed after enquiry.",
  ].join(" ");
}

/** Google Maps search link for the business location, used as the structured-data map. */
export function mapUrl(settings: SiteSettings): string | undefined {
  const q = settings.map_query || [settings.address, settings.city].filter(Boolean).join(", ");
  return q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : undefined;
}

export function localBusinessJsonLd(settings: SiteSettings) {
  const phone = settings.phone ? `+${phoneDigits(settings.phone)}` : undefined;
  const sameAs = [settings.instagram_url].filter(Boolean) as string[];
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: settings.business_name,
    description: settings.about_text ?? undefined,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.webp`,
    image: [`${SITE_URL}/images/og-image.jpg`, `${SITE_URL}/images/van-front.webp`],
    telephone: phone,
    email: settings.email ?? undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address ?? undefined,
      addressLocality: settings.city || "Dindigul",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    hasMap: mapUrl(settings),
    areaServed: { "@type": "Country", name: "India" },
    foundingDate: "1992",
    priceRange: "₹₹",
    sameAs: sameAs.length ? sameAs : undefined,
  };
}

/** Shown in the home page FAQ section and mirrored in FAQPage structured data (they must match). */
export const FAQS: { question: string; answer: string }[] = [
  {
    question: "Do you offer all-India tours from Dindigul?",
    answer:
      "Yes. Share your route, dates and passenger count and we plan outstation trips across India in our 16-seater A/C Force Urbania. Final price is confirmed after enquiry.",
  },
  {
    question: "How do I book the Force Urbania van?",
    answer:
      "Use the booking form on our website or WhatsApp/call us. We confirm availability and call you back with a reference number.",
  },
  {
    question: "What trip types do you handle?",
    answer:
      "Family and friends groups, budget and package trips, college excursions, pilgrimage tours, honeymoons, weddings and airport transfers.",
  },
];

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

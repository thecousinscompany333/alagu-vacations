import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin, Phone } from "lucide-react";
import { JsonLd } from "@/components/site/JsonLd";
import { Breadcrumbs, FaqList, LandingSectionHeading } from "@/components/site/Landing";
import { WhatsAppIcon } from "@/components/icons";
import { getSettings, getVehicles } from "@/lib/data";
import { TRIP_ROUTES } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd, urbaniaServiceJsonLd } from "@/lib/seo";
import { formatPhone, phoneDigits, whatsappLink } from "@/lib/site";

const PATH = "/urbania-rental-dindigul";
const TITLE = "Force Urbania Rental in Dindigul | 16 Seater A/C Van";
const DESCRIPTION =
  "Rent a 16-seater A/C Force Urbania in Dindigul with Alagu Vacations (Alagu Travels since 1992). Urbania tours to Kodaikanal, Madurai, Rameswaram, Kerala and across India. Call or WhatsApp for a quote.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Alagu Vacations` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: `${TITLE} | Alagu Vacations`,
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Alagu Vacations' 16-seater Force Urbania van in Dindigul" }],
  },
};

const URBANIA_FAQS = [
  {
    question: "Where can I rent a Force Urbania in Dindigul?",
    answer:
      "Alagu Vacations in Dindigul runs a 16-seater A/C Force Urbania for local, outstation and all-India trips. Book on this website, call or WhatsApp us, and we confirm availability for your dates.",
  },
  {
    question: "Is the Urbania rented with a driver?",
    answer:
      "Yes. Every trip comes with one of our experienced drivers, so your group can relax and travel together.",
  },
  {
    question: "What is the Urbania rental price in Dindigul?",
    answer:
      "The price depends on total kilometres, number of days, tolls, parking and any inter-state permits. We do not publish fixed rates online. Send your route and dates for an exact quote.",
  },
  {
    question: "Is the Urbania better than a tempo traveller for a group trip?",
    answer:
      "The Force Urbania is a newer design than a typical tempo traveller, with individual high-back seats and roof-mounted A/C vents along the cabin. It is a comfortable choice for long drives with a full group.",
  },
  {
    question: "Can I book the Urbania for a one-day trip from Dindigul?",
    answer:
      "Yes. Day trips to Kodaikanal, Palani, Madurai and nearby places are common. Tell us your start time and stops when you enquire.",
  },
  {
    question: "How early should I book?",
    answer:
      "As early as you can, especially for weekends, school holidays, wedding season and festival days. We have one Urbania, so dates fill up.",
  },
];

const USES = [
  ["Family tours", "Holidays and temple trips with grandparents, kids and luggage in one van."],
  ["Friends and group trips", "Weekend getaways to hill stations, beaches and Kerala."],
  ["College and school trips", "Excursions and industrial visits for student groups up to 16."],
  ["Pilgrimage tours", "Palani, Rameswaram, Velankanni, Tirupati and temple circuits."],
  ["Weddings and functions", "Move the family between home, hall and temple in comfort."],
  ["Airport transfers", "Pickup and drop at Madurai, Trichy and Coimbatore airports."],
] as const;

export default async function UrbaniaRentalPage() {
  const [settings, vehicles] = await Promise.all([getSettings(), getVehicles()]);
  const urbania = vehicles.find((v) => /urbania/i.test(`${v.name} ${v.model ?? ""}`)) ?? vehicles[0];
  const wa = whatsappLink(settings.whatsapp, "Hello Alagu Vacations, I'd like to rent the Force Urbania.");

  return (
    <>
      <JsonLd
        data={[
          urbaniaServiceJsonLd(),
          faqJsonLd(URBANIA_FAQS),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Urbania rental in Dindigul", path: PATH },
          ]),
        ]}
      />

      <section className="bg-navy-900 bg-ornament pb-20 pt-32 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Urbania rental in Dindigul" }]} />
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] sm:text-5xl">
              Force Urbania Rental in <span className="text-gold-500">Dindigul</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Book our brand-new 16-seater A/C Force Urbania for Urbania tours from Dindigul: hill stations, temple trips,
              Kerala, airport transfers and all-India journeys. Run by{" "}
              <strong className="font-semibold text-white">Alagu Travels, a Dindigul business since 1992</strong>, with
              experienced drivers and personal follow-up on every booking.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book?pickup_location=Dindigul#booking-form" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-4 font-semibold text-navy-950 shadow-lift transition hover:bg-gold-300">
                Get a Quote <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
                </a>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/15">
            <Image src="/images/van-side-wide.webp" alt="Alagu Vacations' 16-seater Force Urbania tour van for rent in Dindigul" fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Van details */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <LandingSectionHeading
              label="The van"
              title="16-seater A/C Force Urbania"
              text={urbania?.description ?? "Our brand-new Force Urbania, built for comfortable group travel."}
            />
            {urbania && urbania.facilities.length > 0 && (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {urbania.facilities.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-ink">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl shadow-card">
              <Image src="/images/interior-cabin.webp" alt="Inside the Force Urbania: 16 individual seats with A/C vents" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl shadow-card">
              <Image src="/images/interior-seats.webp" alt="High-back Urbania seats with seat belts" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl shadow-card">
              <Image src="/images/van-front.webp" alt="Front of the blue Force Urbania van, Alagu Vacations Dindigul" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Uses */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LandingSectionHeading label="Book it for" title="Urbania tours for every kind of group" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {USES.map(([title, text]) => (
              <li key={title} className="rounded-[1.25rem] bg-ivory p-6 ring-1 ring-navy-100">
                <h3 className="font-display text-xl font-semibold text-navy-900">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Routes */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LandingSectionHeading
            label="Popular routes"
            title="Urbania trips from Dindigul"
            text="Approximate one-way road distance and drive time from Dindigul. We confirm the exact route, stops and price when you enquire."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TRIP_ROUTES.map((r) => (
              <li key={r.slug}>
                <Link href={`/routes/${r.slug}`} className="group flex h-full flex-col rounded-[1.25rem] bg-white p-5 shadow-card ring-1 ring-navy-100 transition hover:-translate-y-0.5 hover:shadow-lift">
                  <h3 className="font-display text-xl font-semibold text-navy-900">Dindigul to {r.destination}</h3>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-gold-600" aria-hidden /> ~{r.distanceKm} km</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold-600" aria-hidden /> {r.driveTime}</span>
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 group-hover:text-gold-600">
                    See trip details <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How booking works */}
      <section className="bg-navy-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">How to book the Urbania</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Send your plan", "Fill the booking form or WhatsApp us your pickup point, destination, dates and number of passengers."],
              ["Get your quote", "We check the van's availability and call you back with the route and price."],
              ["Travel together", "Confirm with us and we pick you up in Dindigul on the day. No online payment needed to enquire."],
            ].map(([title, text], i) => (
              <li key={title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
                <span className="font-display text-3xl font-semibold text-gold-300">{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
              </li>
            ))}
          </ol>
          {settings.phone && (
            <a href={`tel:+${phoneDigits(settings.phone)}`} className="mt-10 inline-flex items-center gap-2 font-semibold text-gold-300 hover:text-gold-500">
              <Phone className="h-5 w-5" aria-hidden /> Call {formatPhone(settings.phone)}
            </a>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <LandingSectionHeading label="FAQ" title="Urbania rental questions" />
          <FaqList faqs={URBANIA_FAQS} />
        </div>
      </section>
    </>
  );
}

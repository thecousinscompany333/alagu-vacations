import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock, Info, MapPin } from "lucide-react";
import { JsonLd } from "@/components/site/JsonLd";
import { Breadcrumbs, FaqList, LandingSectionHeading } from "@/components/site/Landing";
import { WhatsAppIcon } from "@/components/icons";
import { getSettings } from "@/lib/data";
import { TRIP_ROUTES, getTripRoute, routeBookingHref, type TripRoute } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRIP_ROUTES.map((r) => ({ slug: r.slug }));
}

function routeFaqs(r: TripRoute) {
  return [
    {
      question: `How far is ${r.destination} from Dindigul?`,
      answer: `About ${r.distanceKm} km by road, roughly ${r.driveTime} one way depending on the route, traffic and stops.`,
    },
    {
      question: `Can I book a Force Urbania from Dindigul to ${r.destination}?`,
      answer: `Yes. Alagu Vacations runs a 16-seater A/C Force Urbania with a driver from Dindigul to ${r.destination}. Send your dates and passenger count and we confirm availability.`,
    },
    {
      question: `What is the Urbania price for a Dindigul to ${r.destination} trip?`,
      answer: "It depends on total kilometres, days, tolls, parking and any permits. We share an exact quote after your enquiry by phone or WhatsApp.",
    },
  ];
}

export async function generateMetadata(props: PageProps<"/routes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const r = getTripRoute(slug);
  if (!r) return {};
  const title = `Dindigul to ${r.destination} Urbania Trip`;
  const description = `Dindigul to ${r.destination} in a 16-seater A/C Force Urbania with Alagu Vacations. About ${r.distanceKm} km, ${r.driveTime}. ${r.tripLength}. Call or WhatsApp for a quote.`;
  return {
    title,
    description,
    alternates: { canonical: `/routes/${r.slug}` },
    openGraph: {
      title: `${title} | Alagu Vacations`,
      description,
      url: `/routes/${r.slug}`,
      images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Alagu Vacations' 16-seater Force Urbania van" }],
    },
  };
}

export default async function RoutePage(props: PageProps<"/routes/[slug]">) {
  const { slug } = await props.params;
  const r = getTripRoute(slug);
  if (!r) notFound();
  const settings = await getSettings();
  const wa = whatsappLink(settings.whatsapp, `Hello Alagu Vacations, I'd like an Urbania trip from Dindigul to ${r.destination}.`);
  const faqs = routeFaqs(r);
  const others = TRIP_ROUTES.filter((o) => o.slug !== r.slug);

  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Urbania rental in Dindigul", path: "/urbania-rental-dindigul" },
            { name: `Dindigul to ${r.destination}`, path: `/routes/${r.slug}` },
          ]),
        ]}
      />

      <section className="bg-navy-900 bg-ornament pb-20 pt-32 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Urbania rental", href: "/urbania-rental-dindigul" },
                { name: `Dindigul to ${r.destination}` },
              ]}
            />
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] sm:text-5xl">
              Dindigul to <span className="text-gold-500">{r.destination}</span> by Force Urbania
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{r.summary}</p>
            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
              <div>
                <dt className="flex items-center gap-1.5 text-white/60"><MapPin className="h-4 w-4" aria-hidden /> Distance</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-gold-300">~{r.distanceKm} km</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-white/60"><Clock className="h-4 w-4" aria-hidden /> Drive</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-gold-300">{r.driveTime}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-white/60"><CalendarDays className="h-4 w-4" aria-hidden /> Trip</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-gold-300">{r.tripLength}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-white/50">Approximate one-way figures from Dindigul. Actual time depends on route, traffic and stops.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={routeBookingHref(r)} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-4 font-semibold text-navy-950 shadow-lift transition hover:bg-gold-300">
                Enquire for {r.destination} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
                </a>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/15">
            <Image src="/images/van-side.webp" alt={`Force Urbania van for a Dindigul to ${r.destination} trip`} fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <LandingSectionHeading label="Places to visit" title={`What to see in ${r.destination}`} />
            <ul className="mt-8 space-y-3">
              {r.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-lg text-ink"><span className="text-gold-500">•</span>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <LandingSectionHeading label="Plan ahead" title="Good to know" />
            <p className="mt-8 flex gap-3 rounded-2xl bg-white p-5 text-ink shadow-card ring-1 ring-navy-100">
              <Info className="mt-1 h-5 w-5 shrink-0 text-gold-600" aria-hidden /> {r.tip}
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              Our 16-seater A/C <Link href="/urbania-rental-dindigul" className="font-semibold text-navy-700 underline-offset-2 hover:underline">Force Urbania</Link>{" "}
              has individual high-back seats and comes with an experienced driver. Pickup is from Dindigul. Tell us if you
              want stops on the way and we plan them into the route.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <LandingSectionHeading label="FAQ" title={`Dindigul to ${r.destination}: common questions`} />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LandingSectionHeading label="More routes" title="Other Urbania trips from Dindigul" />
          <ul className="mt-8 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/routes/${o.slug}`} className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-800 shadow-card ring-1 ring-navy-100 hover:text-gold-600">
                  Dindigul to {o.destination}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

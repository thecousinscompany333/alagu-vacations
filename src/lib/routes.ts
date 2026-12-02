/**
 * Popular Force Urbania trips from Dindigul, each with its own landing page at /routes/[slug].
 * Distances and drive times are approximate one-way road figures and are labelled as such on the
 * page; the business confirms the real route, stops and price after an enquiry.
 */
export type TripRoute = {
  slug: string;
  destination: string;
  /** Approximate one-way road distance from Dindigul, in km. */
  distanceKm: number;
  /** Approximate one-way drive time, as shown to visitors. */
  driveTime: string;
  /** Typical trip length we suggest, as shown to visitors. */
  tripLength: string;
  summary: string;
  highlights: string[];
  /** Extra planning note shown on the page (permits, timing, combining stops). */
  tip: string;
};

export const TRIP_ROUTES: TripRoute[] = [
  {
    slug: "dindigul-to-kodaikanal",
    destination: "Kodaikanal",
    distanceKm: 95,
    driveTime: "2.5–3 hours",
    tripLength: "Day trip or 2 days",
    summary:
      "The closest hill station to Dindigul. A Kodaikanal trip in our A/C Force Urbania keeps the whole group together on the ghat road, with room for luggage and stops at viewpoints on the way up.",
    highlights: ["Kodai Lake and boating", "Coaker's Walk", "Pillar Rocks", "Guna Caves", "Silver Cascade falls", "Bryant Park"],
    tip: "Some forest-area spots such as Berijam Lake need a separate entry permit and have fixed timings. Tell us if you want them on the plan.",
  },
  {
    slug: "dindigul-to-madurai",
    destination: "Madurai",
    distanceKm: 65,
    driveTime: "1.5 hours",
    tripLength: "Day trip or airport transfer",
    summary:
      "A short run for temple visits, shopping or a Madurai airport pickup and drop. The Urbania seats up to 16, so families and wedding groups can travel in one vehicle.",
    highlights: ["Meenakshi Amman Temple", "Thirumalai Nayakkar Mahal", "Alagar Kovil", "Thiruparankundram", "Madurai airport transfers"],
    tip: "For airport transfers, share your flight number and time so we can plan the pickup with buffer for delays.",
  },
  {
    slug: "dindigul-to-palani",
    destination: "Palani",
    distanceKm: 60,
    driveTime: "1.5 hours",
    tripLength: "Day trip",
    summary:
      "A popular pilgrimage day trip to the Palani Murugan temple. Many groups combine Palani with Kodaikanal in a two-day plan.",
    highlights: ["Arulmigu Dhandayuthapani Swamy Temple", "Winch and rope car to the hill temple", "Thiru Avinankudi temple", "Option to continue to Kodaikanal"],
    tip: "Festival days such as Thai Poosam and Panguni Uthiram are very busy. Book early and expect slower traffic.",
  },
  {
    slug: "dindigul-to-rameswaram",
    destination: "Rameswaram",
    distanceKm: 230,
    driveTime: "5 hours",
    tripLength: "1–2 days",
    summary:
      "A pilgrimage trip to Rameswaram and Dhanushkodi across the Pamban bridge. Comfortable high-back seats and A/C make the longer drive easy for elders.",
    highlights: ["Ramanathaswamy Temple", "Pamban Bridge", "Dhanushkodi", "APJ Abdul Kalam Memorial", "Agni Theertham"],
    tip: "Starting early lets you reach before noon and finish temple visits the same day. Ask us about adding Madurai on the way.",
  },
  {
    slug: "dindigul-to-kanyakumari",
    destination: "Kanyakumari",
    distanceKm: 300,
    driveTime: "5.5–6 hours",
    tripLength: "2 days",
    summary:
      "Sunrise and sunset at the southern tip of India. A two-day Urbania trip gives time for the ferry to Vivekananda Rock and nearby temples.",
    highlights: ["Vivekananda Rock Memorial", "Thiruvalluvar Statue", "Kanyakumari sunrise point", "Suchindram Temple", "Padmanabhapuram Palace"],
    tip: "The ferry to the rock memorial runs on fixed hours and can stop in rough sea. We plan the day around it.",
  },
  {
    slug: "dindigul-to-munnar",
    destination: "Munnar",
    distanceKm: 190,
    driveTime: "5 hours",
    tripLength: "2–3 days",
    summary:
      "Tea gardens and misty hills in Kerala, reached from Dindigul via Theni and Bodi. A good family or friends trip in the Urbania, with space for everyone's bags.",
    highlights: ["Tea estates and tea museum", "Eravikulam National Park", "Mattupetty Dam", "Echo Point", "Top Station"],
    tip: "Tourist vehicles need an inter-state permit to enter Kerala. We account for it when we quote your trip.",
  },
  {
    slug: "dindigul-to-thekkady",
    destination: "Thekkady",
    distanceKm: 150,
    driveTime: "4 hours",
    tripLength: "2 days",
    summary:
      "Periyar lake, spice plantations and forest walks, via Theni and Kumily. Easy to combine with Munnar for a longer Kerala tour.",
    highlights: ["Periyar Lake boating", "Spice plantation tours", "Kumily market", "Elephant junction visits", "Option to continue to Munnar"],
    tip: "Periyar boat tickets sell out on weekends and holidays. Plan an early start on boating day.",
  },
  {
    slug: "dindigul-to-ooty",
    destination: "Ooty",
    distanceKm: 250,
    driveTime: "6–7 hours",
    tripLength: "2–3 days",
    summary:
      "The Nilgiris via Coimbatore and Mettupalayam. Gardens, lakes and cool weather, with Coonoor easy to add on the same trip.",
    highlights: ["Government Botanical Garden", "Ooty Lake", "Doddabetta Peak", "Coonoor and Sim's Park", "Pykara falls and lake"],
    tip: "Ooty sometimes needs an e-pass for tourist vehicles during peak season. We check the current rule before your trip.",
  },
  {
    slug: "dindigul-to-velankanni",
    destination: "Velankanni",
    distanceKm: 230,
    driveTime: "5 hours",
    tripLength: "1–2 days",
    summary:
      "A pilgrimage trip to the Velankanni basilica via Trichy and Thanjavur. Many groups stop at the Thanjavur Big Temple on the way.",
    highlights: ["Basilica of Our Lady of Good Health", "Velankanni beach", "Thanjavur Brihadeeswarar Temple", "Nagore Dargah", "Option to add Trichy"],
    tip: "The feast season in late August and early September is the busiest time. Book well in advance.",
  },
  {
    slug: "dindigul-to-tirupati",
    destination: "Tirupati",
    distanceKm: 470,
    driveTime: "9 hours",
    tripLength: "2–3 days",
    summary:
      "A long-distance pilgrimage trip to Tirumala. Travelling together in the A/C Urbania is easier on families and elders than changing buses and trains.",
    highlights: ["Tirumala Venkateswara Temple", "Sri Padmavathi Ammavari Temple, Tiruchanur", "Kapila Theertham", "Sri Kalahasti (optional)"],
    tip: "Darshan tickets are booked separately on the temple's official site. Share your slot time and we plan the drive around it.",
  },
];

export function getTripRoute(slug: string): TripRoute | undefined {
  return TRIP_ROUTES.find((r) => r.slug === slug);
}

/** Prefilled booking-form link for a route. */
export function routeBookingHref(route: TripRoute): string {
  const q = new URLSearchParams({ pickup_location: "Dindigul", destination: route.destination });
  return `/book?${q.toString()}#booking-form`;
}

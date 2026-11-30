/**
 * Static list of Indian states, union territories and major cities / tourist towns for the
 * pickup and destination suggestions. No external API: everything is filtered in the browser.
 * Tamil Nadu and the neighbouring southern states are listed in more depth, since most trips start there.
 * Customers can still type any place that is not on this list.
 */

export type PlaceSuggestion = { label: string; detail: string };

export const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
] as const;

export const UNION_TERRITORIES = [
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
  "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
] as const;

/** Cities and towns grouped by state or union territory. */
const CITIES: Record<string, string[]> = {
  "Tamil Nadu": [
    "Chennai", "Madurai", "Coimbatore", "Tiruchirappalli (Trichy)", "Salem", "Tirunelveli", "Dindigul",
    "Erode", "Tiruppur", "Vellore", "Thoothukudi (Tuticorin)", "Thanjavur", "Kanyakumari", "Nagercoil",
    "Rameswaram", "Kodaikanal", "Ooty (Udhagamandalam)", "Coonoor", "Yercaud", "Palani", "Karaikudi",
    "Kumbakonam", "Mahabalipuram", "Kanchipuram", "Tiruvannamalai", "Hosur", "Krishnagiri", "Dharmapuri",
    "Namakkal", "Karur", "Pudukkottai", "Sivakasi", "Virudhunagar", "Theni", "Ramanathapuram", "Sivaganga",
    "Nagapattinam", "Velankanni", "Cuddalore", "Chidambaram", "Villupuram", "Tiruchendur", "Tenkasi",
    "Courtallam", "Pollachi", "Valparai", "Mettupalayam", "Ambur", "Tiruvallur", "Chengalpattu",
    "Kallakurichi", "Ariyalur", "Perambalur", "Mayiladuthurai", "Tiruvarur", "Srivilliputhur", "Rajapalayam",
    "Oddanchatram", "Batlagundu", "Natham", "Vedasandur", "Nilakottai", "Gudalur", "Yelagiri", "Kolli Hills",
  ],
  Kerala: [
    "Thiruvananthapuram (Trivandrum)", "Kochi (Cochin)", "Kozhikode (Calicut)", "Thrissur", "Kollam",
    "Alappuzha (Alleppey)", "Kottayam", "Palakkad", "Kannur", "Kasaragod", "Malappuram", "Pathanamthitta",
    "Munnar", "Thekkady", "Kumarakom", "Varkala", "Kovalam", "Wayanad", "Vagamon", "Guruvayur", "Sabarimala",
    "Idukki", "Athirappilly",
  ],
  Karnataka: [
    "Bengaluru (Bangalore)", "Mysuru (Mysore)", "Mangaluru (Mangalore)", "Hubballi", "Belagavi", "Kalaburagi",
    "Udupi", "Coorg (Madikeri)", "Chikmagalur", "Hampi", "Shivamogga", "Davanagere", "Ballari", "Gokarna",
    "Murudeshwar", "Dharmasthala", "Sakleshpur", "Bijapur (Vijayapura)", "Badami",
  ],
  "Andhra Pradesh": [
    "Visakhapatnam (Vizag)", "Vijayawada", "Tirupati", "Guntur", "Nellore", "Kurnool", "Rajahmundry",
    "Kakinada", "Anantapur", "Kadapa", "Chittoor", "Srisailam", "Araku Valley", "Puttaparthi",
  ],
  Telangana: ["Hyderabad", "Secunderabad", "Warangal", "Karimnagar", "Nizamabad", "Khammam"],
  Puducherry: ["Puducherry (Pondicherry)", "Karaikal", "Auroville"],
  Goa: ["Panaji", "Margao", "Vasco da Gama", "Calangute", "Baga", "Anjuna", "Palolem"],
  Maharashtra: [
    "Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Kolhapur", "Solapur", "Lonavala", "Mahabaleshwar",
    "Shirdi", "Alibaug", "Ratnagiri", "Matheran",
  ],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Dwarka", "Somnath", "Bhuj", "Kutch"],
  Rajasthan: ["Jaipur", "Udaipur", "Jodhpur", "Jaisalmer", "Ajmer", "Pushkar", "Bikaner", "Mount Abu", "Kota", "Ranthambore"],
  Delhi: ["New Delhi"],
  "Uttar Pradesh": ["Agra", "Varanasi", "Lucknow", "Kanpur", "Prayagraj (Allahabad)", "Mathura", "Vrindavan", "Ayodhya", "Noida", "Ghaziabad"],
  Uttarakhand: ["Dehradun", "Haridwar", "Rishikesh", "Mussoorie", "Nainital", "Kedarnath", "Badrinath", "Jim Corbett"],
  "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala", "McLeod Ganj", "Dalhousie", "Kullu", "Kasol", "Spiti"],
  "Jammu and Kashmir": ["Srinagar", "Jammu", "Gulmarg", "Pahalgam", "Sonmarg", "Katra"],
  Ladakh: ["Leh", "Kargil", "Nubra Valley"],
  Punjab: ["Amritsar", "Ludhiana", "Jalandhar", "Patiala"],
  Haryana: ["Gurugram (Gurgaon)", "Faridabad", "Panipat", "Kurukshetra"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Khajuraho", "Pachmarhi", "Omkareshwar"],
  Chhattisgarh: ["Raipur", "Bilaspur", "Jagdalpur"],
  "West Bengal": ["Kolkata", "Darjeeling", "Siliguri", "Kalimpong", "Durgapur", "Digha"],
  Odisha: ["Bhubaneswar", "Puri", "Cuttack", "Konark", "Rourkela"],
  Bihar: ["Patna", "Bodh Gaya", "Gaya", "Rajgir", "Nalanda"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Deoghar"],
  Assam: ["Guwahati", "Kaziranga", "Dibrugarh", "Jorhat", "Silchar"],
  Meghalaya: ["Shillong", "Cherrapunji (Sohra)", "Dawki"],
  Sikkim: ["Gangtok", "Pelling", "Lachung"],
  "Arunachal Pradesh": ["Itanagar", "Tawang", "Ziro"],
  Nagaland: ["Kohima", "Dimapur"],
  Manipur: ["Imphal"],
  Mizoram: ["Aizawl"],
  Tripura: ["Agartala"],
  "Andaman and Nicobar Islands": ["Port Blair", "Havelock Island (Swaraj Dweep)", "Neil Island (Shaheed Dweep)"],
  Lakshadweep: ["Kavaratti", "Agatti"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Diu", "Silvassa"],
};

/** Every suggestion, in display order: cities first (Tamil Nadu leading), then states and union territories. */
export const INDIAN_PLACES: PlaceSuggestion[] = [
  ...Object.entries(CITIES).flatMap(([state, cities]) => cities.map((c) => ({ label: `${c}, ${state}`, detail: "City / town" }))),
  ...STATES.map((s) => ({ label: s, detail: "State" })),
  ...UNION_TERRITORIES.map((s) => ({ label: s, detail: "Union territory" })),
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const INDEX = INDIAN_PLACES.map((p) => {
  const [placeName, ...rest] = p.label.split(", ");
  return { place: p, name: norm(placeName), state: norm(rest.join(" ")) };
});

/**
 * Matches places for what the customer typed. Ranking: the place's own name starts with the query,
 * then any word in its name does (so "trichy" finds "Tiruchirappalli (Trichy)"), then its state does
 * (so "kerala" also lists Kerala's towns), then anything containing it. Returns at most `limit` results.
 */
export function matchPlaces(query: string, limit = 8): PlaceSuggestion[] {
  const q = norm(query);
  if (!q) return [];
  const ranked: PlaceSuggestion[][] = [[], [], [], []];
  for (const { place, name, state } of INDEX) {
    if (norm(place.label) === q) continue; // already typed exactly
    if (name.startsWith(q)) ranked[0].push(place);
    else if (name.includes(` ${q}`)) ranked[1].push(place);
    else if (state.startsWith(q)) ranked[2].push(place);
    else if (name.includes(q) || state.includes(q)) ranked[3].push(place);
  }
  return ranked.flat().slice(0, limit);
}

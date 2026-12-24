/**
 * Production address used for canonical URLs, the sitemap, robots.txt and structured data.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://www.example.com) when the site moves to a custom domain.
 */
export const SITE_URL = `${(process.env.NEXT_PUBLIC_SITE_URL || "https://sri-sai-balaji-pg.vercel.app").replace(/\/+$/, "")}/`;

export const BUSINESS_NAME = "Sri Sai Balaji Luxury PG for Ladies";

/**
 * Page sections that have their own address. The site is one page: /rooms, /faqs and the
 * rest render the same page scrolled to that section, and the address bar follows the
 * section on screen. Each `id` is both the section's element id and its path.
 */
export const SECTIONS = [
  { id: "rooms", title: "Rooms" },
  { id: "life-here", title: "Life here" },
  { id: "gallery", title: "Gallery" },
  { id: "location", title: "Location" },
  { id: "nearby", title: "Nearby" },
  { id: "faqs", title: "FAQs" },
  { id: "visit", title: "Plan a visit" },
] as const;
export type SectionId = (typeof SECTIONS)[number]["id"];
/** The address for a section; the hero ("home") is the site root. */
export const sectionPath = (id: SectionId | "home") => (id === "home" ? "/" : `/${id}`);

export const ADDRESS = {
  street: "14/6, 29th Main Road, BTM 2nd Stage, Kuvempu Nagar",
  locality: "Bengaluru",
  region: "Karnataka",
  postalCode: "560076",
  country: "IN",
} as const;

export const PHONE_HREF = "tel:+918883399299";
export const PHONE_DISPLAY = "88833 99299";
/** The PG's map position; also used by the nearby-place searches and the structured data. */
export const PG_LOCATION = { lat: 12.9131544, lng: 77.6148676 } as const;

export const MAPS_URL = "https://maps.app.goo.gl/7i6eU5S9nwtS1Z8v5";
/** Opens Google Maps directions with the PG as the destination (the visitor picks their start). */
export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=SRI+SAI+BALAJI+LUXURY+PG+FOR+LADIES&destination_place_id=ChIJgy1q578VrjsR8enxPsYqWbk";

export const WHATSAPP_URL = "https://wa.me/918883399299";
/** General enquiry used by the FAQ, footer, floating button and the visit form before JavaScript runs. */
export const WHATSAPP_GENERAL_URL = `${WHATSAPP_URL}?text=Hi%21%20I%20want%20to%20inquire%20about%20room%20availability%20at%20Sri%20Sai%20Balaji%20Luxury%20𝐋𝐀𝐃𝐈𝐄𝐒%20𝐏𝐆.%20Could%20you%20share%20the%20sharing%20options%2C%20rent%2C%20deposit%20details%20and%20a%20suitable%20time%20to%20visit%3F`;

export const roomWhatsAppUrl = (sharing: number) =>
  `${WHATSAPP_URL}?text=Hi%21%20I%20want%20to%20inquire%20about%20a%20${sharing}-sharing%20room%20at%20Sri%20Sai%20Balaji%20Luxury%20𝐋𝐀𝐃𝐈𝐄𝐒%20𝐏𝐆.%20Could%20you%20share%20the%20availability%2C%20rent%2C%20deposit%20details%20and%20a%20suitable%20time%20to%20visit%3F`;

export const visitWhatsAppUrl = (room: string, timing: string) => {
  const preference =
    room === "Not sure yet"
      ? "I want to inquire about rooms at Sri Sai Balaji 𝐋𝐀𝐃𝐈𝐄𝐒 𝐏𝐆 and would like help choosing a sharing option."
      : `I want to inquire about a ${room}-sharing room at Sri Sai Balaji 𝐋𝐀𝐃𝐈𝐄𝐒 𝐏𝐆.`;
  const text = `Hi! ${preference} My move-in plan ${timing.toLowerCase()}. Could you share the availability, rent, deposit details and a suitable time to visit?`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
};

export type Room = {
  sharing: 1 | 2 | 3 | 4;
  label: string;
  name: string;
  description: string;
  /** Shown in the enquiry dialog as "Enquiry about <dialogTitle>". */
  dialogTitle: string;
  dialogDescription: string;
  /** Adds "Study table & chair provided" to the dialog's facilities. */
  studyTable: boolean;
  /** Illustration of the beds; `alt` describes it for search engines and image search. */
  image: { src: string; alt: string; width: number; height: number };
};

export const rooms: Room[] = [
  {
    sharing: 1,
    label: "JUST YOU",
    name: "Single sharing",
    description: "A room to yourself.",
    dialogTitle: "Single Sharing",
    studyTable: true,
    dialogDescription:
      "A room to yourself, with a bed, wardrobe, attached washroom and your own study table and chair.",
    image: { src: "/assets/rooms/single-sharing-beds-illustration.webp", alt: "Illustration of a single bed with lavender bedding, representing a single sharing room", width: 760, height: 491 },
  },
  {
    sharing: 2,
    label: "2 RESIDENTS",
    name: "Double sharing",
    description: "Study table & chair included.",
    dialogTitle: "Two Sharing",
    studyTable: true,
    dialogDescription:
      "Share with one other resident, with your own bed, wardrobe and a study table and chair for focused work.",
    image: { src: "/assets/rooms/double-sharing-beds-illustration.webp", alt: "Illustration of two beds with lavender bedding, representing a double sharing room", width: 760, height: 466 },
  },
  {
    sharing: 3,
    label: "3 RESIDENTS",
    name: "Triple sharing",
    description: "A room for three.",
    dialogTitle: "Three Sharing",
    studyTable: false,
    dialogDescription:
      "A shared room for three residents, with individual beds and wardrobes.",
    image: { src: "/assets/rooms/triple-sharing-beds-illustration.webp", alt: "Illustration of three beds with lavender bedding, representing a triple sharing room", width: 760, height: 338 },
  },
  {
    sharing: 4,
    label: "4 RESIDENTS",
    name: "Four sharing",
    description: "A room for four.",
    dialogTitle: "Four Sharing",
    studyTable: false,
    dialogDescription:
      "A shared room for four residents, with individual beds and wardrobes.",
    image: { src: "/assets/rooms/four-sharing-beds-illustration.webp", alt: "Illustration of four beds with lavender bedding, representing a four sharing room", width: 760, height: 431 },
  },
];

export type GalleryPhoto = { src: string; alt: string; width: number; height: number };
export type GalleryCategory = {
  id: string;
  /** Badge over the image. */
  badge: string;
  title: string;
  description: string;
  icon: "bed" | "people" | "dining" | "terrace" | "location" | "building";
  /** The card shows the first photo; "View photos" opens all of them. */
  photos: GalleryPhoto[];
  /** Optional card image when the first photo needs a tighter crop (e.g. tall building shots). */
  cover?: GalleryPhoto;
};

const singleRoomPhotos: GalleryPhoto[] = [
  { src: "/assets/photos/single-sharing-room-study-table-btm-ladies-pg.webp", alt: "Single sharing room with a bed, study table and chair by the window", width: 1448, height: 1086 },
  { src: "/assets/photos/single-sharing-room-wardrobe-btm-ladies-pg.webp", alt: "Single sharing room with a bed, a large wardrobe and the room door", width: 1447, height: 1087 },
];
const buildingPhotos: GalleryPhoto[] = [
  { src: "/assets/photos/sri-sai-balaji-pg-building-btm-2nd-stage.webp", alt: "Sri Sai Balaji PG building with its sign board", width: 470, height: 1020 },
  { src: "/assets/photos/sri-sai-balaji-pg-building-street-view.webp", alt: "The PG building seen from the street among trees", width: 470, height: 1020 },
];
const terracePhotos: GalleryPhoto[] = [
  { src: "/assets/photos/terrace-view-ladies-pg-btm.webp", alt: "The open terrace on the PG rooftop", width: 1020, height: 634 },
  { src: "/assets/photos/terrace-panorama-ladies-pg-btm.webp", alt: "Panoramic view of the neighbourhood and the distant lake from the PG terrace", width: 1280, height: 734 },
];

/** Gallery cards, in display order: two per row on wider screens. Descriptions are easy to edit here. */
export const galleryCategories: GalleryCategory[] = [
  // Row 1: the building
  {
    id: "building",
    badge: "Our Building",
    title: "Our Building",
    description: "A well-maintained building designed for a comfortable stay.",
    icon: "building",
    photos: buildingPhotos,
    cover: { src: "/assets/photos/sri-sai-balaji-pg-building-btm-2nd-stage-card.webp", alt: "Sri Sai Balaji PG building with its sign board", width: 470, height: 570 },
  },
  {
    id: "building-view",
    badge: "Building View",
    title: "Building View",
    description: "Explore the building exterior and the surrounding neighbourhood.",
    icon: "building",
    photos: [buildingPhotos[1], buildingPhotos[0]],
    cover: { src: "/assets/photos/sri-sai-balaji-pg-building-street-view-card.webp", alt: "The PG building seen from the street among trees", width: 470, height: 540 },
  },
  // Row 2: single sharing
  {
    id: "single-1",
    badge: "Single Sharing",
    title: "Single Sharing Room",
    description: "Spacious room with a bed, study table, wardrobe, and bright interiors.",
    icon: "bed",
    photos: singleRoomPhotos,
  },
  {
    id: "single-2",
    badge: "Single Sharing",
    title: "Single Sharing Room",
    description: "Well-furnished room with ample storage and a comfortable living space.",
    icon: "bed",
    photos: [singleRoomPhotos[1], singleRoomPhotos[0]],
  },
  // Row 3: the terrace
  {
    id: "terrace",
    badge: "Terrace View",
    title: "Terrace View",
    description: "An open terrace to unwind, with views over the neighbourhood and the lake.",
    icon: "terrace",
    photos: terracePhotos,
  },
  {
    id: "terrace-panorama",
    badge: "Terrace Panorama",
    title: "Terrace Panorama",
    description: "A wide view from the terrace across the neighbourhood, greenery and the lake.",
    icon: "location",
    photos: [terracePhotos[1], terracePhotos[0]],
  },
  // Row 4: two and three sharing
  {
    id: "two",
    badge: "Two Sharing",
    title: "Two Sharing Room",
    description: "Comfortable room for two with separate beds and storage space.",
    icon: "people",
    photos: [
      { src: "/assets/photos/two-sharing-room-btm-ladies-pg.webp", alt: "Two sharing room with two beds and lavender bedding", width: 1600, height: 893 },
    ],
  },
  {
    id: "three",
    badge: "Three Sharing",
    title: "Three Sharing Room",
    description: "Well-ventilated and spacious room with individual beds and storage.",
    icon: "people",
    photos: [{ src: "/assets/photos/three-sharing-room-btm-ladies-pg.webp", alt: "Three sharing room with three beds and a wardrobe", width: 1600, height: 782 }],
  },
  // Row 5: four sharing and the common area
  {
    id: "four",
    badge: "Four Sharing",
    title: "Four Sharing Room",
    description: "Spacious room for four with comfortable beds and ample storage space.",
    icon: "people",
    photos: [{ src: "/assets/photos/four-sharing-room-btm-ladies-pg.webp", alt: "Four sharing room with four beds and a wardrobe", width: 1600, height: 607 }],
  },
  {
    id: "dining",
    badge: "Dining & Common Area",
    title: "Dining & Common Area",
    description: "Clean and spacious common area for dining, relaxing, and spending time together.",
    icon: "dining",
    photos: [{ src: "/assets/photos/dining-common-area-ladies-pg-btm.webp", alt: "Bright common hall with tiled floor and lift access", width: 1280, height: 960 }],
  },
];


/** Google Maps search for a kind of place, centred on the PG. */
export const nearbySearchUrl = (query: string) =>
  `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${PG_LOCATION.lat},${PG_LOCATION.lng},15z`;

export const faqs: { question: string; answer: string }[] = [
  {
    question: "What types of rooms are available?",
    answer:
      "We offer 1, 2, 3 and 4 sharing rooms. Every semi-furnished room has a bed and mattress, a wardrobe and an attached western washroom with 24/7 hot water. Single and two sharing rooms also come with a study table and chair, so you have your own space to work or study.",
  },
  {
    question: "What facilities are included in the PG?",
    answer:
      "Three home-style meals a day, a self-cooking kitchen, high-speed Wi-Fi, daily housekeeping, washing machines, a lift, power backup, 24/7 RO water and a terrace with a lake view.",
  },
  {
    question: "Is food included in the rent?",
    answer:
      "Breakfast, lunch and dinner are served daily, and there's a self-cooking kitchen with a shared refrigerator for when you'd like to cook. Ask us for the current rent and what it covers.",
  },
  {
    question: "What is the exact location of the PG?",
    answer:
      "14/6, 29th Main Road, BTM 2nd Stage, Kuvempu Nagar, Bengaluru 560076. Use the right side gate on the ground floor.",
  },
  {
    question: "Is there a curfew for residents?",
    answer:
      "No. You can come and go 24/7. Biometric entry, CCTV, a security guard and a resident female warden keep the PG secure.",
  },
  {
    question: "How can I book a room or schedule a visit?",
    answer:
      "Choose your room and move-in plan in the Plan your visit form to message us on WhatsApp, or call 88833 99299. We'll confirm availability, rent and a visit time with you.",
  },
];

const absolute = (path: string) => new URL(path, SITE_URL).toString();

/**
 * JSON-LD for the home page. Only facts shown on the page; no prices, ratings, reviews or
 * opening hours. FAQ markup is left out: Google limits FAQ rich results to authoritative
 * government and health sites, and the FAQs are already plain HTML on the page.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LodgingBusiness",
      "@id": `${SITE_URL}#pg`,
      url: SITE_URL,
      name: BUSINESS_NAME,
      description:
        "Paying guest accommodation for women in BTM 2nd Stage, Bengaluru, with single, two, three and four sharing rooms, three home-style meals a day, Wi-Fi, daily housekeeping and 24/7 secure access.",
      telephone: "+918883399299",
      logo: absolute("/assets/icons/sri-sai-balaji-icon-512.png"),
      image: [
        absolute("/assets/photos/sri-sai-balaji-pg-building-btm-2nd-stage.webp"),
        absolute("/assets/photos/single-sharing-room-study-table-btm-ladies-pg.webp"),
        absolute("/assets/photos/two-sharing-room-btm-ladies-pg.webp"),
        absolute("/assets/photos/dining-common-area-ladies-pg-btm.webp"),
        absolute("/assets/photos/terrace-panorama-ladies-pg-btm.webp"),
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS.street,
        postalCode: ADDRESS.postalCode,
        addressLocality: ADDRESS.locality,
        addressRegion: ADDRESS.region,
        addressCountry: ADDRESS.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: PG_LOCATION.lat, longitude: PG_LOCATION.lng },
      hasMap: MAPS_URL,
      amenityFeature: [
        "Wi-Fi",
        "Biometric entrance",
        "CCTV",
        "Security guard",
        "Resident female warden",
        "Daily housekeeping",
        "Three meals a day",
        "Self-cooking kitchen",
        "24/7 RO drinking water",
        "Lift",
        "Power backup",
        "Washing machines",
        "Terrace",
      ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: BUSINESS_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}#pg` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}#webpage`,
      url: SITE_URL,
      name: "Sri Sai Balaji Luxury PG for Ladies in BTM 2nd Stage, Bengaluru",
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}#website` },
      about: { "@id": `${SITE_URL}#pg` },
      primaryImageOfPage: absolute("/assets/photos/single-sharing-room-study-table-btm-ladies-pg.webp"),
    },
  ],
};

/** Serialises JSON-LD for a <script> tag; escaping "<" keeps any value from closing the tag early. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

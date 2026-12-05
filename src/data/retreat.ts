export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface StayFormat {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  idealFor: string;
  description: string;
  highlights: string[];
  enquiryNote: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
  timeOfDay: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Surroundings" | "Stay" | "Experiences" | "Dining" | "Videos";
  caption: string;
  image: string;
  alt: string;
  aspect: "landscape" | "portrait";
  spanClass: string;
  videoSrc?: string;
}

export const RETREAT_BRAND = {
  name: "MUPPRA",
  tagline: "Nature Retreat & Holiday Stay",
  locationLabel: "Khatpewadi, Bhukum · Pune",
  logo: "/images/muppra-logo.webp",
  emblem: "/images/muppra-emblem.webp",
  hospitalWebsiteUrl: "https://muppra.com/",
  hospitalLabel: "MUPPRA Ayurvedic Hospital & Clinics",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Stay", href: "#stay", id: "stay" },
  { label: "Experiences", href: "#experiences", id: "experiences" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/**
 * Verified contact & location details sourced from muppra.com/contact/,
 * MUPPRA's social channels, and the Bhukum campus directory.
 */
export const RETREAT_CONTACT = {
  propertyName: "MUPPRA Nature Retreat Campus, Bhukum",
  addressLines: [
    "Off Bharat Petroleum Petrol Pump, near Pathyam Ayurvedic Restaurant,",
    "Khatpewadi, Bhukum, Pune, Maharashtra 412115",
  ],
  fullAddress:
    "Off Bharat Petroleum Petrol Pump, near Pathyam Ayurvedic Restaurant, Khatpewadi, Bhukum, Pune, Maharashtra 412115",
  bhukumPhones: [
    { display: "+91 91756 92255", href: "tel:+919175692255" },
    { display: "+91 91757 92255", href: "tel:+919175792255" },
  ],
  helplinePhone: {
    display: "+91 94049 92255",
    href: "tel:+919404992255",
  },
  whatsappNumber: "919404992255",
  defaultWhatsappMessage:
    "Hello Team MUPPRA, I would like to enquire about a peaceful holiday stay / weekend retreat at your 25-acre Bhukum campus (cottages, meals, and availability).",
  email: "contact@muppra.com",
  facebookUrl: "https://www.facebook.com/muppra/",
  instagramUrl: "https://www.instagram.com/muppra_kerala_ayurvedic/",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=MUPPRA+Kerala+Ayurvedic+Hospital+Bhukum+Pune+412115",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=MUPPRA+Kerala+Ayurvedic+Hospital,+Bhukum,+Pune+412115&z=15&output=embed",
  coordinates: {
    lat: 18.4945,
    lng: 73.7214,
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? RETREAT_CONTACT.defaultWhatsappMessage;
  return `https://wa.me/${RETREAT_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

/**
 * Visual asset registry combining verified enhanced on-site Bhukum campus
 * photography & reels with atmospheric hero/dining/farm previews where on-site
 * photos were not yet supplied.
 */
export const RETREAT_IMAGES = {
  isPreviewPlaceholder: true,
  previewDisclosure:
    "Featuring authentic photography & compressed campus reels from MUPPRA Bhukum alongside select curated dining and retreat previews.",
  hero: {
    src: "/images/hero-bhukum.webp",
    alt: "Lush green lawn, red-brick Mangalore-tiled cottages, black garden lamps, and palm trees with Bhukum hills in the background",
  },
  aboutCourtyard: {
    src: "/images/real-cottage-walkway.webp",
    alt: "Shaded stone walkway beside red-brick Mangalore-tiled cottages, green lawns, and flowering frangipani trees at MUPPRA Bhukum",
  },
  aboutCanopy: {
    src: "/images/real-pavilion-trees.webp",
    alt: "Tree-framed red-brick Kerala-style pavilion with terracotta planters and tiled roof at the Bhukum campus",
  },
  stayInterior: {
    src: "/images/real-cottage-lawns.webp",
    alt: "Red-brick and Mangalore-tiled cottages beside manicured lawns, vintage lamp posts, and lush greenery at MUPPRA Bhukum",
  },
  stayVeranda: {
    src: "/images/real-teak-lounge.webp",
    alt: "Carved Kerala teakwood doors, coffered ceiling, traditional artwork, and warm wooden seating inside MUPPRA Bhukum",
  },
  diningSattvik: {
    src: "/images/dining-sattvik.webp",
    alt: "Farm-to-table traditional vegetarian Satvik thali prepared with organic vegetables, warm rotis, and A2 buttermilk",
  },
  diningGarden: {
    src: "/images/real-dining-hall.webp",
    alt: "Pathyam brick-and-wood dining hall with large windows overlooking the green Bhukum hills",
  },
  hillsPanorama: {
    src: "/images/gallery-hills.webp",
    alt: "Panoramic golden-hour view over the green Bhukum hills and quiet countryside near Pune",
  },
};

export const STAY_FORMATS: StayFormat[] = [
  {
    id: "cottage-staycation",
    title: "Hill-View Cottages & Balcony Rooms",
    subtitle: "Air-Conditioned Stays Overlooking Greenery",
    duration: "Weekend or Custom Nights",
    idealFor: "Couples, families & peaceful staycations",
    description:
      "Set amidst the 25–27 acre green campus in Bhukum, guests stay in charming red-brick & wooden air-conditioned cottages and spotless rooms with private balconies overlooking manicured lawns, hills, and herb plantations.",
    highlights: [
      "Air-conditioned cottages & single, twin, or triple occupancy rooms",
      "Private balconies & stone pathways lined with manicured lawns",
      "Group accommodation options also available on request",
      "Peaceful, alcohol-free & party-free environment focused on rest",
    ],
    enquiryNote:
      "Please confirm directly with our Bhukum desk via +91 91756 92255 or +91 91757 92255 whether your room tariff includes meals and relaxation sessions.",
  },
  {
    id: "family-getaway",
    title: "Family Staycation & Day Outing",
    subtitle: "Unhurried Time Together Near Pune",
    duration: "Day Visit or Weekend (Fri – Sun)",
    idealFor: "Families with elders & children",
    description:
      "Just 20–30 minutes from Chandni Chowk, families gather for level lamp-lit garden walks ideal for senior citizens, morning birdwatching, visits to the 100+ indigenous Tharparkar cow Gaushala, and sunset Satvik thalis at Pathyam.",
    highlights: [
      "20–30 minute drive from Chandni Chowk along Mulshi Road",
      "Flat, senior-friendly paved garden walkways beside lush lawns",
      "Gaushala visits with 100+ indigenous Tharparkar cows & A2 dairy",
      "Fresh vegetarian Satvik meals at on-campus Pathyam restaurant",
    ],
    enquiryNote:
      "Confirm weekend cottage availability and family meal inclusions directly with our Bhukum desk before arrival.",
  },
  {
    id: "rejuvenation-pause",
    title: "Preventive Rejuvenation & Digital Detox",
    subtitle: "2-to-5-Day Stress-Relief Pause",
    duration: "2 to 5 Nights · No Diagnosis Needed",
    idealFor: "Healthy guests seeking deep rest",
    description:
      "Designed for healthy holidaymakers looking to unplug from screens. Combine serene wooden lounges, quiet nature walks, and meditation halls with optional short stress-relief sessions such as Abhyangam or Shirodhara—no medical condition required.",
    highlights: [
      "Short 2-to-5-day preventive stress-relief and relaxation stays",
      "Optional Abhyangam & Shirodhara relaxation sessions on campus",
      "Dedicated meditation halls and quiet early-morning trails",
      "Digital-detox pace: no loud music, swimming pools, or alcohol",
    ],
    enquiryNote:
      "Call our Bhukum hospitality lines to customize a 2-to-5-day stay with meals and relaxation sessions.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "nature-walks",
    number: "01",
    title: "25-Acre Trails & Garden Paths",
    tag: "Outdoors · Campus Walkways",
    timeOfDay: "Early Morning",
    description:
      "Stroll along sunlit, flowering walkways and manicured lawns across the 25–27 acre Bhukum campus. Guests love the crisp morning breeze, birdwatching, and peaceful green surroundings far from city horns.",
    image: "/images/real-garden-path.webp",
    alt: "Sunlit campus garden walkway framed by flowering bushes, mature trees, and lamp posts at MUPPRA Bhukum",
  },
  {
    id: "farm-sanctuary",
    number: "02",
    title: "100+ Tharparkar Cow Gaushala",
    tag: "Farm Life · Pure A2 Dairy",
    timeOfDay: "Morning & Afternoon",
    description:
      "Visit the campus Gaushala home to over 100 indigenous Tharparkar & Gir cows, explore organic vegetable gardens, and pick up fresh A2 ghee and dairy products near the entrance.",
    image: "/images/real-gaushala-cow.webp",
    alt: "Indigenous calf and cows resting peacefully inside the Bhukum campus Gaushala",
  },
  {
    id: "yoga-stillness",
    number: "03",
    title: "Yoga, Meditation & Rejuvenation",
    tag: "Preventive Wellness · 2–5 Days",
    timeOfDay: "Morning & Dusk",
    description:
      "Unwind in serene meditation halls and open-air yoga spaces, or book short 2-to-5-day stress-relief sessions like Abhyangam and Shirodhara—created for healthy travellers seeking pure relaxation.",
    image: "/images/exp-yoga-pavilion.webp",
    alt: "Open-air timber and stone meditation and yoga pavilion surrounded by lush green foliage",
  },
  {
    id: "kerala-hospitality",
    number: "04",
    title: "Traditional Warmth & Quiet Lounges",
    tag: "Slow Living · Heritage Spaces",
    timeOfDay: "All Day",
    description:
      "Gather in warm red-brick and carved-teak lounges lit by traditional brass Nilavilakku lamps and floral Pookkalam—an intentionally calm, alcohol-free sanctuary built for families and senior citizens.",
    image: "/images/real-pookkalam-lamp.webp",
    alt: "Traditional lit Kerala brass Nilavilakku lamp and floral Pookkalam inside the brick-and-wood lounge at MUPPRA Bhukum",
  },
  {
    id: "sahyadri-dusk",
    number: "05",
    title: "Bhukum Sunset Views & Breeze",
    tag: "Evenings · Pathyam Horizon",
    timeOfDay: "Golden Hour",
    description:
      "As cool evening breezes sweep across Khatpewadi, watch golden sunsets settle behind the western hills from the campus lawns and Pathyam restaurant terrace before an unhurried dinner.",
    image: "/images/gallery-hills.webp",
    alt: "Golden hour sunset mist over green Bhukum hills and quiet valley landscape",
  },
];

export const DINING_HIGHLIGHTS = [
  {
    title: "Pathyam Ayurvedic Restaurant",
    detail:
      "On-campus vegetarian restaurant led by Ayurvedic chefs, welcoming both residential guests and Pune weekend day-trippers.",
  },
  {
    title: "On-Site Organic Vegetables",
    detail:
      "Fresh seasonal produce grown right on the 25-acre campus farm using natural organic manure and sustainable methods.",
  },
  {
    title: "Fresh A2 Cow Dairy & Ghee",
    detail:
      "Traditional recipes enriched with fresh milk, curd, buttermilk, and pure A2 ghee from the campus's 100+ Tharparkar cows.",
  },
  {
    title: "Satvik Thalis & Sunset Views",
    detail:
      "Wholesome, lightly spiced traditional meals served indoors or in breezy outdoor garden seating overlooking the evening sky.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-cottage-lawns",
    title: "Brick Cottages & Green Lawns",
    category: "Stay",
    caption:
      "Real Bhukum campus view: red-brick Mangalore-tiled cottages beside manicured lawns and lamp-lit stone walkways.",
    image: "/images/real-cottage-lawns.webp",
    alt: "Red-brick and Mangalore-tiled cottages with manicured lawns and vintage garden lamps at MUPPRA Bhukum",
    aspect: "landscape",
    spanClass: "md:col-span-8 md:row-span-2",
  },
  {
    id: "g-pavilion-trees",
    title: "Tree-Framed Kerala Pavilion",
    category: "Surroundings",
    caption:
      "The serene main pavilion nestled under mature trees with terracotta planters.",
    image: "/images/real-pavilion-trees.webp",
    alt: "Tree-framed red-brick Kerala pavilion with tiled roof and red planters",
    aspect: "landscape",
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "g-garden-path",
    title: "Flowering Garden Pathway",
    category: "Surroundings",
    caption:
      "Lush flowering hedges and lamp posts leading guests into the retreat.",
    image: "/images/real-garden-path.webp",
    alt: "Sunlit garden walkway with flowering yellow bushes and black lamp posts",
    aspect: "landscape",
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "g-video-cottages",
    title: "Campus Tour: Cottages & Inauguration Reel",
    category: "Videos",
    caption:
      "Walk through our wooden cottages, outdoor patio seating, and brick cottage pathways in Bhukum.",
    image: "/images/reel-cottages-poster.webp",
    alt: "Wooden cottage with tiled roof and outdoor seating deck at MUPPRA Bhukum",
    aspect: "portrait",
    spanClass: "md:col-span-4 md:row-span-2",
    videoSrc: "/videos/bhukum-cottages-tour.mp4",
  },
  {
    id: "g-video-campus",
    title: "Campus Tour: Bamboo Walk & Dining Hall",
    category: "Videos",
    caption:
      "Explore the bamboo-lined pathways, fresh herbal atmosphere, and spacious brick-and-wood dining hall.",
    image: "/images/reel-campus-poster.webp",
    alt: "Bamboo-lined sunlit garden pathway inside the Bhukum campus",
    aspect: "portrait",
    spanClass: "md:col-span-4 md:row-span-2",
    videoSrc: "/videos/bhukum-campus-walk.mp4",
  },
  {
    id: "g-video-senior",
    title: "Peaceful Stays for Senior Citizens",
    category: "Videos",
    caption:
      "Evening strolls along flat garden paths, cottage veranda tea, and attentive hospitality for elders.",
    image: "/images/reel-senior-poster.webp",
    alt: "Senior couple walking happily along the lamp-lit brick cottage pathway at sunset",
    aspect: "portrait",
    spanClass: "md:col-span-4 md:row-span-2",
    videoSrc: "/videos/bhukum-senior-retreat.mp4",
  },
  {
    id: "g-dining",
    title: "Pathyam Satvik Thali",
    category: "Dining",
    caption:
      "Organic campus-grown vegetables, warm rotis, dal, pure A2 ghee, and buttermilk.",
    image: "/images/dining-sattvik.webp",
    alt: "Traditional Indian vegetarian Satvik thali served on brass tableware",
    aspect: "landscape",
    spanClass: "md:col-span-8 md:row-span-2",
  },
  {
    id: "g-dining-garden",
    title: "Pathyam Brick & Timber Dining Hall",
    category: "Dining",
    caption:
      "Spacious red-brick dining hall with wooden ceilings and sunlit hill-view windows.",
    image: "/images/real-dining-hall.webp",
    alt: "Brick-and-wood Pathyam dining hall overlooking green Bhukum hills",
    aspect: "portrait",
    spanClass: "md:col-span-4 md:row-span-2",
  },
  {
    id: "g-cottage-walkway",
    title: "Shaded Cottage Promenade",
    category: "Surroundings",
    caption:
      "Morning sunlight filtering through frangipani trees onto the quiet brick cottage walkway.",
    image: "/images/real-cottage-walkway.webp",
    alt: "Paved garden walkway beside brick cottages and green grass shaded by trees",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-teak-lounge",
    title: "Carved Teak Lounge & Doors",
    category: "Stay",
    caption:
      "Traditional Kerala woodwork, coffered ceiling, and quiet indoor lounge seating.",
    image: "/images/real-teak-lounge.webp",
    alt: "Carved Kerala wooden doors and cushioned teak bench inside MUPPRA Bhukum",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-entrance-lamp",
    title: "Marigold-Adorned Entrance",
    category: "Surroundings",
    caption:
      "Warm brick archways and Mangalore-tiled eaves welcoming guests to Bhukum.",
    image: "/images/real-entrance-lamp.webp",
    alt: "Brick entrance archway adorned with marigold garlands under tiled roof",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-pookkalam-lamp",
    title: "Nilavilakku & Floral Pookkalam",
    category: "Experiences",
    caption:
      "Warm traditional welcome inside our high-ceiling brick and timber gathering hall.",
    image: "/images/real-pookkalam-lamp.webp",
    alt: "Brass Nilavilakku lamp garlanded with jasmine over a floral Pookkalam",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-gathering-hall",
    title: "Family Gathering Lounge",
    category: "Experiences",
    caption:
      "Unhurried indoor gathering hall with traditional artwork and teak armchairs.",
    image: "/images/real-gathering-hall.webp",
    alt: "Spacious brick-and-wood lounge with floral Pookkalam and families relaxing",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-carved-reception",
    title: "Hand-Carved Teak Desk",
    category: "Stay",
    caption:
      "Intricate Kerala floral woodcarving at the main reception lounge.",
    image: "/images/real-carved-reception.webp",
    alt: "Hand-carved wooden reception desk beneath MUPPRA brass wall signage",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-garden-shrine",
    title: "Dhanvantari Garden Courtyard",
    category: "Experiences",
    caption:
      "Peaceful black-stone courtyard shrine shaded by mature campus trees.",
    image: "/images/real-garden-shrine.webp",
    alt: "Black granite courtyard pavilion draped in marigold garlands surrounded by greenery",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-rose-urli",
    title: "Rose-Petal Brass Urli Welcome",
    category: "Experiences",
    caption:
      "Thoughtful hospitality touches greeting every guest on arrival.",
    image: "/images/real-rose-urli.webp",
    alt: "Hospitality desk featuring brass urli filled with fresh rose petals",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-hills",
    title: "Bhukum Sunset Horizons",
    category: "Surroundings",
    caption:
      "Cool breezes and western hill views just 20–30 minutes from Chandni Chowk.",
    image: "/images/gallery-hills.webp",
    alt: "Panoramic view of emerald Bhukum hills and morning valley mist",
    aspect: "landscape",
    spanClass: "md:col-span-12 md:row-span-2",
  },
];

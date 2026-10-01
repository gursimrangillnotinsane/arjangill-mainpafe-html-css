export const site = {
  name: "Arjan Gill",
  fullName: "Arjan Gill Sounds and Light",
  tagline: "Sound and Light",
  description:
    "The finest sound and DJ store in Punjab. Live sound, retail, installation and custom manufacturing of professional audio equipment.",
  url: "https://arjangillsounds.com",
  founded: 1960,
  founder: "S. Arjan Singh Gill",
  slogan: "Punjab's trusted sound since 1960",
  logo: "/assets/img/logo.svg",
  // Square AG emblem for small badges (header, footer, admin).
  logoMark: "/assets/logos/logo-mark.png",
  knowsLanguage: ["pa", "hi", "en"],
  currenciesAccepted: "INR",
  paymentAccepted: "UPI, Cash, Bank Transfer",
  areaServed: [
    "Khamanon",
    "Fatehgarh Sahib",
    "Sirhind",
    "Morinda",
    "Ludhiana",
    "Patiala",
    "Chandigarh",
    "Ropar",
    "Punjab",
    "North India",
  ],
  address: {
    lines: [
      "Sco No.3,4, Back Side Bus Stand,",
      "Arjan Gill Market, Khamanon (141801),",
      "Punjab, India",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d277.72740856870126!2d76.34008898607536!3d30.81630398534572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3910069899c965d3%3A0xa162bbf19f097bd8!2sARJAN%20GILL%20SOUNDS%20BEST%20DJ%20%26%20LIVE%20SOUND%20%7C%20SPEAKER%20%7C%20AMPLIFIER%20%7C%20DJ%20LIGHTS%20SHOP!5e0!3m2!1sen!2sin!4v1688810730748!5m2!1sen!2sin",
  },
  email: "arjangillsound91@gmail.com",
  contacts: [
    {
      name: "Bikramjit Singh",
      role: "Equipment Inquiry",
      phone: "+91 98553 27591",
      phoneRaw: "+919855327591",
      whatsapp:
        "https://wa.me/919855327591?text=I%20would%20like%20to%20get%20more%20info%20on%20product",
      vcf: "/vcard/bikramjit-singh.vcf",
      qr: "/vickyscan.jpg",
    },
    {
      name: "Harpreet Singh",
      role: "Live Sound Booking",
      phone: "+91 94175 38691",
      phoneRaw: "+919417538691",
      whatsapp:
        "https://wa.me/919417538691?text=I%20would%20like%20to%20book%20a%20show%20on%20",
      vcf: "/vcard/harpreet-singh.vcf",
      qr: null,
    },
  ],
  socials: [
    {
      label: "YouTube",
      href: "https://www.youtube.com/@arjangillsounds9191",
      icon: "youtube",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/ArjanGillSound/",
      icon: "facebook",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/arjan_gill_sound_and_light/",
      icon: "instagram",
    },
    {
      label: "Email",
      href: "mailto:arjangillsound91@gmail.com",
      icon: "mail",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/919855327591?text=I%20would%20like%20to%20get%20more%20info%20on%20product",
      icon: "whatsapp",
    },
  ],
  credits: {
    label: "Gursimran Gill",
    href: "https://www.instagram.com/gursimran.z/",
  },
} as const;

export const mapsQuery = "Arjan Gill Sounds and Light, Khamanon, Punjab 141801";

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;

// Opening hours in minutes from midnight. Index 0 = Sunday.
export const openingHours: { day: number; open: number; close: number }[] = [
  { day: 0, open: 600, close: 840 },
  { day: 1, open: 540, close: 1200 },
  { day: 2, open: 540, close: 1200 },
  { day: 3, open: 540, close: 1200 },
  { day: 4, open: 540, close: 1200 },
  { day: 5, open: 540, close: 1200 },
  { day: 6, open: 540, close: 1200 },
];

export const upiQr = "/vickyscan.jpg";

// Add YouTube video ids here to show embedded live-show clips on the home page.
export const youtubeVideos: { id: string; title: string }[] = [];

// Single source of truth for the headline numbers. Hero and the Counts section
// read from here so the claims can never drift apart.
export const yearsOfExperience = new Date().getFullYear() - site.founded;

export const keyStats = {
  years: yearsOfExperience,
  liveShows: 7000,
  happyClients: 1500,
  brands: 10,
} as const;

export const youtubeChannel = "https://www.youtube.com/@arjangillsounds9191";

// Set a real Google rating and review count once available. Left null so the
// site never shows a made-up number.
export const googleReviews: { rating: number | null; count: number | null; url: string } = {
  rating: null,
  count: null,
  url: mapsUrl,
};

// Optional WhatsApp catalogue link (WhatsApp Business catalogue).
export const whatsappCatalogue: string | null = null;

export const team = [
  {
    name: "S. Arjan Singh Gill",
    roleKey: "founderTitle",
    image: "/assets/img/team/founder.jpg",
    phoneRaw: null,
  },
  {
    name: "Bikramjit Singh",
    roleKey: "equipmentInquiry",
    image: "/assets/img/team/bikramjit.jpg",
    phoneRaw: "+919855327591",
  },
  {
    name: "Harpreet Singh",
    roleKey: "liveSoundBooking",
    image: "/assets/img/team/harpreet.jpg",
    phoneRaw: "+919417538691",
  },
] as const;

export const areas = [
  { slug: "khamanon", name: "Khamanon", pa: "ਖਮਾਣੋਂ", hi: "खमानों" },
  { slug: "fatehgarh-sahib", name: "Fatehgarh Sahib", pa: "ਫਤਿਹਗੜ੍ਹ ਸਾਹਿਬ", hi: "फतेहगढ़ साहिब" },
  { slug: "sirhind", name: "Sirhind", pa: "ਸਰਹਿੰਦ", hi: "सरहिंद" },
  { slug: "morinda", name: "Morinda", pa: "ਮੋਰਿੰਡਾ", hi: "मोरिंडा" },
  { slug: "ludhiana", name: "Ludhiana", pa: "ਲੁਧਿਆਣਾ", hi: "लुधियाना" },
  { slug: "patiala", name: "Patiala", pa: "ਪਟਿਆਲਾ", hi: "पटियाला" },
  { slug: "chandigarh", name: "Chandigarh", pa: "ਚੰਡੀਗੜ੍ਹ", hi: "चंडीगढ़" },
  { slug: "ropar", name: "Ropar", pa: "ਰੂਪਨਗਰ", hi: "रूपनगर" },
] as const;

export const clients = [
  { name: "Aerons", src: "/assets/img/clients/aerons.png" },
  { name: "Ahuja", src: "/assets/img/clients/ahuja-logo (2).png" },
  { name: "JTS", src: "/assets/img/clients/jts.png" },
  { name: "AKG Harman", src: "/assets/img/clients/akg-by-harman-logo-vector.png" },
  { name: "Allen & Heath", src: "/assets/img/clients/allen & heath AH_375.png" },
  { name: "Lexicon", src: "/assets/img/clients/lexicon.png" },
  { name: "Sennheiser", src: "/assets/img/clients/Sennheiser-Logo.png" },
  { name: "Shure", src: "/assets/img/clients/shure.png" },
  { name: "Soundcraft", src: "/assets/img/clients/soundcraft.png" },
  { name: "Yamaha", src: "/assets/img/clients/yamaha.png" },
] as const;

export type Brand = {
  slug: string;
  name: string;
  src: string;
  authorised: boolean;
};

// Authorised brands. `clients` is kept as the logo strip used on the home page;
// `brands` is the structured list used for hub pages and schema.
export const brands: Brand[] = clients.map((client) => ({
  slug: client.name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-"),
  name: client.name,
  src: client.src,
  authorised: true,
}));

export const services = [
  {
    icon: "live",
    hash: "#order",
    external: false,
  },
  {
    icon: "retail",
    hash: "/products",
    external: false,
  },
  {
    icon: "installation",
    hash: "#order",
    external: false,
  },
  {
    icon: "repair",
    hash: "#order",
    external: false,
  },
  {
    icon: "manufacturing",
    hash: "/products",
    external: false,
  },
  {
    icon: "rental",
    hash: "#order",
    external: false,
  },
] as const;

export const features = [
  {
    icon: "quality",
    title: "Quality",
    description:
      "We provide the best quality in live sound and original equipment from major companies.",
  },
  {
    icon: "affordability",
    title: "Affordability",
    description:
      "We provide services at a fair price, available across North India with delivery across the country.",
  },
  {
    icon: "availability",
    title: "Availability",
    description:
      "Here you can find all kinds of live sound hardware such as speakers, amplifiers, mixers, cables and more.",
  },
  {
    icon: "warranty",
    title: "Warranty",
    description:
      "We provide warranty on the original products of the companies we represent.",
  },
] as const;

export const stats = [
  { icon: "smile", value: 1500, label: "Happy Clients", note: "make us happy." },
  { icon: "speaker", value: 7000, label: "Live shows", note: "across all India and counting." },
  {
    icon: "clock",
    from: 1955,
    value: 1960,
    label: "The year",
    note: `in which this company was founded by ${site.founder}.`,
  },
  {
    icon: "award",
    value: 10,
    label: "Brands",
    note: "authorised and genuine products from the leading audio companies.",
  },
] as const;

export const testimonials = [
  {
    name: "Varinder Sandhu",
    role: "Forestep Institute",
    image: "/assets/img/testimonials/varinder.png",
    quote: "Best quality sound system in Punjab.",
  },
  {
    name: "Inder Mehra",
    role: "",
    image: "/assets/img/testimonials/indra.png",
    quote: "Awesome experience.",
  },
  {
    name: "Yogesh Batra",
    role: "",
    image: "/assets/img/testimonials/yogesh.png",
    quote:
      "A very good quality sound provided by them to singers with their awesome music system.",
  },
  {
    name: "Platinum Desire Music",
    role: "",
    image: "/assets/img/testimonials/platinum.png",
    quote: "Ghaint Sound 👌👌",
  },
  {
    name: "Khed Mela",
    role: "",
    image: "/assets/img/testimonials/khed.png",
    quote: "Very talented & expert in their fields.",
  },
] as const;


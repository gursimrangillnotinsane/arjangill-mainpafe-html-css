import type { GalleryCategory, ProductCategory } from "@/lib/types";

export type SeedProduct = {
  name: string;
  category: ProductCategory;
  image: string;
};

export type SeedGalleryItem = {
  image: string;
  category: GalleryCategory;
};

export const seedProducts: SeedProduct[] = [
  { name: "RMX HD 4050 II", category: "amplifier", image: "/assets/img/portfolio/1.jpg" },
  { name: "RMX HD 5050 II", category: "amplifier", image: "/assets/img/portfolio/2.jpg" },
  { name: "CA 4000II", category: "amplifier", image: "/assets/img/portfolio/5.jpg" },
  { name: "CA 5000II", category: "amplifier", image: "/assets/img/portfolio/6.jpg" },
  { name: "CA 6500II", category: "amplifier", image: "/assets/img/portfolio/7.jpg" },
  { name: "CA 8500II", category: "amplifier", image: "/assets/img/portfolio/8.jpg" },
  { name: "HD 5001", category: "amplifier", image: "/assets/img/portfolio/9.jpg" },
  { name: "HD 7001", category: "amplifier", image: "/assets/img/portfolio/10.jpg" },
  { name: "HD 9001", category: "amplifier", image: "/assets/img/portfolio/11.jpg" },
  { name: "LA 14004", category: "amplifier", image: "/assets/img/portfolio/12.jpg" },
  { name: "LA 18004", category: "amplifier", image: "/assets/img/portfolio/13.jpg" },
  { name: "LA 21004", category: "amplifier", image: "/assets/img/portfolio/14.jpg" },
  { name: "R1000", category: "amplifier", image: "/assets/img/portfolio/15.jpg" },
  { name: "R2400", category: "amplifier", image: "/assets/img/portfolio/16.jpg" },
  { name: "R3200", category: "amplifier", image: "/assets/img/portfolio/17.jpg" },
  { name: "AMX6U", category: "mixer", image: "/assets/img/portfolio/mix-1.jpg" },
  { name: "AMX8U", category: "mixer", image: "/assets/img/portfolio/mix-2.jpg" },
  { name: "AMX12U", category: "mixer", image: "/assets/img/portfolio/mix-3.jpg" },
  { name: "SG1203U", category: "mixer", image: "/assets/img/portfolio/mix-4.jpg" },
  { name: "SG1603U", category: "mixer", image: "/assets/img/portfolio/mix-5.jpg" },
  { name: "Yamaha MG20XU", category: "mixer", image: "/assets/img/portfolio/mix-6.jpg" },
  { name: "Yamaha MG16X", category: "mixer", image: "/assets/img/portfolio/mix-7.jpg" },
  { name: "Yamaha MG10X", category: "mixer", image: "/assets/img/portfolio/mix-8.jpg" },
  { name: "Yamaha MGP24X", category: "mixer", image: "/assets/img/portfolio/mix-9.jpg" },
  { name: "Yamaha MGP32X", category: "mixer", image: "/assets/img/portfolio/mix-10.jpg" },
  { name: "Signature 22", category: "mixer", image: "/assets/img/portfolio/mix-11.jpg" },
  { name: "Soundcraft LX7ii 24", category: "mixer", image: "/assets/img/portfolio/mix-12.jpg" },
  { name: "Soundcraft GB4-24", category: "mixer", image: "/assets/img/portfolio/mix-13.0.JPG" },
  { name: "Soundcraft GB8 32", category: "mixer", image: "/assets/img/portfolio/mix-14.jpg" },
  { name: 'v15" Monitor', category: "manufactured", image: "/assets/img/portfolio/cab-1.jpg" },
  { name: 'v215" Top', category: "manufactured", image: "/assets/img/portfolio/cab-2.jpg" },
  { name: 'v210 Linear', category: "manufactured", image: "/assets/img/portfolio/cab-3.jpg" },
  { name: 'v218 Bass', category: "manufactured", image: "/assets/img/portfolio/cab-4.jpg" },
  { name: 'AG15" Monitor', category: "manufactured", image: "/assets/img/portfolio/cab-5.jpg" },
  { name: 'AG215" Top', category: "manufactured", image: "/assets/img/portfolio/cab-6.jpg" },
  { name: "AG218 Bass", category: "manufactured", image: "/assets/img/portfolio/cab-7.jpg" },
  { name: "AG118 Bass", category: "manufactured", image: "/assets/img/portfolio/cab-8.jpg" },
  { name: "Ag112 Linear", category: "manufactured", image: "/assets/img/portfolio/cab-9.jpg" },
];

const shop: SeedGalleryItem[] = [1, 2, 3, 4, 5].map((n) => ({
  image: `/assets/img/gallery/${n}.jpg`,
  category: "shop" as const,
}));

const shows: SeedGalleryItem[] = Array.from({ length: 28 }, (_, i) => i + 6).map((n) => ({
  image: `/assets/img/gallery/${n}.jpg`,
  category: "show" as const,
}));

const us: SeedGalleryItem[] = [32, 33, 34, 35, 36, 37].map((n) => ({
  image: `/assets/img/gallery/${n}-us.jpg`,
  category: "us" as const,
}));

export const seedGallery: SeedGalleryItem[] = [...shop, ...shows, ...us];

export type SeedPackage = {
  title: string;
  titlePa: string;
  titleHi: string;
  description: string;
  descriptionPa: string;
  descriptionHi: string;
  includes: string[];
  includesPa: string[];
  includesHi: string[];
  price: string;
  priceMin: number;
};

export const seedPackages: SeedPackage[] = [
  {
    title: "Gurdwara Package",
    titlePa: "ਗੁਰਦੁਆਰਾ ਪੈਕੇਜ",
    titleHi: "गुरुद्वारा पैकेज",
    description: "A complete, reliable sound setup for daily kirtan and gurdwara programmes.",
    descriptionPa: "ਰੋਜ਼ਾਨਾ ਕੀਰਤਨ ਅਤੇ ਗੁਰਦੁਆਰਾ ਸਮਾਗਮਾਂ ਲਈ ਪੂਰਾ ਅਤੇ ਭਰੋਸੇਯੋਗ ਸਾਊਂਡ ਸੈੱਟਅੱਪ।",
    descriptionHi: "रोज़ाना कीर्तन और गुरुद्वारा कार्यक्रमों के लिए पूरा और भरोसेमंद साउंड सेटअप।",
    includes: [
      "2 top speakers with stands",
      "1 subwoofer",
      "8 channel mixer",
      "4 microphones and cables",
      "Installation and basic training",
    ],
    includesPa: [
      "2 ਟਾਪ ਸਪੀਕਰ ਸਟੈਂਡ ਸਮੇਤ",
      "1 ਸਬਵੂਫਰ",
      "8 ਚੈਨਲ ਮਿਕਸਰ",
      "4 ਮਾਈਕ੍ਰੋਫੋਨ ਅਤੇ ਕੇਬਲ",
      "ਇੰਸਟਾਲੇਸ਼ਨ ਅਤੇ ਬੁਨਿਆਦੀ ਸਿਖਲਾਈ",
    ],
    includesHi: [
      "2 टॉप स्पीकर स्टैंड सहित",
      "1 सबवूफर",
      "8 चैनल मिक्सर",
      "4 माइक्रोफोन और केबल",
      "इंस्टॉलेशन और बुनियादी ट्रेनिंग",
    ],
    price: "Call for best price",
    priceMin: 45000,
  },
  {
    title: "Small Wedding DJ Setup",
    titlePa: "ਛੋਟਾ ਵਿਆਹ ਡੀਜੇ ਸੈੱਟਅੱਪ",
    titleHi: "छोटा शादी डीजे सेटअप",
    description: "Everything you need for a small wedding or reception, set up by our team.",
    descriptionPa: "ਛੋਟੇ ਵਿਆਹ ਜਾਂ ਰਿਸੈਪਸ਼ਨ ਲਈ ਸਭ ਕੁਝ, ਸਾਡੀ ਟੀਮ ਵੱਲੋਂ ਲਗਾਇਆ ਗਿਆ।",
    descriptionHi: "छोटी शादी या रिसेप्शन के लिए सब कुछ, हमारी टीम द्वारा लगाया गया।",
    includes: [
      "2 top speakers with stands",
      "2 subwoofers",
      "DJ mixer and lights",
      "Wireless microphones",
      "Setup and operator support",
    ],
    includesPa: [
      "2 ਟਾਪ ਸਪੀਕਰ ਸਟੈਂਡ ਸਮੇਤ",
      "2 ਸਬਵੂਫਰ",
      "ਡੀਜੇ ਮਿਕਸਰ ਅਤੇ ਲਾਈਟਾਂ",
      "ਵਾਇਰਲੈੱਸ ਮਾਈਕ੍ਰੋਫੋਨ",
      "ਸੈੱਟਅੱਪ ਅਤੇ ਓਪਰੇਟਰ ਸਹਾਇਤਾ",
    ],
    includesHi: [
      "2 टॉप स्पीकर स्टैंड सहित",
      "2 सबवूफर",
      "डीजे मिक्सर और लाइट",
      "वायरलेस माइक्रोफोन",
      "सेटअप और ऑपरेटर सहायता",
    ],
    price: "Call for best price",
    priceMin: 75000,
  },
  {
    title: "School PA System",
    titlePa: "ਸਕੂਲ ਪੀਏ ਸਿਸਟਮ",
    titleHi: "स्कूल पीए सिस्टम",
    description: "Clear announcements, assemblies and functions for schools and colleges.",
    descriptionPa: "ਸਕੂਲਾਂ ਅਤੇ ਕਾਲਜਾਂ ਲਈ ਸਾਫ਼ ਐਲਾਨ, ਇਕੱਠ ਅਤੇ ਸਮਾਗਮ।",
    descriptionHi: "स्कूलों और कॉलेजों के लिए साफ़ घोषणा, सभा और कार्यक्रम।",
    includes: [
      "4 ceiling or wall speakers",
      "1 amplifier",
      "Podium microphone",
      "Cabling and installation",
    ],
    includesPa: [
      "4 ਸੀਲਿੰਗ ਜਾਂ ਵਾਲ ਸਪੀਕਰ",
      "1 ਐਂਪਲੀਫਾਇਰ",
      "ਪੋਡੀਅਮ ਮਾਈਕ੍ਰੋਫੋਨ",
      "ਕੇਬਲਿੰਗ ਅਤੇ ਇੰਸਟਾਲੇਸ਼ਨ",
    ],
    includesHi: ["4 सीलिंग या वॉल स्पीकर", "1 एम्पलीफायर", "पोडियम माइक्रोफोन", "केबलिंग और इंस्टॉलेशन"],
    price: "Call for best price",
    priceMin: 35000,
  },
  {
    title: "Starter DJ Kit",
    titlePa: "ਸ਼ੁਰੂਆਤੀ ਡੀਜੇ ਕਿੱਟ",
    titleHi: "स्टार्टर डीजे किट",
    description: "Start your DJ journey with genuine, reliable entry-level equipment.",
    descriptionPa: "ਅਸਲੀ ਅਤੇ ਭਰੋਸੇਯੋਗ ਐਂਟਰੀ-ਲੈਵਲ ਸਾਮਾਨ ਨਾਲ ਆਪਣਾ ਡੀਜੇ ਸਫ਼ਰ ਸ਼ੁਰੂ ਕਰੋ।",
    descriptionHi: "असली और भरोसेमंद एंट्री-लेवल सामान के साथ अपना डीजे सफर शुरू करें।",
    includes: [
      "2 top speakers with stands",
      "1 subwoofer",
      "DJ controller and mixer",
      "Wired microphone",
      "Cables and carry covers",
    ],
    includesPa: [
      "2 ਟਾਪ ਸਪੀਕਰ ਸਟੈਂਡ ਸਮੇਤ",
      "1 ਸਬਵੂਫਰ",
      "ਡੀਜੇ ਕੰਟਰੋਲਰ ਅਤੇ ਮਿਕਸਰ",
      "ਵਾਇਰਡ ਮਾਈਕ੍ਰੋਫੋਨ",
      "ਕੇਬਲ ਅਤੇ ਕਵਰ",
    ],
    includesHi: [
      "2 टॉप स्पीकर स्टैंड सहित",
      "1 सबवूफर",
      "डीजे कंट्रोलर और मिक्सर",
      "वायर्ड माइक्रोफोन",
      "केबल और कवर",
    ],
    price: "Call for best price",
    priceMin: 55000,
  },
];

export const seedPosts = [
  {
    title: "Welcome to the Arjan Gill Sounds blog",
    slug: "welcome",
    excerpt:
      "News, event highlights and gear guides from the team at Arjan Gill Sounds and Light.",
    content:
      "## Welcome\n\nWe are excited to launch our new website and blog. Here we will share **live sound tips**, event highlights, new arrivals in the store and custom builds from our workshop.\n\n- Live sound stories from across Punjab\n- New gear and product announcements\n- Behind the scenes at our Khamanon store\n\nStay tuned and follow us on [YouTube](https://www.youtube.com/@arjangillsounds9191) for the latest show footage.",
    coverImage: "",
    published: true,
  },
];

export type SeedArtist = {
  name: string;
  namePa: string;
  nameHi: string;
};

// Saved as unpublished drafts: the owner must confirm each artist (and give
// permission to name them) before publishing from the admin panel.
export const seedArtists: SeedArtist[] = [
  { name: "Tarsem Jassar", namePa: "ਤਰਸੇਮ ਜੱਸੜ", nameHi: "तरसेम जस्सड़" },
  { name: "Kanwar Grewal", namePa: "ਕੰਵਰ ਗਰੇਵਾਲ", nameHi: "कंवर ग्रेवाल" },
  { name: "Resham Singh Anmol", namePa: "ਰੇਸ਼ਮ ਸਿੰਘ ਅਨਮੋਲ", nameHi: "रेशम सिंह अनमोल" },
  { name: "Hardeep Grewal", namePa: "ਹਰਦੀਪ ਗਰੇਵਾਲ", nameHi: "हरदीप ग्रेवाल" },
];

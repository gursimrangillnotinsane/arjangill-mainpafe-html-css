export const locales = ["pa", "hi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pa";

export const localeNames: Record<Locale, string> = {
  pa: "ਪੰਜਾਬੀ",
  hi: "हिन्दी",
  en: "English",
};

export const localeHtmlLang: Record<Locale, string> = {
  pa: "pa-Guru",
  hi: "hi-Deva",
  en: "en",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function resolveLocale(value: unknown): Locale {
  return isLocale(value) ? value : defaultLocale;
}

const en = {
  meta: {
    tagline: "Punjab's trusted sound since 1960",
  },
  nav: {
    home: "Home",
    products: "Products",
    bookSound: "Book Sound",
    photos: "Photos",
    contact: "Contact",
    blog: "Blog",
    artists: "Artists",
    shows: "Shows",
    services: "Services",
    calculator: "Calculator",
    allServices: "All services",
  },
  actions: {
    call: "Call",
    whatsapp: "WhatsApp",
    directions: "Directions",
    order: "Order",
    callBack: "Call Me Back",
    callNow: "Call Now",
    enquire: "Enquire",
    orderThis: "Enquire about this product",
    whatsappProduct: "WhatsApp about this product",
    getDirections: "Get Directions",
    viewDetails: "View details",
    viewAll: "View all",
    readMore: "Read more",
    sendMessage: "Send Message",
    saveContact: "Save Contact",
    backToProducts: "Back to products",
    backToBlog: "Back to blog",
    language: "Language",
    listen: "Listen",
    close: "Close",
    seeAllReviews: "See all reviews on Google",
    chatCatalogue: "WhatsApp catalogue",
    bookNow: "Book now",
  },
  hero: {
    badge: "Since 1960 - Khamanon, Punjab",
    title: "ARJAN GILL",
    subtitle: "Sound and Light",
    headline: "Punjab's trusted sound since 1960",
    description:
      "Live sound for weddings, jagratas, kirtan and concerts. Genuine equipment, honest prices and a team that answers the phone.",
  },
  stats: {
    years: "Years of experience",
    shows: "Live shows",
    clients: "Happy clients",
  },
  about: {
    eyebrow: "About Us",
    title: "The finest sound and DJ store in Punjab",
    lead: "Step into our world of cutting-edge technology, premium equipment and expert advice, where every audiophile's dream becomes a reality.",
    points: [
      "Bringing your events to life with exceptional live sound. From concerts to conferences, we deliver crystal-clear, immersive audio.",
      "From speakers to amplifiers, subwoofers to headphones, we help every customer find the right match for their needs.",
      "Knowledgeable and passionate audio experts are at your service, ready to guide you through the intricacies of sound technology.",
    ],
    outro:
      "At our sound system shop, we strive for nothing less than perfection in sound reproduction. Visit us and discover the true potential of your music.",
    cta: "See our work",
  },
  clients: {
    label: "Authorised and genuine products",
  },
  photos: {
    title: "Moments from the stage",
    subtitle: "Live shows, our shop and the team behind the sound.",
    categories: { show: "Shows", shop: "Shop", us: "Us" },
  },
  serviceDetail: {
    idealFor: "Who it is for",
    process: "How it works",
    recent: "Recently done",
    recentSubtitle: "A few of our latest jobs for this service.",
    allShows: "See all shows and projects",
    others: "Other services",
    ask: "Ask about this service",
  },
  instagram: {
    eyebrow: "Instagram",
    title: "Latest reels and shows",
    subtitle: "Straight from our Instagram: recent shows, setups and behind the scenes.",
    follow: "Follow us on Instagram",
    watch: "Watch on Instagram",
  },
  services: {
    eyebrow: "Services",
    title: "What we do best",
    subtitle: "From one-off shows to full installs and custom-built cabinets, we cover the entire audio chain.",
    items: [
      {
        title: "Live Sound",
        description:
          "Live sound for weddings, concerts, jagratas, kirtan and every kind of function.",
      },
      {
        title: "Retail",
        description: "Genuine sound and light products from the leading brands in the industry.",
      },
      {
        title: "Installation",
        description:
          "Speaker, mixer and amplifier installation for gurdwaras, schools, bars, hotels and more.",
      },
      {
        title: "Repair and Service",
        description:
          "Repair and servicing for amplifiers, mixers and speakers. Bring it in or call us for advice.",
      },
      {
        title: "Manufacturing",
        description:
          "Custom boxes, monitors, line arrays, bass cabinets and flight cases built to your specification.",
      },
      {
        title: "Rental",
        description:
          "Sound and light equipment on rent for weddings, events and functions, with setup included.",
      },
    ],
  },
  features: {
    eyebrow: "Why choose us",
    title: "Built on six decades of sound engineering expertise",
    subtitle: "Original equipment, honest pricing and a team that lives and breathes audio.",
    items: [
      {
        title: "Quality",
        description: "Best quality live sound and original equipment from major companies.",
      },
      {
        title: "Affordability",
        description: "Fair prices, available across North India with delivery across the country.",
      },
      {
        title: "Availability",
        description:
          "All kinds of live sound hardware: speakers, amplifiers, mixers, cables and more.",
      },
      {
        title: "Warranty",
        description: "Warranty on the original products of the companies we represent.",
      },
    ],
  },
  products: {
    eyebrow: "Products",
    title: "Check our products",
    subtitle: "Amplifiers, mixers and custom-manufactured cabinets, all available at our Khamanon store.",
    callForPrice: "Call for best price",
    usedAtTitle: "Used at these live shows",
    usedAtSubtitle: "Real events where this equipment did the job.",
    usedAtBadge: "Used at {count} shows",
    noProducts: "No products in this category yet.",
    filterAll: "All",
    budget: "Budget",
    budgetAll: "Any budget",
    budgetUnder: "Under 25,000",
    budgetMid: "25,000 - 75,000",
    budgetHigh: "75,000 and above",
    specifications: "Specifications",
    categories: {
      amplifier: "Amplifier",
      mixer: "Mixer",
      manufactured: "Manufactured",
    },
  },
  packages: {
    eyebrow: "Packages",
    title: "Ready-made packages",
    subtitle: "Not sure which model you need? Start with one of our popular setups.",
    includes: "What is included",
    enquire: "Enquire about this package",
  },
  artists: {
    eyebrow: "Worked with",
    title: "Artists we've worked with",
    subtitle: "Punjab's well-known singers trust our sound on stage.",
    events: "Major events",
    videos: "Videos",
    photos: "Photos from the shows",
    viewAll: "See all artists",
    viewWork: "See the work",
    back: "Back to artists",
    empty: "The artist list is coming soon.",
    ctaTitle: "Want the same sound for your event?",
    ctaText:
      "The same team and equipment that works with these artists can do your wedding, jagran or show.",
  },
  shows: {
    eyebrow: "Show archive",
    title: "Shows we have done",
    subtitle: "A record of live sound across Punjab, city by city and year by year.",
    empty: "The show archive is being built. Check back soon.",
    allCities: "All cities",
    allYears: "All years",
    venue: "Venue",
    city: "City",
    crowd: "Crowd",
    date: "Date",
    equipment: "Equipment used",
    artists: "Artists",
    viewShow: "View this show",
    back: "Back to shows",
    photos: "Photos from the show",
    videos: "Videos",
    count: "shows",
    inCity: "Shows in",
    byArtist: "Shows with",
  },
  calendar: {
    title: "Event calendar",
    subtitle: "Every documented show for this artist, month by month.",
    prev: "Previous month",
    next: "Next month",
    empty: "No shows recorded this month.",
    history: "Show history",
    tagTemplate: "Was in {place}, {year}",
  },
  calculator: {
    eyebrow: "Sound calculator",
    title: "How much sound do I need?",
    subtitle:
      "Answer a few questions and we will suggest a setup and an indicative price band.",
    eventType: "Event type",
    eventTypes: {
      wedding: "Wedding",
      jagrata: "Jagrata",
      kirtan: "Kirtan / gurdwara",
      concert: "Concert / artist night",
      corporate: "Corporate / conference",
      school: "School / college",
    },
    environment: "Where is it?",
    indoor: "Indoor",
    outdoor: "Outdoor",
    guests: "How many guests?",
    content: "What is on stage?",
    contents: {
      speech: "Speech / announcements",
      dj: "DJ",
      band: "Live band / singers",
    },
    resultTitle: "Your recommended setup",
    watts: "Recommended power",
    tops: "Top speakers",
    subs: "Subwoofers",
    package: "Suggested package",
    priceBand: "Indicative price",
    perDay: "per day",
    disclaimer:
      "This is an indicative guide from our field experience, not a fixed quote. Call us and we will confirm the right rig for your venue.",
    cta: "Send this setup on WhatsApp",
    recalc: "Recalculate",
  },
  counts: {
    eyebrow: "Our journey",
    title: "Since 1960",
    description:
      "Our goal is to make dealing with DJ and sound products simple and trustworthy for every customer.",
    items: [
      { label: "Happy Clients", note: "make us happy." },
      { label: "Live shows", note: "across all India and counting." },
      { label: "The year", note: "in which this company was founded by S. Arjan Singh Gill." },
      {
        label: "Brands",
        note: "authorised and genuine products from the leading audio companies.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "Valuable feedback from customers",
    subtitle: "Organisers, institutes and artists across Punjab trust us with their sound.",
    rating: "Google rating",
  },
  team: {
    eyebrow: "Our team",
    title: "The people who pick up the phone",
    subtitle: "A family business since 1960. You will always speak to someone who knows sound.",
    founderTitle: "Founder",
    equipmentInquiry: "Equipment Inquiry",
    liveSoundBooking: "Live Sound Booking",
    callDirect: "Call",
  },
  card: {
    eyebrow: "Digital visiting card",
    scan: "Scan with your phone camera to save this contact",
    save: "Save contact",
    saveHint: "Adds the number to your phone's contacts.",
    sectionTitle: "Save our numbers",
    sectionSubtitle: "Scan a code with your phone camera, or tap to save the contact.",
    open: "Open card",
    details: "Contact details",
  },
  youtube: {
    eyebrow: "Videos",
    title: "See us live",
    subtitle: "Watch a few of our live shows without leaving the site.",
    watch: "Watch on YouTube",
  },
  reviews: {
    eyebrow: "Reviews",
    title: "What customers say",
    google: "Google reviews",
    noRating: "Read our reviews on Google",
  },
  booking: {
    teaser: "Book early for wedding season (October to February).",
  },
  blog: {
    eyebrow: "Blog",
    title: "News and stories",
    subtitle: "Event highlights, gear guides and updates from the Arjan Gill Sounds team.",
    noPosts: "No posts published yet.",
    readMore: "Read more",
    viewAll: "View all posts",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Common questions",
    items: [
      {
        q: "Do you deliver across India?",
        a: "Yes. We deliver equipment across India. Delivery time and charges depend on your location; call us for details.",
      },
      {
        q: "Is there a warranty?",
        a: "Yes. We provide the manufacturer's warranty on original products. Ask us about the warranty period for the model you choose.",
      },
      {
        q: "Can I see the equipment in person?",
        a: "Yes. Visit our store at Arjan Gill Market, back side of Khamanon bus stand, and our team will demonstrate the equipment.",
      },
      {
        q: "Do you rent equipment?",
        a: "Yes, we rent sound and light equipment for weddings, events and functions. Call us with your date and requirements.",
      },
      {
        q: "Do you repair amplifiers and mixers?",
        a: "Yes. We repair and service amplifiers, mixers and speakers. Bring the equipment to the store or call us first.",
      },
      {
        q: "How do I pay?",
        a: "We accept UPI, cash and bank transfer. Ask us about EMI options for larger purchases.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Contact us",
    subtitle: "Visit the store, call us for equipment enquiries, or book live sound for your next event.",
    location: "Location",
    email: "Email",
    call: "Call",
    hours: "Opening hours",
    openNow: "Open now",
    closedNow: "Closed now",
    delivery: "Delivery and payment",
    deliveryText:
      "We deliver across India. Pay by UPI, cash or bank transfer. Ask us about EMI on larger purchases.",
    upi: "Scan to pay by UPI",
  },
  form: {
    title: "Order or enquiry",
    subtitle: "Just your name and phone number. We will call you back.",
    name: "Your name",
    phone: "Phone number",
    phoneHint: "10 digit number",
    need: "What do you need?",
    needOptions: [
      "Buy Equipment",
      "Book Live Sound",
      "Installation",
      "Repair",
      "Custom Build",
    ],
    extras: "Anything else? (optional)",
    eventDate: "Event date",
    location: "Village or city",
    callTime: "Best time to call",
    anyTime: "Any time",
    morning: "Morning",
    evening: "Evening",
    submit: "Call Me Back",
    sending: "Sending...",
    thanks: "Thank you! We will call you soon.",
    thanksNote: "Your request has reached us. Our team will phone you back.",
    errorRequired: "Please enter your name and phone number.",
    errorPhone: "Please enter a 10 digit mobile number.",
    errorGeneric: "Something went wrong. Please call us instead.",
    product: "Product",
    honeypot: "Leave this field empty",
    consent:
      "By submitting, you agree that we may call or message you about your enquiry.",
    privacyLink: "Privacy notice",
  },
  whatsapp: {
    equipment: "I would like more information about a product",
    booking: "I would like to book live sound for an event",
    product: "I am interested in this product",
  },
  hours: {
    label: "Opening hours",
    weekdays: "Monday to Saturday",
    sunday: "Sunday",
    morning: "9:00 am - 8:00 pm",
    sundayHours: "10:00 am - 2:00 pm",
  },
  areas: {
    eyebrow: "Areas we serve",
    title: "Sound and light near you",
    subtitle: "We supply and install sound systems across Punjab and nearby states.",
    cta: "Book sound for your event",
  },
  chooser: {
    title: "Choose your language",
    subtitle: "ਤੁਸੀਂ ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣ ਸਕਦੇ ਹੋ",
    continue: "Continue",
  },
  footer: {
    mainPage: "Main Page",
    about: "More about us",
    productsServices: "Products and Services",
    contactUs: "Contact Us",
    quickLinks: "Quick links",
    rights: "All Rights Reserved",
    designedBy: "Designed by",
  },
};

export type Dictionary = typeof en;

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly (infer U)[]
    ? readonly DeepPartial<U>[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

// Punjabi and Hindi strings are provided for the interface. A native speaker
// should review them before launch, especially event-related wording.
const pa: DeepPartial<Dictionary> = {
  nav: {
    home: "ਮੁੱਖ ਪੰਨਾ",
    products: "ਪ੍ਰੋਡਕਟ",
    bookSound: "ਸਾਊਂਡ ਬੁੱਕ ਕਰੋ",
    photos: "ਫ਼ੋਟੋ",
    contact: "ਸੰਪਰਕ",
    blog: "ਬਲੌਗ",
    artists: "ਕਲਾਕਾਰ",
    shows: "ਸ਼ੋਅ",
    services: "ਸੇਵਾਵਾਂ",
    calculator: "ਕੈਲਕੁਲੇਟਰ",
    allServices: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ",
  },
  actions: {
    call: "ਕਾਲ ਕਰੋ",
    whatsapp: "ਵਟਸਐਪ",
    directions: "ਰਾਹ ਦਿਖਾਓ",
    order: "ਆਰਡਰ",
    callBack: "ਮੈਨੂੰ ਕਾਲ ਕਰੋ",
    callNow: "ਹੁਣੇ ਕਾਲ ਕਰੋ",
    enquire: "ਪੁੱਛਗਿੱਛ",
    orderThis: "ਇਸ ਪ੍ਰੋਡਕਟ ਬਾਰੇ ਪੁੱਛੋ",
    whatsappProduct: "ਵਟਸਐਪ ਤੇ ਪੁੱਛੋ",
    getDirections: "ਰਾਹ ਦਿਖਾਓ",
    viewDetails: "ਵੇਰਵਾ ਵੇਖੋ",
    viewAll: "ਸਭ ਵੇਖੋ",
    readMore: "ਹੋਰ ਪੜ੍ਹੋ",
    saveContact: "ਸੰਪਰਕ ਸੰਭਾਲੋ",
    backToProducts: "ਪ੍ਰੋਡਕਟ ਤੇ ਵਾਪਸ",
    backToBlog: "ਬਲੌਗ ਤੇ ਵਾਪਸ",
    language: "ਭਾਸ਼ਾ",
    listen: "ਸੁਣੋ",
    seeAllReviews: "ਗੂਗਲ ਤੇ ਸਾਰੇ ਰਿਵਿਊ ਵੇਖੋ",
    bookNow: "ਬੁੱਕ ਕਰੋ",
  },
  hero: {
    badge: "1960 ਤੋਂ - ਖਮਾਣੋਂ, ਪੰਜਾਬ",
    subtitle: "ਸਾਊਂਡ ਐਂਡ ਲਾਈਟ",
    headline: "ਪੰਜਾਬ ਦਾ ਭਰੋਸੇਯੋਗ ਸਾਊਂਡ 1960 ਤੋਂ",
    description:
      "ਵਿਆਹ, ਜਾਗਰਾਤਾ, ਕੀਰਤਨ ਅਤੇ ਕੰਸਰਟ ਲਈ ਲਾਈਵ ਸਾਊਂਡ। ਅਸਲੀ ਸਾਮਾਨ, ਸਹੀ ਭਾਅ ਅਤੇ ਇੱਕ ਟੀਮ ਜੋ ਫ਼ੋਨ ਚੁੱਕਦੀ ਹੈ।",
  },
  stats: {
    years: "ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ",
    shows: "ਲਾਈਵ ਸ਼ੋਅ",
    clients: "ਖੁਸ਼ ਗਾਹਕ",
  },
  about: {
    eyebrow: "ਸਾਡੇ ਬਾਰੇ",
    title: "ਪੰਜਾਬ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਸਾਊਂਡ ਅਤੇ ਡੀਜੇ ਸਟੋਰ",
    lead: "ਸਾਡੀ ਦੁਨੀਆ ਵਿੱਚ ਆਓ, ਜਿੱਥੇ ਨਵੀਂ ਤਕਨੀਕ, ਵਧੀਆ ਸਾਮਾਨ ਅਤੇ ਮਾਹਿਰ ਸਲਾਹ ਮਿਲਦੀ ਹੈ।",
    points: [
      "ਵਿਆਹ, ਜਾਗਰਾਤਾ, ਕੀਰਤਨ ਅਤੇ ਕੰਸਰਟ ਲਈ ਵਧੀਆ ਲਾਈਵ ਸਾਊਂਡ। ਅਸੀਂ ਹਰ ਸਮਾਗਮ ਵਿੱਚ ਸਾਫ਼ ਅਤੇ ਦਮਦਾਰ ਆਵਾਜ਼ ਪਹੁੰਚਾਉਂਦੇ ਹਾਂ।",
      "ਸਪੀਕਰ ਤੋਂ ਲੈ ਕੇ ਐਂਪਲੀਫਾਇਰ, ਸਬਵੂਫਰ ਅਤੇ ਹੈੱਡਫੋਨ ਤੱਕ, ਅਸੀਂ ਹਰ ਗਾਹਕ ਲਈ ਸਹੀ ਸਾਮਾਨ ਲੱਭਣ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਾਂ।",
      "ਸਾਡੇ ਤਜਰਬੇਕਾਰ ਸਾਊਂਡ ਮਾਹਿਰ ਤੁਹਾਡੀ ਸੇਵਾ ਵਿੱਚ ਹਨ, ਜੋ ਤਕਨੀਕ ਦੀ ਪੂਰੀ ਸਮਝ ਦੇਣਗੇ।",
    ],
    outro:
      "ਸਾਡੇ ਸਾਊਂਡ ਸਿਸਟਮ ਸਟੋਰ ਵਿੱਚ ਅਸੀਂ ਆਵਾਜ਼ ਦੀ ਸਫ਼ਾਈ ਲਈ ਪੂਰੀ ਕੋਸ਼ਿਸ਼ ਕਰਦੇ ਹਾਂ। ਸਟੋਰ ਤੇ ਆਓ ਅਤੇ ਆਪਣੇ ਸੰਗੀਤ ਦੀ ਅਸਲੀ ਗੁਣਵੱਤਾ ਮਹਿਸੂਸ ਕਰੋ।",
    cta: "ਸਾਡਾ ਕੰਮ ਵੇਖੋ",
  },
  clients: {
    label: "ਅਸਲੀ ਅਤੇ ਭਰੋਸੇਯੋਗ ਸਾਮਾਨ",
  },
  photos: {
    title: "ਸਟੇਜ ਦੇ ਪਲ",
    subtitle: "ਲਾਈਵ ਸ਼ੋਅ, ਸਾਡਾ ਸਟੋਰ ਅਤੇ ਸਾਊਂਡ ਦੀ ਟੀਮ।",
    categories: { show: "ਸ਼ੋਅ", shop: "ਸਟੋਰ", us: "ਅਸੀਂ" },
  },
  serviceDetail: {
    idealFor: "ਇਹ ਕਿਸ ਲਈ ਹੈ",
    process: "ਕੰਮ ਕਿਵੇਂ ਹੁੰਦਾ ਹੈ",
    recent: "ਹਾਲ ਹੀ ਵਿੱਚ ਕੀਤੇ ਕੰਮ",
    recentSubtitle: "ਇਸ ਸੇਵਾ ਦੇ ਸਾਡੇ ਕੁਝ ਤਾਜ਼ਾ ਕੰਮ।",
    allShows: "ਸਾਰੇ ਸ਼ੋਅ ਅਤੇ ਕੰਮ ਦੇਖੋ",
    others: "ਹੋਰ ਸੇਵਾਵਾਂ",
    ask: "ਇਸ ਸੇਵਾ ਬਾਰੇ ਪੁੱਛੋ",
  },
  instagram: {
    eyebrow: "ਇੰਸਟਾਗ੍ਰਾਮ",
    title: "ਤਾਜ਼ਾ ਰੀਲਾਂ ਅਤੇ ਸ਼ੋਅ",
    subtitle: "ਸਿੱਧਾ ਸਾਡੇ ਇੰਸਟਾਗ੍ਰਾਮ ਤੋਂ: ਤਾਜ਼ਾ ਸ਼ੋਅ, ਸੈੱਟਅੱਪ ਅਤੇ ਪਿੱਛੇ ਦੀਆਂ ਝਲਕਾਂ।",
    follow: "ਇੰਸਟਾਗ੍ਰਾਮ ਤੇ ਫਾਲੋ ਕਰੋ",
    watch: "ਇੰਸਟਾਗ੍ਰਾਮ ਤੇ ਦੇਖੋ",
  },
  services: {
    eyebrow: "ਸੇਵਾਵਾਂ",
    title: "ਅਸੀਂ ਕੀ ਕਰਦੇ ਹਾਂ",
    subtitle: "ਇੱਕ ਸ਼ੋਅ ਤੋਂ ਲੈ ਕੇ ਪੂਰੀ ਇੰਸਟਾਲੇਸ਼ਨ ਅਤੇ ਕਸਟਮ ਕੈਬਿਨੇਟ ਤੱਕ, ਸਾਰਾ ਸਾਊਂਡ ਕੰਮ।",
    items: [
      {
        title: "ਲਾਈਵ ਸਾਊਂਡ",
        description:
          "ਵਿਆਹ, ਕੰਸਰਟ, ਜਾਗਰਾਤਾ, ਕੀਰਤਨ ਅਤੇ ਹਰ ਤਰ੍ਹਾਂ ਦੇ ਸਮਾਗਮ ਲਈ ਲਾਈਵ ਸਾਊਂਡ।",
      },
      {
        title: "ਰਿਟੇਲ",
        description: "ਪ੍ਰਮੁੱਖ ਕੰਪਨੀਆਂ ਤੋਂ ਅਸਲੀ ਸਾਊਂਡ ਅਤੇ ਲਾਈਟ ਪ੍ਰੋਡਕਟ।",
      },
      {
        title: "ਇੰਸਟਾਲੇਸ਼ਨ",
        description:
          "ਗੁਰਦੁਆਰਿਆਂ, ਸਕੂਲਾਂ, ਬਾਰਾਂ ਅਤੇ ਹੋਟਲਾਂ ਵਿੱਚ ਸਪੀਕਰ, ਮਿਕਸਰ ਅਤੇ ਐਂਪਲੀਫਾਇਰ ਦੀ ਇੰਸਟਾਲੇਸ਼ਨ।",
      },
      {
        title: "ਰਿਪੇਅਰ ਅਤੇ ਸੇਵਾ",
        description:
          "ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ ਅਤੇ ਸਪੀਕਰ ਦੀ ਰਿਪੇਅਰ ਅਤੇ ਸੇਵਾ। ਸਟੋਰ ਤੇ ਲਿਆਓ ਜਾਂ ਸਲਾਹ ਲਈ ਕਾਲ ਕਰੋ।",
      },
      {
        title: "ਨਿਰਮਾਣ",
        description:
          "ਤੁਹਾਡੀ ਲੋੜ ਅਨੁਸਾਰ ਕਸਟਮ ਬਾਕਸ, ਮਾਨੀਟਰ, ਲਾਈਨ ਐਰੇ, ਬੇਸ ਕੈਬਿਨੇਟ ਅਤੇ ਫਲਾਈਟ ਕੇਸ।",
      },
      {
        title: "ਕਿਰਾਏ ਤੇ",
        description:
          "ਵਿਆਹ ਅਤੇ ਸਮਾਗਮਾਂ ਲਈ ਸਾਊਂਡ ਅਤੇ ਲਾਈਟ ਸਾਮਾਨ ਕਿਰਾਏ ਤੇ, ਸੈੱਟਅੱਪ ਸਮੇਤ।",
      },
    ],
  },
  features: {
    eyebrow: "ਸਾਨੂੰ ਕਿਉਂ ਚੁਣੋ",
    title: "ਛੇ ਦਹਾਕਿਆਂ ਦਾ ਸਾਊਂਡ ਤਜਰਬਾ",
    subtitle: "ਅਸਲੀ ਸਾਮਾਨ, ਸਹੀ ਭਾਅ ਅਤੇ ਇੱਕ ਟੀਮ ਜੋ ਸਾਊਂਡ ਦੀ ਜਾਣਕਾਰ ਹੈ।",
    items: [
      {
        title: "ਗੁਣਵੱਤਾ",
        description: "ਪ੍ਰਮੁੱਖ ਕੰਪਨੀਆਂ ਤੋਂ ਵਧੀਆ ਗੁਣਵੱਤਾ ਦਾ ਲਾਈਵ ਸਾਊਂਡ ਅਤੇ ਅਸਲੀ ਸਾਮਾਨ।",
      },
      {
        title: "ਕਿਫ਼ਾਇਤੀ",
        description: "ਸਹੀ ਭਾਅ, ਪੂਰੇ ਉੱਤਰ ਭਾਰਤ ਵਿੱਚ ਸੇਵਾ ਅਤੇ ਦੇਸ਼ ਭਰ ਵਿੱਚ ਡਿਲੀਵਰੀ।",
      },
      {
        title: "ਉਪਲਬਧਤਾ",
        description:
          "ਹਰ ਤਰ੍ਹਾਂ ਦਾ ਲਾਈਵ ਸਾਊਂਡ ਸਾਮਾਨ: ਸਪੀਕਰ, ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ, ਕੇਬਲ ਅਤੇ ਹੋਰ।",
      },
      {
        title: "ਵਾਰੰਟੀ",
        description: "ਸਾਡੀਆਂ ਕੰਪਨੀਆਂ ਦੇ ਅਸਲੀ ਪ੍ਰੋਡਕਟ ਤੇ ਵਾਰੰਟੀ।",
      },
    ],
  },
  products: {
    eyebrow: "ਪ੍ਰੋਡਕਟ",
    title: "ਸਾਡੇ ਪ੍ਰੋਡਕਟ ਵੇਖੋ",
    subtitle: "ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ ਅਤੇ ਕਸਟਮ ਕੈਬਿਨੇਟ, ਸਾਰੇ ਖਮਾਣੋਂ ਸਟੋਰ ਤੇ ਉਪਲਬਧ।",
    callForPrice: "ਭਾਅ ਲਈ ਕਾਲ ਕਰੋ",
    usedAtTitle: "ਇਹਨਾਂ ਲਾਈਵ ਸ਼ੋਆਂ ਵਿੱਚ ਵਰਤਿਆ ਗਿਆ",
    usedAtSubtitle: "ਅਸਲ ਸਮਾਗਮ ਜਿੱਥੇ ਇਸ ਸਾਮਾਨ ਨੇ ਕੰਮ ਕੀਤਾ।",
    usedAtBadge: "{count} ਸ਼ੋਆਂ ਵਿੱਚ ਵਰਤਿਆ",
    filterAll: "ਸਾਰੇ",
    budget: "ਬਜਟ",
    budgetAll: "ਕੋਈ ਵੀ ਬਜਟ",
    budgetUnder: "25,000 ਤੋਂ ਘੱਟ",
    budgetMid: "25,000 - 75,000",
    budgetHigh: "75,000 ਅਤੇ ਵੱਧ",
    specifications: "ਖਾਸੀਅਤਾਂ",
    categories: {
      amplifier: "ਐਂਪਲੀਫਾਇਰ",
      mixer: "ਮਿਕਸਰ",
      manufactured: "ਸਾਡਾ ਬਣਾਇਆ",
    },
  },
  packages: {
    eyebrow: "ਪੈਕੇਜ",
    title: "ਤਿਆਰ ਪੈਕੇਜ",
    subtitle: "ਪਤਾ ਨਹੀਂ ਕਿਹੜਾ ਮਾਡਲ ਚਾਹੀਦਾ? ਸਾਡੇ ਪ੍ਰਸਿੱਧ ਸੈੱਟਅੱਪ ਵਿੱਚੋਂ ਸ਼ੁਰੂ ਕਰੋ।",
    includes: "ਕੀ ਕੀ ਸ਼ਾਮਲ ਹੈ",
    enquire: "ਇਸ ਪੈਕੇਜ ਬਾਰੇ ਪੁੱਛੋ",
  },
  artists: {
    eyebrow: "ਜਿਨ੍ਹਾਂ ਨਾਲ ਕੰਮ ਕੀਤਾ",
    title: "ਕਲਾਕਾਰ ਜਿਨ੍ਹਾਂ ਨਾਲ ਅਸੀਂ ਕੰਮ ਕੀਤਾ",
    subtitle: "ਪੰਜਾਬ ਦੇ ਮਸ਼ਹੂਰ ਗਾਇਕ ਸਟੇਜ ਤੇ ਸਾਡੇ ਸਾਊਂਡ ਤੇ ਭਰੋਸਾ ਕਰਦੇ ਹਨ।",
    events: "ਵੱਡੇ ਸਮਾਗਮ",
    videos: "ਵੀਡੀਓ",
    photos: "ਸ਼ੋਅ ਦੀਆਂ ਫ਼ੋਟੋਆਂ",
    viewAll: "ਸਾਰੇ ਕਲਾਕਾਰ ਵੇਖੋ",
    viewWork: "ਕੰਮ ਵੇਖੋ",
    back: "ਕਲਾਕਾਰਾਂ ਤੇ ਵਾਪਸ",
    empty: "ਕਲਾਕਾਰਾਂ ਦੀ ਸੂਚੀ ਜਲਦੀ ਆ ਰਹੀ ਹੈ।",
    ctaTitle: "ਆਪਣੇ ਸਮਾਗਮ ਲਈ ਇਹੀ ਸਾਊਂਡ ਚਾਹੀਦਾ ਹੈ?",
    ctaText:
      "ਜੋ ਟੀਮ ਅਤੇ ਸਾਮਾਨ ਇਹਨਾਂ ਕਲਾਕਾਰਾਂ ਨਾਲ ਕੰਮ ਕਰਦਾ ਹੈ, ਉਹੀ ਤੁਹਾਡੇ ਵਿਆਹ, ਜਾਗਰਣ ਜਾਂ ਸ਼ੋਅ ਤੇ ਆਵੇਗਾ।",
  },
  shows: {
    eyebrow: "ਸ਼ੋਅ ਆਰਕਾਈਵ",
    title: "ਸਾਡੇ ਕੀਤੇ ਸ਼ੋਅ",
    subtitle: "ਪੰਜਾਬ ਭਰ ਵਿੱਚ ਲਾਈਵ ਸਾਊਂਡ ਦਾ ਰਿਕਾਰਡ, ਸ਼ਹਿਰ ਅਤੇ ਸਾਲ ਅਨੁਸਾਰ।",
    empty: "ਸ਼ੋਅ ਆਰਕਾਈਵ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ। ਜਲਦੀ ਦੁਬਾਰਾ ਵੇਖੋ।",
    allCities: "ਸਾਰੇ ਸ਼ਹਿਰ",
    allYears: "ਸਾਰੇ ਸਾਲ",
    venue: "ਸਥਾਨ",
    city: "ਸ਼ਹਿਰ",
    crowd: "ਭੀੜ",
    date: "ਤਾਰੀਖ",
    equipment: "ਵਰਤਿਆ ਸਾਮਾਨ",
    artists: "ਕਲਾਕਾਰ",
    viewShow: "ਇਹ ਸ਼ੋਅ ਵੇਖੋ",
    back: "ਸ਼ੋਅ ਤੇ ਵਾਪਸ",
    photos: "ਸ਼ੋਅ ਦੀਆਂ ਫ਼ੋਟੋਆਂ",
    videos: "ਵੀਡੀਓ",
    count: "ਸ਼ੋਅ",
    inCity: "ਸ਼ੋਅ -",
    byArtist: "ਸ਼ੋਅ -",
  },
  calendar: {
    title: "ਸਮਾਗਮ ਕੈਲੰਡਰ",
    subtitle: "ਇਸ ਕਲਾਕਾਰ ਦੇ ਸਾਰੇ ਦਰਜ ਸ਼ੋਅ, ਮਹੀਨੇ ਅਨੁਸਾਰ।",
    prev: "ਪਿਛਲਾ ਮਹੀਨਾ",
    next: "ਅਗਲਾ ਮਹੀਨਾ",
    empty: "ਇਸ ਮਹੀਨੇ ਕੋਈ ਸ਼ੋਅ ਦਰਜ ਨਹੀਂ।",
    history: "ਸ਼ੋਅ ਇਤਿਹਾਸ",
    tagTemplate: "{place} ਵਿੱਚ {year}",
  },
  calculator: {
    eyebrow: "ਸਾਊਂਡ ਕੈਲਕੁਲੇਟਰ",
    title: "ਮੈਨੂੰ ਕਿੰਨਾ ਸਾਊਂਡ ਚਾਹੀਦਾ ਹੈ?",
    subtitle: "ਕੁਝ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦਿਓ, ਅਸੀਂ ਸੈੱਟਅੱਪ ਅਤੇ ਭਾਅ ਦਾ ਅੰਦਾਜ਼ਾ ਦੱਸਾਂਗੇ।",
    eventType: "ਸਮਾਗਮ ਦੀ ਕਿਸਮ",
    eventTypes: {
      wedding: "ਵਿਆਹ",
      jagrata: "ਜਾਗਰਾਤਾ",
      kirtan: "ਕੀਰਤਨ / ਗੁਰਦੁਆਰਾ",
      concert: "ਕੰਸਰਟ / ਕਲਾਕਾਰ ਨਾਈਟ",
      corporate: "ਕਾਰਪੋਰੇਟ / ਕਾਨਫਰੰਸ",
      school: "ਸਕੂਲ / ਕਾਲਜ",
    },
    environment: "ਕਿੱਥੇ ਹੈ?",
    indoor: "ਬੰਦ ਜਗ੍ਹਾ",
    outdoor: "ਖੁੱਲ੍ਹੀ ਜਗ੍ਹਾ",
    guests: "ਕਿੰਨੇ ਮਹਿਮਾਨ?",
    content: "ਸਟੇਜ ਤੇ ਕੀ ਹੈ?",
    contents: {
      speech: "ਭਾਸ਼ਣ / ਐਲਾਨ",
      dj: "ਡੀਜੇ",
      band: "ਲਾਈਵ ਬੈਂਡ / ਗਾਇਕ",
    },
    resultTitle: "ਤੁਹਾਡਾ ਸੁਝਾਇਆ ਸੈੱਟਅੱਪ",
    watts: "ਸੁਝਾਈ ਪਾਵਰ",
    tops: "ਟਾਪ ਸਪੀਕਰ",
    subs: "ਸਬਵੂਫਰ",
    package: "ਸੁਝਾਇਆ ਪੈਕੇਜ",
    priceBand: "ਅੰਦਾਜ਼ਨ ਭਾਅ",
    perDay: "ਪ੍ਰਤੀ ਦਿਨ",
    disclaimer:
      "ਇਹ ਸਾਡੇ ਤਜਰਬੇ ਤੋਂ ਇੱਕ ਅੰਦਾਜ਼ਾ ਹੈ, ਪੱਕਾ ਭਾਅ ਨਹੀਂ। ਕਾਲ ਕਰੋ, ਅਸੀਂ ਤੁਹਾਡੇ ਸਥਾਨ ਲਈ ਸਹੀ ਸੈੱਟਅੱਪ ਦੱਸਾਂਗੇ।",
    cta: "ਇਹ ਸੈੱਟਅੱਪ ਵਟਸਐਪ ਤੇ ਭੇਜੋ",
    recalc: "ਦੁਬਾਰਾ ਗਿਣੋ",
  },
  counts: {
    eyebrow: "ਸਾਡਾ ਸਫ਼ਰ",
    description:
      "ਸਾਡਾ ਮਕਸਦ ਹੈ ਕਿ ਹਰ ਗਾਹਕ ਲਈ ਡੀਜੇ ਅਤੇ ਸਾਊਂਡ ਸਾਮਾਨ ਖਰੀਦਣਾ ਸੌਖਾ ਅਤੇ ਭਰੋਸੇਯੋਗ ਹੋਵੇ।",
    items: [
      { label: "ਖੁਸ਼ ਗਾਹਕ", note: "ਸਾਨੂੰ ਖੁਸ਼ ਕਰਦੇ ਹਨ।" },
      { label: "ਲਾਈਵ ਸ਼ੋਅ", note: "ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਅਤੇ ਗਿਣਤੀ ਜਾਰੀ ਹੈ।" },
      { label: "ਸਾਲ", note: "ਜਿਸ ਵਿੱਚ ਇਹ ਕੰਪਨੀ ਸ. ਅਰਜਨ ਸਿੰਘ ਗਿੱਲ ਨੇ ਸ਼ੁਰੂ ਕੀਤੀ।" },
      { label: "ਬ੍ਰਾਂਡ", note: "ਅਸਲੀ ਅਤੇ ਭਰੋਸੇਯੋਗ ਸਾਮਾਨ ਪ੍ਰਮੁੱਖ ਕੰਪਨੀਆਂ ਤੋਂ।" },
    ],
  },
  testimonials: {
    eyebrow: "ਗਾਹਕਾਂ ਦੀ ਰਾਏ",
    title: "ਸਾਡੇ ਗਾਹਕਾਂ ਦੀ ਰਾਏ",
    subtitle: "ਪੰਜਾਬ ਦੇ ਆਯੋਜਕ, ਸੰਸਥਾਵਾਂ ਅਤੇ ਕਲਾਕਾਰ ਸਾਡੇ ਤੇ ਭਰੋਸਾ ਕਰਦੇ ਹਨ।",
    rating: "ਗੂਗਲ ਰੇਟਿੰਗ",
  },
  team: {
    eyebrow: "ਸਾਡੀ ਟੀਮ",
    title: "ਜੋ ਫ਼ੋਨ ਚੁੱਕਦੇ ਹਨ",
    subtitle: "1960 ਤੋਂ ਪਰਿਵਾਰਕ ਕਾਰੋਬਾਰ। ਤੁਸੀਂ ਹਮੇਸ਼ਾ ਸਾਊਂਡ ਦੇ ਜਾਣਕਾਰ ਨਾਲ ਗੱਲ ਕਰੋਗੇ।",
    founderTitle: "ਸੰਸਥਾਪਕ",
    equipmentInquiry: "ਸਾਮਾਨ ਦੀ ਪੁੱਛਗਿੱਛ",
    liveSoundBooking: "ਲਾਈਵ ਸਾਊਂਡ ਬੁਕਿੰਗ",
    callDirect: "ਕਾਲ",
  },
  card: {
    eyebrow: "ਡਿਜੀਟਲ ਵਿਜ਼ਿਟਿੰਗ ਕਾਰਡ",
    scan: "ਇਹ ਨੰਬਰ ਸੇਵ ਕਰਨ ਲਈ ਫ਼ੋਨ ਦੇ ਕੈਮਰੇ ਨਾਲ ਸਕੈਨ ਕਰੋ",
    save: "ਨੰਬਰ ਸੇਵ ਕਰੋ",
    saveHint: "ਨੰਬਰ ਤੁਹਾਡੇ ਫ਼ੋਨ ਦੇ ਸੰਪਰਕਾਂ ਵਿੱਚ ਜੁੜ ਜਾਵੇਗਾ।",
    sectionTitle: "ਸਾਡੇ ਨੰਬਰ ਸੇਵ ਕਰੋ",
    sectionSubtitle: "ਫ਼ੋਨ ਦੇ ਕੈਮਰੇ ਨਾਲ ਕੋਡ ਸਕੈਨ ਕਰੋ, ਜਾਂ ਨੰਬਰ ਸੇਵ ਕਰਨ ਲਈ ਦਬਾਓ।",
    open: "ਕਾਰਡ ਖੋਲ੍ਹੋ",
    details: "ਸੰਪਰਕ ਵੇਰਵੇ",
  },
  youtube: {
    eyebrow: "ਵੀਡੀਓ",
    title: "ਸਾਨੂੰ ਲਾਈਵ ਵੇਖੋ",
    subtitle: "ਕੁਝ ਲਾਈਵ ਸ਼ੋਅ ਸਾਈਟ ਤੇ ਹੀ ਵੇਖੋ।",
    watch: "ਯੂਟਿਊਬ ਤੇ ਵੇਖੋ",
  },
  reviews: {
    eyebrow: "ਰਿਵਿਊ",
    title: "ਗਾਹਕ ਕੀ ਕਹਿੰਦੇ ਹਨ",
    google: "ਗੂਗਲ ਰਿਵਿਊ",
    noRating: "ਗੂਗਲ ਤੇ ਸਾਡੇ ਰਿਵਿਊ ਪੜ੍ਹੋ",
  },
  booking: {
    teaser: "ਵਿਆਹ ਦੇ ਸੀਜ਼ਨ (ਅਕਤੂਬਰ ਤੋਂ ਫਰਵਰੀ) ਲਈ ਪਹਿਲਾਂ ਬੁੱਕ ਕਰੋ।",
  },
  faq: {
    eyebrow: "ਸਵਾਲ ਜਵਾਬ",
    title: "ਆਮ ਸਵਾਲ",
    items: [
      {
        q: "ਕੀ ਤੁਸੀਂ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਡਿਲੀਵਰੀ ਕਰਦੇ ਹੋ?",
        a: "ਹਾਂ। ਅਸੀਂ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਸਾਮਾਨ ਭੇਜਦੇ ਹਾਂ। ਸਮਾਂ ਅਤੇ ਖ਼ਰਚਾ ਤੁਹਾਡੇ ਪਤੇ ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ; ਵੇਰਵੇ ਲਈ ਕਾਲ ਕਰੋ।",
      },
      {
        q: "ਕੀ ਵਾਰੰਟੀ ਮਿਲਦੀ ਹੈ?",
        a: "ਹਾਂ। ਅਸਲੀ ਪ੍ਰੋਡਕਟ ਤੇ ਕੰਪਨੀ ਦੀ ਵਾਰੰਟੀ ਮਿਲਦੀ ਹੈ। ਜਿਸ ਮਾਡਲ ਦੀ ਤੁਸੀਂ ਚੋਣ ਕਰੋ, ਉਸ ਦੀ ਵਾਰੰਟੀ ਬਾਰੇ ਪੁੱਛੋ।",
      },
      {
        q: "ਕੀ ਮੈਂ ਸਾਮਾਨ ਖੁਦ ਵੇਖ ਸਕਦਾ ਹਾਂ?",
        a: "ਹਾਂ। ਖਮਾਣੋਂ ਬੱਸ ਸਟੈਂਡ ਦੇ ਪਿੱਛੇ, ਅਰਜਨ ਗਿੱਲ ਮਾਰਕਿਟ ਵਿਖੇ ਸਾਡੇ ਸਟੋਰ ਤੇ ਆਓ, ਸਾਡੀ ਟੀਮ ਸਾਮਾਨ ਦਿਖਾਏਗੀ।",
      },
      {
        q: "ਕੀ ਤੁਸੀਂ ਸਾਮਾਨ ਕਿਰਾਏ ਤੇ ਦਿੰਦੇ ਹੋ?",
        a: "ਹਾਂ, ਵਿਆਹ ਅਤੇ ਸਮਾਗਮਾਂ ਲਈ ਸਾਊਂਡ ਅਤੇ ਲਾਈਟ ਸਾਮਾਨ ਕਿਰਾਏ ਤੇ ਮਿਲਦਾ ਹੈ। ਆਪਣੀ ਤਾਰੀਖ ਅਤੇ ਲੋੜ ਦੱਸ ਕੇ ਕਾਲ ਕਰੋ।",
      },
      {
        q: "ਕੀ ਤੁਸੀਂ ਐਂਪਲੀਫਾਇਰ ਅਤੇ ਮਿਕਸਰ ਦੀ ਰਿਪੇਅਰ ਕਰਦੇ ਹੋ?",
        a: "ਹਾਂ। ਅਸੀਂ ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ ਅਤੇ ਸਪੀਕਰ ਦੀ ਰਿਪੇਅਰ ਅਤੇ ਸੇਵਾ ਕਰਦੇ ਹਾਂ। ਸਾਮਾਨ ਸਟੋਰ ਤੇ ਲਿਆਓ ਜਾਂ ਪਹਿਲਾਂ ਕਾਲ ਕਰੋ।",
      },
      {
        q: "ਭੁਗਤਾਨ ਕਿਵੇਂ ਕਰਾਂ?",
        a: "ਅਸੀਂ UPI, ਨਕਦ ਅਤੇ ਬੈਂਕ ਟ੍ਰਾਂਸਫਰ ਲੈਂਦੇ ਹਾਂ। ਵੱਡੀ ਖਰੀਦ ਲਈ EMI ਬਾਰੇ ਵੀ ਪੁੱਛੋ।",
      },
    ],
  },
  whatsapp: {
    equipment: "ਮੈਨੂੰ ਪ੍ਰੋਡਕਟ ਬਾਰੇ ਹੋਰ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ",
    booking: "ਮੈਂ ਸਮਾਗਮ ਲਈ ਲਾਈਵ ਸਾਊਂਡ ਬੁੱਕ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹਾਂ",
    product: "ਮੈਨੂੰ ਇਹ ਪ੍ਰੋਡਕਟ ਚਾਹੀਦਾ ਹੈ",
  },
  contact: {
    eyebrow: "ਸੰਪਰਕ",
    title: "ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
    subtitle: "ਸਟੋਰ ਤੇ ਆਓ, ਸਾਮਾਨ ਲਈ ਕਾਲ ਕਰੋ, ਜਾਂ ਆਪਣੇ ਸਮਾਗਮ ਲਈ ਸਾਊਂਡ ਬੁੱਕ ਕਰੋ।",
    location: "ਪਤਾ",
    email: "ਈਮੇਲ",
    call: "ਕਾਲ",
    hours: "ਖੁੱਲ੍ਹਣ ਦਾ ਸਮਾਂ",
    openNow: "ਹੁਣ ਖੁੱਲ੍ਹਾ ਹੈ",
    closedNow: "ਹੁਣ ਬੰਦ ਹੈ",
    delivery: "ਡਿਲੀਵਰੀ ਅਤੇ ਭੁਗਤਾਨ",
    deliveryText:
      "ਅਸੀਂ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਡਿਲੀਵਰੀ ਕਰਦੇ ਹਾਂ। UPI, ਨਕਦ ਜਾਂ ਬੈਂਕ ਟ੍ਰਾਂਸਫਰ ਨਾਲ ਭੁਗਤਾਨ ਕਰੋ।",
    upi: "UPI ਨਾਲ ਭੁਗਤਾਨ ਲਈ ਸਕੈਨ ਕਰੋ",
  },
  form: {
    title: "ਆਰਡਰ ਜਾਂ ਪੁੱਛਗਿੱਛ",
    subtitle: "ਸਿਰਫ਼ ਤੁਹਾਡਾ ਨਾਮ ਅਤੇ ਫ਼ੋਨ ਨੰਬਰ। ਅਸੀਂ ਤੁਹਾਨੂੰ ਕਾਲ ਕਰਾਂਗੇ।",
    name: "ਤੁਹਾਡਾ ਨਾਮ",
    phone: "ਫ਼ੋਨ ਨੰਬਰ",
    phoneHint: "10 ਅੰਕਾਂ ਦਾ ਨੰਬਰ",
    need: "ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ?",
    needOptions: ["ਸਾਮਾਨ ਖਰੀਦੋ", "ਲਾਈਵ ਸਾਊਂਡ ਬੁੱਕ ਕਰੋ", "ਇੰਸਟਾਲੇਸ਼ਨ", "ਰਿਪੇਅਰ", "ਕਸਟਮ ਬਿਲਡ"],
    extras: "ਕੁਝ ਹੋਰ? (ਚੋਣਵਾਂ)",
    eventDate: "ਸਮਾਗਮ ਦੀ ਤਾਰੀਖ",
    location: "ਪਿੰਡ ਜਾਂ ਸ਼ਹਿਰ",
    callTime: "ਕਾਲ ਲਈ ਵਧੀਆ ਸਮਾਂ",
    anyTime: "ਕਦੇ ਵੀ",
    morning: "ਸਵੇਰ",
    evening: "ਸ਼ਾਮ",
    submit: "ਮੈਨੂੰ ਕਾਲ ਕਰੋ",
    sending: "ਭੇਜ ਰਹੇ ਹਾਂ...",
    thanks: "ਧੰਨਵਾਦ! ਅਸੀਂ ਜਲਦੀ ਫ਼ੋਨ ਕਰਾਂਗੇ",
    thanksNote: "ਤੁਹਾਡੀ ਬੇਨਤੀ ਸਾਨੂੰ ਮਿਲ ਗਈ ਹੈ। ਸਾਡੀ ਟੀਮ ਤੁਹਾਨੂੰ ਕਾਲ ਕਰੇਗੀ।",
    errorRequired: "ਕਿਰਪਾ ਕਰਕੇ ਨਾਮ ਅਤੇ ਫ਼ੋਨ ਨੰਬਰ ਭਰੋ।",
    errorPhone: "ਕਿਰਪਾ ਕਰਕੇ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਭਰੋ।",
    errorGeneric: "ਕੁਝ ਗੜਬੜ ਹੋ ਗਈ। ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਕਾਲ ਕਰੋ।",
    product: "ਪ੍ਰੋਡਕਟ",
    consent: "ਭੇਜਣ ਨਾਲ ਤੁਸੀਂ ਸਹਿਮਤ ਹੁੰਦੇ ਹੋ ਕਿ ਅਸੀਂ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਬਾਰੇ ਕਾਲ ਜਾਂ ਸੁਨੇਹਾ ਭੇਜ ਸਕਦੇ ਹਾਂ।",
    privacyLink: "ਪਰਾਈਵੇਸੀ ਨੋਟਿਸ",
  },
  hours: {
    label: "ਖੁੱਲ੍ਹਣ ਦਾ ਸਮਾਂ",
    weekdays: "ਸੋਮਵਾਰ ਤੋਂ ਸ਼ਨੀਵਾਰ",
    sunday: "ਐਤਵਾਰ",
    morning: "9:00 ਸਵੇਰ - 8:00 ਸ਼ਾਮ",
    sundayHours: "10:00 ਸਵੇਰ - 2:00 ਦੁਪਹਿਰ",
  },
  areas: {
    eyebrow: "ਸਾਡੇ ਇਲਾਕੇ",
    title: "ਤੁਹਾਡੇ ਨੇੜੇ ਸਾਊਂਡ ਅਤੇ ਲਾਈਟ",
    subtitle: "ਅਸੀਂ ਪੂਰੇ ਪੰਜਾਬ ਅਤੇ ਨੇੜਲੇ ਰਾਜਾਂ ਵਿੱਚ ਸਾਊਂਡ ਸਿਸਟਮ ਦਿੰਦੇ ਅਤੇ ਲਾਉਂਦੇ ਹਾਂ।",
    cta: "ਆਪਣੇ ਸਮਾਗਮ ਲਈ ਸਾਊਂਡ ਬੁੱਕ ਕਰੋ",
  },
  chooser: {
    title: "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    subtitle: "Choose your language / अपनी भाषा चुनें",
    continue: "ਅੱਗੇ ਵਧੋ",
  },
  footer: {
    mainPage: "ਮੁੱਖ ਪੰਨਾ",
    about: "ਸਾਡੇ ਬਾਰੇ",
    productsServices: "ਪ੍ਰੋਡਕਟ ਅਤੇ ਸੇਵਾਵਾਂ",
    contactUs: "ਸੰਪਰਕ ਕਰੋ",
  },
};

const hi: DeepPartial<Dictionary> = {
  nav: {
    home: "मुख्य पृष्ठ",
    products: "उत्पाद",
    bookSound: "साउंड बुक करें",
    photos: "फोटो",
    contact: "संपर्क",
    blog: "ब्लॉग",
    artists: "कलाकार",
    shows: "शो",
    services: "सेवाएं",
    calculator: "कैलकुलेटर",
    allServices: "सभी सेवाएं",
  },
  actions: {
    call: "कॉल करें",
    whatsapp: "व्हाट्सएप",
    directions: "रास्ता",
    order: "ऑर्डर",
    callBack: "मुझे कॉल करें",
    callNow: "अभी कॉल करें",
    enquire: "पूछताछ",
    orderThis: "इस उत्पाद के बारे में पूछें",
    whatsappProduct: "व्हाट्सएप पर पूछें",
    getDirections: "रास्ता देखें",
    viewDetails: "विवरण देखें",
    viewAll: "सभी देखें",
    readMore: "और पढ़ें",
    saveContact: "संपर्क सहेजें",
    backToProducts: "उत्पादों पर वापस",
    backToBlog: "ब्लॉग पर वापस",
    language: "भाषा",
    listen: "सुनें",
    seeAllReviews: "गूगल पर सभी समीक्षाएं देखें",
    bookNow: "बुक करें",
  },
  hero: {
    badge: "1960 से - खमानों, पंजाब",
    subtitle: "साउंड एंड लाइट",
    headline: "पंजाब का भरोसेमंद साउंड 1960 से",
    description:
      "शादी, जागरण, कीर्तन और कॉन्सर्ट के लिए लाइव साउंड। असली सामान, सही दाम और एक टीम जो फोन उठाती है।",
  },
  stats: {
    years: "सालों का अनुभव",
    shows: "लाइव शो",
    clients: "खुश ग्राहक",
  },
  about: {
    eyebrow: "हमारे बारे में",
    title: "पंजाब का सबसे अच्छा साउंड और डीजे स्टोर",
    lead: "हमारी दुनिया में आएं, जहां नई तकनीक, बेहतरीन सामान और विशेषज्ञ सलाह मिलती है।",
    points: [
      "शादी, जागरण, कीर्तन और कॉन्सर्ट के लिए बेहतरीन लाइव साउंड। हम हर कार्यक्रम में साफ और दमदार आवाज़ पहुंचाते हैं।",
      "स्पीकर से लेकर एम्पलीफायर, सबवूफर और हेडफोन तक, हम हर ग्राहक को सही सामान चुनने में मदद करते हैं।",
      "हमारे अनुभवी साउंड विशेषज्ञ आपकी सेवा में हैं, जो तकनीक की पूरी समझ देंगे।",
    ],
    outro:
      "हमारे साउंड सिस्टम स्टोर में हम आवाज़ की सफाई के लिए पूरी कोशिश करते हैं। स्टोर पर आएं और अपने संगीत की असली गुणवत्ता महसूस करें।",
    cta: "हमारा काम देखें",
  },
  clients: {
    label: "असली और भरोसेमंद सामान",
  },
  photos: {
    title: "स्टेज के पल",
    subtitle: "लाइव शो, हमारा स्टोर और साउंड की टीम।",
    categories: { show: "शो", shop: "स्टोर", us: "हम" },
  },
  serviceDetail: {
    idealFor: "यह किसके लिए है",
    process: "काम कैसे होता है",
    recent: "हाल ही में किए काम",
    recentSubtitle: "इस सेवा के हमारे कुछ ताज़ा काम।",
    allShows: "सभी शो और काम देखें",
    others: "अन्य सेवाएं",
    ask: "इस सेवा के बारे में पूछें",
  },
  instagram: {
    eyebrow: "इंस्टाग्राम",
    title: "ताज़ा रील्स और शो",
    subtitle: "सीधे हमारे इंस्टाग्राम से: ताज़ा शो, सेटअप और पर्दे के पीछे की झलकियाँ।",
    follow: "इंस्टाग्राम पर फॉलो करें",
    watch: "इंस्टाग्राम पर देखें",
  },
  services: {
    eyebrow: "सेवाएं",
    title: "हम क्या करते हैं",
    subtitle: "एक शो से लेकर पूरी इंस्टॉलेशन और कस्टम कैबिनेट तक, पूरा साउंड काम।",
    items: [
      {
        title: "लाइव साउंड",
        description:
          "शादी, कॉन्सर्ट, जागरण, कीर्तन और हर तरह के कार्यक्रम के लिए लाइव साउंड।",
      },
      {
        title: "रिटेल",
        description: "प्रमुख कंपनियों से असली साउंड और लाइट उत्पाद।",
      },
      {
        title: "इंस्टॉलेशन",
        description:
          "गुरुद्वारों, स्कूलों, बार और होटलों में स्पीकर, मिक्सर और एम्पलीफायर की इंस्टॉलेशन।",
      },
      {
        title: "रिपेयर और सेवा",
        description:
          "एम्पलीफायर, मिक्सर और स्पीकर की रिपेयर और सेवा। स्टोर पर लाएं या सलाह के लिए कॉल करें।",
      },
      {
        title: "निर्माण",
        description:
          "आपकी ज़रूरत के अनुसार कस्टम बॉक्स, मॉनिटर, लाइन ऐरे, बेस कैबिनेट और फ्लाइट केस।",
      },
      {
        title: "किराये पर",
        description:
          "शादी और कार्यक्रमों के लिए साउंड और लाइट सामान किराये पर, सेटअप सहित।",
      },
    ],
  },
  features: {
    eyebrow: "हमें क्यों चुनें",
    title: "छह दशकों का साउंड अनुभव",
    subtitle: "असली सामान, सही दाम और एक टीम जो साउंड की जानकार है।",
    items: [
      {
        title: "गुणवत्ता",
        description: "प्रमुख कंपनियों से बेहतरीन गुणवत्ता का लाइव साउंड और असली सामान।",
      },
      {
        title: "किफायती",
        description: "सही दाम, पूरे उत्तर भारत में सेवा और देश भर में डिलीवरी।",
      },
      {
        title: "उपलब्धता",
        description:
          "हर तरह का लाइव साउंड सामान: स्पीकर, एम्पलीफायर, मिक्सर, केबल और बहुत कुछ।",
      },
      {
        title: "वारंटी",
        description: "हमारी कंपनियों के असली उत्पादों पर वारंटी।",
      },
    ],
  },
  products: {
    eyebrow: "उत्पाद",
    title: "हमारे उत्पाद देखें",
    subtitle: "एम्पलीफायर, मिक्सर और कस्टम कैबिनेट, सभी खमानों स्टोर पर उपलब्ध।",
    callForPrice: "दाम के लिए कॉल करें",
    usedAtTitle: "इन लाइव शो में इस्तेमाल हुआ",
    usedAtSubtitle: "असली कार्यक्रम जहाँ इस सामान ने काम किया।",
    usedAtBadge: "{count} शो में इस्तेमाल",
    filterAll: "सभी",
    budget: "बजट",
    budgetAll: "कोई भी बजट",
    budgetUnder: "25,000 से कम",
    budgetMid: "25,000 - 75,000",
    budgetHigh: "75,000 और अधिक",
    specifications: "विशेषताएं",
    categories: {
      amplifier: "एम्पलीफायर",
      mixer: "मिक्सर",
      manufactured: "हमारा बनाया",
    },
  },
  packages: {
    eyebrow: "पैकेज",
    title: "तैयार पैकेज",
    subtitle: "पता नहीं कौन सा मॉडल चाहिए? हमारे लोकप्रिय सेटअप से शुरू करें।",
    includes: "क्या शामिल है",
    enquire: "इस पैकेज के बारे में पूछें",
  },
  artists: {
    eyebrow: "जिनके साथ काम किया",
    title: "कलाकार जिनके साथ हमने काम किया",
    subtitle: "पंजाब के मशहूर गायक स्टेज पर हमारे साउंड पर भरोसा करते हैं।",
    events: "बड़े कार्यक्रम",
    videos: "वीडियो",
    photos: "शो की फोटो",
    viewAll: "सभी कलाकार देखें",
    viewWork: "काम देखें",
    back: "कलाकारों पर वापस",
    empty: "कलाकारों की सूची जल्द आ रही है।",
    ctaTitle: "अपने कार्यक्रम के लिए यही साउंड चाहिए?",
    ctaText:
      "जो टीम और सामान इन कलाकारों के साथ काम करता है, वही आपकी शादी, जागरण या शो पर आएगा।",
  },
  shows: {
    eyebrow: "शो आर्काइव",
    title: "हमारे किए शो",
    subtitle: "पंजाब भर में लाइव साउंड का रिकॉर्ड, शहर और साल के अनुसार।",
    empty: "शो आर्काइव तैयार हो रहा है। जल्दी दोबारा देखें।",
    allCities: "सभी शहर",
    allYears: "सभी साल",
    venue: "स्थान",
    city: "शहर",
    crowd: "भीड़",
    date: "तारीख",
    equipment: "इस्तेमाल किया सामान",
    artists: "कलाकार",
    viewShow: "यह शो देखें",
    back: "शो पर वापस",
    photos: "शो की फोटो",
    videos: "वीडियो",
    count: "शो",
    inCity: "शो -",
    byArtist: "शो -",
  },
  calendar: {
    title: "कार्यक्रम कैलेंडर",
    subtitle: "इस कलाकार के सभी दर्ज शो, महीने के अनुसार।",
    prev: "पिछला महीना",
    next: "अगला महीना",
    empty: "इस महीने कोई शो दर्ज नहीं।",
    history: "शो इतिहास",
    tagTemplate: "{place} में {year}",
  },
  calculator: {
    eyebrow: "साउंड कैलकुलेटर",
    title: "मुझे कितना साउंड चाहिए?",
    subtitle: "कुछ सवालों के जवाब दें, हम सेटअप और अंदाज़न दाम बताएंगे।",
    eventType: "कार्यक्रम का प्रकार",
    eventTypes: {
      wedding: "शादी",
      jagrata: "जागरण",
      kirtan: "कीर्तन / गुरुद्वारा",
      concert: "कॉन्सर्ट / कलाकार नाइट",
      corporate: "कॉर्पोरेट / कॉन्फ्रेंस",
      school: "स्कूल / कॉलेज",
    },
    environment: "कहाँ है?",
    indoor: "बंद जगह",
    outdoor: "खुली जगह",
    guests: "कितने मेहमान?",
    content: "स्टेज पर क्या है?",
    contents: {
      speech: "भाषण / घोषणा",
      dj: "डीजे",
      band: "लाइव बैंड / गायक",
    },
    resultTitle: "आपका सुझाया सेटअप",
    watts: "सुझाई पावर",
    tops: "टॉप स्पीकर",
    subs: "सबवूफर",
    package: "सुझाया पैकेज",
    priceBand: "अंदाज़न दाम",
    perDay: "प्रति दिन",
    disclaimer:
      "यह हमारे अनुभव से एक अंदाज़ा है, पक्का दाम नहीं। कॉल करें, हम आपके स्थान के लिए सही सेटअप बताएंगे।",
    cta: "यह सेटअप व्हाट्सएप पर भेजें",
    recalc: "दोबारा गिनें",
  },
  counts: {
    eyebrow: "हमारा सफर",
    description:
      "हमारा लक्ष्य है कि हर ग्राहक के लिए डीजे और साउंड सामान खरीदना आसान और भरोसेमंद हो।",
    items: [
      { label: "खुश ग्राहक", note: "हमें खुश करते हैं।" },
      { label: "लाइव शो", note: "पूरे भारत में और गिनती जारी है।" },
      { label: "साल", note: "जिसमें यह कंपनी एस. अरजन सिंह गिल ने शुरू की।" },
      { label: "ब्रांड", note: "असली और भरोसेमंद सामान प्रमुख कंपनियों से।" },
    ],
  },
  testimonials: {
    eyebrow: "ग्राहकों की राय",
    title: "हमारे ग्राहकों की राय",
    subtitle: "पंजाब के आयोजक, संस्थान और कलाकार हम पर भरोसा करते हैं।",
    rating: "गूगल रेटिंग",
  },
  team: {
    eyebrow: "हमारी टीम",
    title: "जो फोन उठाते हैं",
    subtitle: "1960 से पारिवारिक कारोबार। आप हमेशा साउंड के जानकार से बात करेंगे।",
    founderTitle: "संस्थापक",
    equipmentInquiry: "सामान की पूछताछ",
    liveSoundBooking: "लाइव साउंड बुकिंग",
    callDirect: "कॉल",
  },
  card: {
    eyebrow: "डिजिटल विज़िटिंग कार्ड",
    scan: "यह नंबर सेव करने के लिए फ़ोन के कैमरे से स्कैन करें",
    save: "नंबर सेव करें",
    saveHint: "नंबर आपके फ़ोन के कॉन्टैक्ट में जुड़ जाएगा।",
    sectionTitle: "हमारे नंबर सेव करें",
    sectionSubtitle: "फ़ोन के कैमरे से कोड स्कैन करें, या नंबर सेव करने के लिए दबाएँ।",
    open: "कार्ड खोलें",
    details: "संपर्क विवरण",
  },
  youtube: {
    eyebrow: "वीडियो",
    title: "हमें लाइव देखें",
    subtitle: "कुछ लाइव शो साइट पर ही देखें।",
    watch: "यूट्यूब पर देखें",
  },
  reviews: {
    eyebrow: "समीक्षाएं",
    title: "ग्राहक क्या कहते हैं",
    google: "गूगल समीक्षाएं",
    noRating: "गूगल पर हमारी समीक्षाएं पढ़ें",
  },
  booking: {
    teaser: "शादी के सीजन (अक्टूबर से फरवरी) के लिए पहले बुक करें।",
  },
  faq: {
    eyebrow: "सवाल जवाब",
    title: "आम सवाल",
    items: [
      {
        q: "क्या आप पूरे भारत में डिलीवरी करते हैं?",
        a: "हाँ। हम पूरे भारत में सामान भेजते हैं। समय और खर्च आपके पते पर निर्भर करता है; जानकारी के लिए कॉल करें।",
      },
      {
        q: "क्या वारंटी मिलती है?",
        a: "हाँ। असली उत्पादों पर कंपनी की वारंटी मिलती है। जिस मॉडल को चुनें, उसकी वारंटी के बारे में पूछें।",
      },
      {
        q: "क्या मैं सामान खुद देख सकता हूँ?",
        a: "हाँ। खमानों बस स्टैंड के पीछे, अरजन गिल मार्केट में हमारे स्टोर पर आएं, हमारी टीम सामान दिखाएगी।",
      },
      {
        q: "क्या आप सामान किराये पर देते हैं?",
        a: "हाँ, शादी और कार्यक्रमों के लिए साउंड और लाइट सामान किराये पर मिलता है। अपनी तारीख और ज़रूरत बताकर कॉल करें।",
      },
      {
        q: "क्या आप एम्पलीफायर और मिक्सर की रिपेयर करते हैं?",
        a: "हाँ। हम एम्पलीफायर, मिक्सर और स्पीकर की रिपेयर और सेवा करते हैं। सामान स्टोर पर लाएं या पहले कॉल करें।",
      },
      {
        q: "भुगतान कैसे करूँ?",
        a: "हम UPI, नकद और बैंक ट्रांसफर लेते हैं। बड़ी खरीद के लिए EMI के बारे में भी पूछें।",
      },
    ],
  },
  whatsapp: {
    equipment: "मुझे उत्पाद के बारे में और जानकारी चाहिए",
    booking: "मैं कार्यक्रम के लिए लाइव साउंड बुक करना चाहता हूँ",
    product: "मुझे यह उत्पाद चाहिए",
  },
  contact: {
    eyebrow: "संपर्क",
    title: "हमसे संपर्क करें",
    subtitle: "स्टोर पर आएं, सामान के लिए कॉल करें, या अपने कार्यक्रम के लिए साउंड बुक करें।",
    location: "पता",
    email: "ईमेल",
    call: "कॉल",
    hours: "खुलने का समय",
    openNow: "अभी खुला है",
    closedNow: "अभी बंद है",
    delivery: "डिलीवरी और भुगतान",
    deliveryText:
      "हम पूरे भारत में डिलीवरी करते हैं। UPI, नकद या बैंक ट्रांसफर से भुगतान करें।",
    upi: "UPI से भुगतान के लिए स्कैन करें",
  },
  form: {
    title: "ऑर्डर या पूछताछ",
    subtitle: "सिर्फ आपका नाम और फोन नंबर। हम आपको कॉल करेंगे।",
    name: "आपका नाम",
    phone: "फोन नंबर",
    phoneHint: "10 अंकों का नंबर",
    need: "आपको क्या चाहिए?",
    needOptions: ["सामान खरीदें", "लाइव साउंड बुक करें", "इंस्टॉलेशन", "रिपेयर", "कस्टम बिल्ड"],
    extras: "कुछ और? (वैकल्पिक)",
    eventDate: "कार्यक्रम की तारीख",
    location: "गांव या शहर",
    callTime: "कॉल का सही समय",
    anyTime: "कभी भी",
    morning: "सुबह",
    evening: "शाम",
    submit: "मुझे कॉल करें",
    sending: "भेज रहे हैं...",
    thanks: "धन्यवाद! हम जल्दी फोन करेंगे",
    thanksNote: "आपका अनुरोध हमें मिल गया है। हमारी टीम आपको कॉल करेगी।",
    errorRequired: "कृपया नाम और फोन नंबर भरें।",
    errorPhone: "कृपया 10 अंकों का मोबाइल नंबर भरें।",
    errorGeneric: "कुछ गलत हो गया। कृपया हमें कॉल करें।",
    product: "उत्पाद",
    consent: "भेजने पर आप सहमत होते हैं कि हम आपकी पूछताछ के बारे में कॉल या संदेश भेज सकते हैं।",
    privacyLink: "प्राइवेसी नोटिस",
  },
  hours: {
    label: "खुलने का समय",
    weekdays: "सोमवार से शनिवार",
    sunday: "रविवार",
    morning: "9:00 सुबह - 8:00 शाम",
    sundayHours: "10:00 सुबह - 2:00 दोपहर",
  },
  areas: {
    eyebrow: "हमारे क्षेत्र",
    title: "आपके पास साउंड और लाइट",
    subtitle: "हम पूरे पंजाब और आसपास के राज्यों में साउंड सिस्टम देते और लगाते हैं।",
    cta: "अपने कार्यक्रम के लिए साउंड बुक करें",
  },
  chooser: {
    title: "अपनी भाषा चुनें",
    subtitle: "Choose your language / ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    continue: "आगे बढ़ें",
  },
  footer: {
    mainPage: "मुख्य पृष्ठ",
    about: "हमारे बारे में",
    productsServices: "उत्पाद और सेवाएं",
    contactUs: "संपर्क करें",
  },
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function merge<T>(base: T, override: unknown): T {
  if (!isPlainObject(override)) return base;
  if (!isPlainObject(base)) return base;

  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const current = (base as Record<string, unknown>)[key];
    if (isPlainObject(current) && isPlainObject(value)) {
      result[key] = merge(current, value);
    } else if (value !== undefined) {
      result[key] = value;
    }
  }
  return result as T;
}

export function getDictionary(locale: Locale): Dictionary {
  if (locale === "pa") return merge(en, pa);
  if (locale === "hi") return merge(en, hi);
  return en;
}

export function localizedPath(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/**
 * Builds the `alternates.languages` map for a locale-agnostic path, including
 * the `x-default` entry search engines expect on multilingual sites.
 */
export function alternatesFor(path: string) {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = `/${locale}${clean}`;
  }
  languages["x-default"] = `/${defaultLocale}${clean}`;
  return languages;
}

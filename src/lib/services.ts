import type { Locale } from "@/lib/i18n";

type LocaleText = { en: string; pa: string; hi: string };
type LocaleList = { en: string[]; pa: string[]; hi: string[] };
type LocaleFaq = {
  en: { q: string; a: string }[];
  pa: { q: string; a: string }[];
  hi: { q: string; a: string }[];
};

export type ServicePage = {
  slug: string;
  icon: string;
  title: LocaleText;
  short: LocaleText;
  lead: LocaleText;
  includes: LocaleList;
  priceBand: string;
  faq: LocaleFaq;
};

export const servicePages: ServicePage[] = [
  {
    slug: "live-sound",
    icon: "live",
    title: {
      en: "Live Sound",
      pa: "ਲਾਈਵ ਸਾਊਂਡ",
      hi: "लाइव साउंड",
    },
    short: {
      en: "Live sound for weddings, concerts, jagratas, kirtan and every kind of function.",
      pa: "ਵਿਆਹ, ਕੰਸਰਟ, ਜਾਗਰਾਤਾ, ਕੀਰਤਨ ਅਤੇ ਹਰ ਤਰ੍ਹਾਂ ਦੇ ਸਮਾਗਮ ਲਈ ਲਾਈਵ ਸਾਊਂਡ।",
      hi: "शादी, कॉन्सर्ट, जागरण, कीर्तन और हर तरह के कार्यक्रम के लिए लाइव साउंड।",
    },
    lead: {
      en: "We have put sound on live stages since 1960. A wedding for 800, a jagrata, a gurdwara kirtan or an artist night: the same team runs the rig, mixes the show and stays until the last song.",
      pa: "ਅਸੀਂ 1960 ਤੋਂ ਲਾਈਵ ਸਟੇਜਾਂ ਤੇ ਸਾਊਂਡ ਲਗਾ ਰਹੇ ਹਾਂ। 800 ਲੋਕਾਂ ਦਾ ਵਿਆਹ, ਜਾਗਰਾਤਾ, ਗੁਰਦੁਆਰੇ ਦਾ ਕੀਰਤਨ ਜਾਂ ਕਲਾਕਾਰ ਨਾਈਟ: ਉਹੀ ਟੀਮ ਸੈੱਟਅੱਪ ਲਾਉਂਦੀ, ਮਿਕਸ ਕਰਦੀ ਅਤੇ ਆਖਰੀ ਗੀਤ ਤੱਕ ਰਹਿੰਦੀ ਹੈ।",
      hi: "हम 1960 से लाइव स्टेज पर साउंड लगा रहे हैं। 800 लोगों की शादी, जागरण, गुरुद्वारे का कीर्तन या कलाकार नाइट: वही टीम सेटअप लगाती, मिक्स करती और आखिरी गाने तक रहती है।",
    },
    includes: {
      en: [
        "Top speakers, subwoofers and monitors sized to your venue",
        "Digital or analogue mixer with an operator",
        "Wired and wireless microphones",
        "Setup, sound check, show operation and pack-down",
      ],
      pa: [
        "ਤੁਹਾਡੇ ਸਥਾਨ ਅਨੁਸਾਰ ਟਾਪ ਸਪੀਕਰ, ਸਬਵੂਫਰ ਅਤੇ ਮਾਨੀਟਰ",
        "ਓਪਰੇਟਰ ਸਮੇਤ ਡਿਜੀਟਲ ਜਾਂ ਐਨਾਲੌਗ ਮਿਕਸਰ",
        "ਵਾਇਰਡ ਅਤੇ ਵਾਇਰਲੈੱਸ ਮਾਈਕ੍ਰੋਫੋਨ",
        "ਸੈੱਟਅੱਪ, ਸਾਊਂਡ ਚੈੱਕ, ਸ਼ੋਅ ਓਪਰੇਸ਼ਨ ਅਤੇ ਪੈਕ-ਡਾਊਨ",
      ],
      hi: [
        "आपके स्थान के अनुसार टॉप स्पीकर, सबवूफर और मॉनिटर",
        "ऑपरेटर सहित डिजिटल या एनालॉग मिक्सर",
        "वायर्ड और वायरलेस माइक्रोफोन",
        "सेटअप, साउंड चेक, शो ऑपरेशन और पैक-डाउन",
      ],
    },
    priceBand: "₹15,000 – ₹2,00,000",
    faq: {
      en: [
        {
          q: "Do you travel outside Khamanon?",
          a: "Yes. We cover all of Punjab, Chandigarh and North India. Travel is included within our usual area; further out we quote transport separately.",
        },
        {
          q: "How early should I book?",
          a: "For wedding season (October to February) book as early as you can. Dates go quickly.",
        },
      ],
      pa: [
        {
          q: "ਕੀ ਤੁਸੀਂ ਖਮਾਣੋਂ ਤੋਂ ਬਾਹਰ ਵੀ ਆਉਂਦੇ ਹੋ?",
          a: "ਹਾਂ। ਅਸੀਂ ਪੂਰੇ ਪੰਜਾਬ, ਚੰਡੀਗੜ੍ਹ ਅਤੇ ਉੱਤਰ ਭਾਰਤ ਵਿੱਚ ਸੇਵਾ ਦਿੰਦੇ ਹਾਂ। ਆਮ ਇਲਾਕੇ ਵਿੱਚ ਆਉਣਾ ਸ਼ਾਮਲ ਹੈ; ਦੂਰ ਲਈ ਆਵਾਜਾਈ ਦਾ ਖ਼ਰਚਾ ਵੱਖਰਾ ਦੱਸਦੇ ਹਾਂ।",
        },
        {
          q: "ਕਿੰਨੀ ਪਹਿਲਾਂ ਬੁੱਕ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?",
          a: "ਵਿਆਹ ਦੇ ਸੀਜ਼ਨ (ਅਕਤੂਬਰ ਤੋਂ ਫਰਵਰੀ) ਲਈ ਜਿੰਨੀ ਪਹਿਲਾਂ ਹੋ ਸਕੇ ਬੁੱਕ ਕਰੋ। ਤਾਰੀਖਾਂ ਜਲਦੀ ਭਰ ਜਾਂਦੀਆਂ ਹਨ।",
        },
      ],
      hi: [
        {
          q: "क्या आप खमानों से बाहर भी आते हैं?",
          a: "हाँ। हम पूरे पंजाब, चंडीगढ़ और उत्तर भारत में सेवा देते हैं। सामान्य क्षेत्र में आना शामिल है; दूर के लिए परिवहन का खर्च अलग बताते हैं।",
        },
        {
          q: "कितनी पहले बुक करना चाहिए?",
          a: "शादी के सीजन (अक्टूबर से फरवरी) के लिए जितनी जल्दी हो बुक करें। तारीखें जल्दी भर जाती हैं।",
        },
      ],
    },
  },
  {
    slug: "retail",
    icon: "retail",
    title: { en: "Retail", pa: "ਰਿਟੇਲ", hi: "रिटेल" },
    short: {
      en: "Genuine sound and light products from the leading brands in the industry.",
      pa: "ਪ੍ਰਮੁੱਖ ਕੰਪਨੀਆਂ ਤੋਂ ਅਸਲੀ ਸਾਊਂਡ ਅਤੇ ਲਾਈਟ ਪ੍ਰੋਡਕਟ।",
      hi: "प्रमुख कंपनियों से असली साउंड और लाइट उत्पाद।",
    },
    lead: {
      en: "We are an authorised dealer for the brands we sell. You get original equipment, the manufacturer's warranty and advice from people who use the gear on real shows.",
      pa: "ਅਸੀਂ ਜੋ ਬ੍ਰਾਂਡ ਵੇਚਦੇ ਹਾਂ, ਉਹਨਾਂ ਦੇ ਅਧਿਕਾਰਤ ਡੀਲਰ ਹਾਂ। ਤੁਹਾਨੂੰ ਅਸਲੀ ਸਾਮਾਨ, ਕੰਪਨੀ ਦੀ ਵਾਰੰਟੀ ਅਤੇ ਉਹਨਾਂ ਲੋਕਾਂ ਦੀ ਸਲਾਹ ਮਿਲਦੀ ਹੈ ਜੋ ਇਹ ਸਾਮਾਨ ਅਸਲੀ ਸ਼ੋਅ ਤੇ ਵਰਤਦੇ ਹਨ।",
      hi: "हम जो ब्रांड बेचते हैं, उनके अधिकृत डीलर हैं। आपको असली सामान, कंपनी की वारंटी और उन लोगों की सलाह मिलती है जो यह सामान असली शो पर इस्तेमाल करते हैं।",
    },
    includes: {
      en: [
        "Amplifiers, mixers, speakers and subwoofers",
        "Microphones, cables and accessories",
        "Authorised brands: Ahuja, Yamaha, Shure, Sennheiser, AKG, Allen & Heath, Soundcraft, JTS, Lexicon, Aerons",
        "Warranty and after-sales support",
      ],
      pa: [
        "ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ, ਸਪੀਕਰ ਅਤੇ ਸਬਵੂਫਰ",
        "ਮਾਈਕ੍ਰੋਫੋਨ, ਕੇਬਲ ਅਤੇ ਹੋਰ ਸਾਮਾਨ",
        "ਅਧਿਕਾਰਤ ਬ੍ਰਾਂਡ: ਆਹੂਜਾ, ਯਾਮਾਹਾ, ਸ਼ੂਰ, ਸੈਨਹਾਈਜ਼ਰ, ਏ.ਕੇ.ਜੀ., ਐਲਨ ਐਂਡ ਹੀਥ, ਸਾਊਂਡਕ੍ਰਾਫਟ, ਜੇ.ਟੀ.ਐਸ., ਲੈਕਸੀਕਨ, ਏਰੋਨਸ",
        "ਵਾਰੰਟੀ ਅਤੇ ਵਿਕਰੀ ਤੋਂ ਬਾਅਦ ਸਹਾਇਤਾ",
      ],
      hi: [
        "एम्पलीफायर, मिक्सर, स्पीकर और सबवूफर",
        "माइक्रोफोन, केबल और अन्य सामान",
        "अधिकृत ब्रांड: आहूजा, यामाहा, शूर, सेन्हाइज़र, एकेजी, एलन एंड हीथ, साउंडक्राफ्ट, जेटीएस, लेक्सिकॉन, एरॉन्स",
        "वारंटी और बिक्री बाद सहायता",
      ],
    },
    priceBand: "₹5,000 – ₹2,00,000",
    faq: {
      en: [
        {
          q: "Is the equipment original?",
          a: "Yes. We only sell genuine products from authorised channels and provide the manufacturer's warranty.",
        },
        {
          q: "Do you deliver?",
          a: "Yes, we deliver across India. Delivery time and charges depend on your location.",
        },
      ],
      pa: [
        {
          q: "ਕੀ ਸਾਮਾਨ ਅਸਲੀ ਹੈ?",
          a: "ਹਾਂ। ਅਸੀਂ ਸਿਰਫ਼ ਅਧਿਕਾਰਤ ਚੈਨਲਾਂ ਤੋਂ ਅਸਲੀ ਪ੍ਰੋਡਕਟ ਵੇਚਦੇ ਹਾਂ ਅਤੇ ਕੰਪਨੀ ਦੀ ਵਾਰੰਟੀ ਦਿੰਦੇ ਹਾਂ।",
        },
        {
          q: "ਕੀ ਤੁਸੀਂ ਡਿਲੀਵਰੀ ਕਰਦੇ ਹੋ?",
          a: "ਹਾਂ, ਅਸੀਂ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਡਿਲੀਵਰੀ ਕਰਦੇ ਹਾਂ। ਸਮਾਂ ਅਤੇ ਖ਼ਰਚਾ ਤੁਹਾਡੇ ਪਤੇ ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।",
        },
      ],
      hi: [
        {
          q: "क्या सामान असली है?",
          a: "हाँ। हम केवल अधिकृत चैनलों से असली उत्पाद बेचते हैं और कंपनी की वारंटी देते हैं।",
        },
        {
          q: "क्या आप डिलीवरी करते हैं?",
          a: "हाँ, हम पूरे भारत में डिलीवरी करते हैं। समय और खर्च आपके पते पर निर्भर करता है।",
        },
      ],
    },
  },
  {
    slug: "installation",
    icon: "installation",
    title: { en: "Installation", pa: "ਇੰਸਟਾਲੇਸ਼ਨ", hi: "इंस्टॉलेशन" },
    short: {
      en: "Speaker, mixer and amplifier installation for gurdwaras, schools, bars, hotels and more.",
      pa: "ਗੁਰਦੁਆਰਿਆਂ, ਸਕੂਲਾਂ, ਬਾਰਾਂ ਅਤੇ ਹੋਟਲਾਂ ਵਿੱਚ ਸਪੀਕਰ, ਮਿਕਸਰ ਅਤੇ ਐਂਪਲੀਫਾਇਰ ਦੀ ਇੰਸਟਾਲੇਸ਼ਨ।",
      hi: "गुरुद्वारों, स्कूलों, बार और होटलों में स्पीकर, मिक्सर और एम्पलीफायर की इंस्टॉलेशन।",
    },
    lead: {
      en: "We survey the space, plan the coverage and install a system that is easy for your staff to run. Gurdwaras, schools, banquet halls, hotels, shops and offices.",
      pa: "ਅਸੀਂ ਜਗ੍ਹਾ ਦਾ ਜਾਇਜ਼ਾ ਲੈਂਦੇ, ਕਵਰੇਜ ਦੀ ਯੋਜਨਾ ਬਣਾਉਂਦੇ ਅਤੇ ਇੱਕ ਅਜਿਹਾ ਸਿਸਟਮ ਲਾਉਂਦੇ ਹਾਂ ਜੋ ਤੁਹਾਡੇ ਸਟਾਫ ਲਈ ਚਲਾਉਣਾ ਸੌਖਾ ਹੋਵੇ। ਗੁਰਦੁਆਰੇ, ਸਕੂਲ, ਬੈਂਕਵੇਟ ਹਾਲ, ਹੋਟਲ, ਦੁਕਾਨਾਂ ਅਤੇ ਦਫ਼ਤਰ।",
      hi: "हम जगह का जायज़ा लेते, कवरेज की योजना बनाते और ऐसा सिस्टम लगाते हैं जो आपके स्टाफ के लिए चलाना आसान हो। गुरुद्वारे, स्कूल, बैंक्वेट हॉल, होटल, दुकानें और दफ्तर।",
    },
    includes: {
      en: [
        "Site survey and coverage plan",
        "Speakers, amplifiers, mixer and cabling",
        "Clean, safe mounting and routing",
        "Handover and basic training for your team",
      ],
      pa: [
        "ਜਗ੍ਹਾ ਦਾ ਜਾਇਜ਼ਾ ਅਤੇ ਕਵਰੇਜ ਯੋਜਨਾ",
        "ਸਪੀਕਰ, ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ ਅਤੇ ਕੇਬਲਿੰਗ",
        "ਸਾਫ਼ ਅਤੇ ਸੁਰੱਖਿਅਤ ਫਿੱਟਿੰਗ",
        "ਤੁਹਾਡੀ ਟੀਮ ਲਈ ਹੈਂਡਓਵਰ ਅਤੇ ਬੁਨਿਆਦੀ ਸਿਖਲਾਈ",
      ],
      hi: [
        "जगह का जायज़ा और कवरेज योजना",
        "स्पीकर, एम्पलीफायर, मिक्सर और केबलिंग",
        "साफ और सुरक्षित फिटिंग",
        "आपकी टीम के लिए हैंडओवर और बुनियादी ट्रेनिंग",
      ],
    },
    priceBand: "₹25,000 – ₹3,00,000",
    faq: {
      en: [
        {
          q: "Can you fix a coverage problem in an old installation?",
          a: "Yes. We can inspect an existing system, find the dead spots and add or reposition speakers.",
        },
        {
          q: "Do you install for gurdwaras?",
          a: "Yes, gurdwara sound is one of our specialties. Speech intelligibility is the priority, not loudness.",
        },
      ],
      pa: [
        {
          q: "ਕੀ ਤੁਸੀਂ ਪੁਰਾਣੀ ਇੰਸਟਾਲੇਸ਼ਨ ਦੀ ਕਵਰੇਜ ਸਮੱਸਿਆ ਠੀਕ ਕਰ ਸਕਦੇ ਹੋ?",
          a: "ਹਾਂ। ਅਸੀਂ ਮੌਜੂਦਾ ਸਿਸਟਮ ਵੇਖ ਕੇ ਖਾਲੀ ਥਾਵਾਂ ਲੱਭਦੇ ਅਤੇ ਸਪੀਕਰ ਬਦਲਦੇ ਜਾਂ ਵਧਾਉਂਦੇ ਹਾਂ।",
        },
        {
          q: "ਕੀ ਤੁਸੀਂ ਗੁਰਦੁਆਰਿਆਂ ਵਿੱਚ ਇੰਸਟਾਲੇਸ਼ਨ ਕਰਦੇ ਹੋ?",
          a: "ਹਾਂ, ਗੁਰਦੁਆਰਾ ਸਾਊਂਡ ਸਾਡੀ ਖਾਸ ਮੁਹਾਰਤ ਹੈ। ਸਾਫ਼ ਆਵਾਜ਼ ਜ਼ਰੂਰੀ ਹੈ, ਉੱਚੀ ਆਵਾਜ਼ ਨਹੀਂ।",
        },
      ],
      hi: [
        {
          q: "क्या आप पुरानी इंस्टॉलेशन की कवरेज समस्या ठीक कर सकते हैं?",
          a: "हाँ। हम मौजूदा सिस्टम देखकर खाली जगहें ढूंढते और स्पीकर बदलते या बढ़ाते हैं।",
        },
        {
          q: "क्या आप गुरुद्वारों में इंस्टॉलेशन करते हैं?",
          a: "हाँ, गुरुद्वारा साउंड हमारी विशेषज्ञता है। साफ आवाज़ जरूरी है, तेज आवाज़ नहीं।",
        },
      ],
    },
  },
  {
    slug: "repair-service",
    icon: "repair",
    title: { en: "Repair and Service", pa: "ਰਿਪੇਅਰ ਅਤੇ ਸੇਵਾ", hi: "रिपेयर और सेवा" },
    short: {
      en: "Repair and servicing for amplifiers, mixers and speakers. Bring it in or call us for advice.",
      pa: "ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ ਅਤੇ ਸਪੀਕਰ ਦੀ ਰਿਪੇਅਰ ਅਤੇ ਸੇਵਾ। ਸਟੋਰ ਤੇ ਲਿਆਓ ਜਾਂ ਸਲਾਹ ਲਈ ਕਾਲ ਕਰੋ।",
      hi: "एम्पलीफायर, मिक्सर और स्पीकर की रिपेयर और सेवा। स्टोर पर लाएं या सलाह के लिए कॉल करें।",
    },
    lead: {
      en: "Amplifiers and mixers take a beating in Punjab heat, dust and voltage swings. We repair and service them, and we will tell you honestly whether a repair is worth it.",
      pa: "ਪੰਜਾਬ ਦੀ ਗਰਮੀ, ਧੂੜ ਅਤੇ ਵੋਲਟੇਜ ਦੇ ਉਤਰ-ਚੜ੍ਹਾਅ ਵਿੱਚ ਐਂਪਲੀਫਾਇਰ ਅਤੇ ਮਿਕਸਰ ਖਰਾਬ ਹੁੰਦੇ ਹਨ। ਅਸੀਂ ਇਹਨਾਂ ਦੀ ਰਿਪੇਅਰ ਅਤੇ ਸੇਵਾ ਕਰਦੇ ਹਾਂ, ਅਤੇ ਸਾਫ਼ ਦੱਸਦੇ ਹਾਂ ਕਿ ਰਿਪੇਅਰ ਲਾਹੇਵੰਦ ਹੈ ਜਾਂ ਨਹੀਂ।",
      hi: "पंजाब की गर्मी, धूल और वोल्टेज के उतार-चढ़ाव में एम्पलीफायर और मिक्सर खराब होते हैं। हम इनकी रिपेयर और सेवा करते हैं, और साफ बताते हैं कि रिपेयर फायदेमंद है या नहीं।",
    },
    includes: {
      en: [
        "Amplifier, mixer and speaker repair",
        "Fault finding and an honest repair estimate first",
        "Preventive servicing and cleaning",
        "Advice on protecting equipment from voltage and moisture",
      ],
      pa: [
        "ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ ਅਤੇ ਸਪੀਕਰ ਦੀ ਰਿਪੇਅਰ",
        "ਪਹਿਲਾਂ ਖ਼ਰਾਬੀ ਲੱਭਣਾ ਅਤੇ ਸਾਫ਼ ਅੰਦਾਜ਼ਾ ਦੱਸਣਾ",
        "ਬਚਾਅ ਵਾਲੀ ਸੇਵਾ ਅਤੇ ਸਫ਼ਾਈ",
        "ਵੋਲਟੇਜ ਅਤੇ ਨਮੀ ਤੋਂ ਸਾਮਾਨ ਬਚਾਉਣ ਦੀ ਸਲਾਹ",
      ],
      hi: [
        "एम्पलीफायर, मिक्सर और स्पीकर की रिपेयर",
        "पहले खराबी ढूंढना और साफ अंदाज़ा बताना",
        "बचाव वाली सर्विसिंग और सफाई",
        "वोल्टेज और नमी से सामान बचाने की सलाह",
      ],
    },
    priceBand: "₹500 – ₹20,000",
    faq: {
      en: [
        {
          q: "Do you charge for a diagnosis?",
          a: "Call us first with the fault. We will tell you if it is worth bringing in and what a typical repair costs.",
        },
        {
          q: "How long does a repair take?",
          a: "Most repairs are done in a few days, depending on the part needed. We will give you a time when we see the unit.",
        },
      ],
      pa: [
        {
          q: "ਕੀ ਜਾਂਚ ਦਾ ਖ਼ਰਚਾ ਲੈਂਦੇ ਹੋ?",
          a: "ਪਹਿਲਾਂ ਖ਼ਰਾਬੀ ਬਾਰੇ ਕਾਲ ਕਰੋ। ਅਸੀਂ ਦੱਸਾਂਗੇ ਕਿ ਸਟੋਰ ਲਿਆਉਣਾ ਲਾਹੇਵੰਦ ਹੈ ਜਾਂ ਨਹੀਂ ਅਤੇ ਆਮ ਰਿਪੇਅਰ ਦਾ ਖ਼ਰਚਾ ਕੀ ਹੁੰਦਾ ਹੈ।",
        },
        {
          q: "ਰਿਪੇਅਰ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?",
          a: "ਜ਼ਿਆਦਾਤਰ ਰਿਪੇਅਰ ਕੁਝ ਦਿਨਾਂ ਵਿੱਚ ਹੋ ਜਾਂਦੀ ਹੈ, ਪੁਰਜ਼ੇ ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ। ਯੂਨਿਟ ਵੇਖ ਕੇ ਸਮਾਂ ਦੱਸਾਂਗੇ।",
        },
      ],
      hi: [
        {
          q: "क्या जांच का खर्च लेते हैं?",
          a: "पहले खराबी के बारे में कॉल करें। हम बताएंगे कि स्टोर लाना फायदेमंद है या नहीं और आम रिपेयर का खर्च क्या होता है।",
        },
        {
          q: "रिपेयर में कितना समय लगता है?",
          a: "ज्यादातर रिपेयर कुछ दिनों में हो जाती है, पुर्जे पर निर्भर करता है। यूनिट देखकर समय बताएंगे।",
        },
      ],
    },
  },
  {
    slug: "manufacturing",
    icon: "manufacturing",
    title: { en: "Manufacturing", pa: "ਨਿਰਮਾਣ", hi: "निर्माण" },
    short: {
      en: "Custom boxes, monitors, line arrays, bass cabinets and flight cases built to your specification.",
      pa: "ਤੁਹਾਡੀ ਲੋੜ ਅਨੁਸਾਰ ਕਸਟਮ ਬਾਕਸ, ਮਾਨੀਟਰ, ਲਾਈਨ ਐਰੇ, ਬੇਸ ਕੈਬਿਨੇਟ ਅਤੇ ਫਲਾਈਟ ਕੇਸ।",
      hi: "आपकी ज़रूरत के अनुसार कस्टम बॉक्स, मॉनिटर, लाइन ऐरे, बेस कैबिनेट और फ्लाइट केस।",
    },
    lead: {
      en: "This is where we are different from a shop that only resells. We build our own cabinets, monitors, line arrays, bass boxes and flight cases in our workshop, tuned for the way Punjabi stages actually sound.",
      pa: "ਇੱਥੇ ਅਸੀਂ ਉਸ ਦੁਕਾਨ ਤੋਂ ਵੱਖਰੇ ਹਾਂ ਜੋ ਸਿਰਫ਼ ਦੁਬਾਰਾ ਵੇਚਦੀ ਹੈ। ਅਸੀਂ ਆਪਣੀ ਵਰਕਸ਼ਾਪ ਵਿੱਚ ਕੈਬਿਨੇਟ, ਮਾਨੀਟਰ, ਲਾਈਨ ਐਰੇ, ਬੇਸ ਬਾਕਸ ਅਤੇ ਫਲਾਈਟ ਕੇਸ ਬਣਾਉਂਦੇ ਹਾਂ।",
      hi: "यहीं हम उस दुकान से अलग हैं जो सिर्फ दोबारा बेचती है। हम अपनी वर्कशॉप में कैबिनेट, मॉनिटर, लाइन ऐरे, बेस बॉक्स और फ्लाइट केस बनाते हैं।",
    },
    includes: {
      en: [
        "Custom speaker cabinets, tops, subs and monitors",
        "Line array elements and bass cabinets",
        "Flight cases and road-ready enclosures",
        "Built to your driver, finish and connector specification",
      ],
      pa: [
        "ਕਸਟਮ ਸਪੀਕਰ ਕੈਬਿਨੇਟ, ਟਾਪ, ਸਬ ਅਤੇ ਮਾਨੀਟਰ",
        "ਲਾਈਨ ਐਰੇ ਅਤੇ ਬੇਸ ਕੈਬਿਨੇਟ",
        "ਫਲਾਈਟ ਕੇਸ ਅਤੇ ਸਫ਼ਰ ਲਈ ਮਜ਼ਬੂਤ ਬਾਕਸ",
        "ਤੁਹਾਡੇ ਡਰਾਈਵਰ, ਫਿਨਿਸ਼ ਅਤੇ ਕਨੈਕਟਰ ਅਨੁਸਾਰ ਨਿਰਮਾਣ",
      ],
      hi: [
        "कस्टम स्पीकर कैबिनेट, टॉप, सब और मॉनिटर",
        "लाइन ऐरे और बेस कैबिनेट",
        "फ्लाइट केस और सफर के लिए मजबूत बॉक्स",
        "आपके ड्राइवर, फिनिश और कनेक्टर के अनुसार निर्माण",
      ],
    },
    priceBand: "On quotation",
    faq: {
      en: [
        {
          q: "Can you build to my design?",
          a: "Yes. Bring your specification or describe what you need and we will build to it. Lead time depends on the build.",
        },
        {
          q: "Do you only build for yourselves?",
          a: "No. We build for other sound companies, DJs and organisers as well.",
        },
      ],
      pa: [
        {
          q: "ਕੀ ਤੁਸੀਂ ਮੇਰੇ ਡਿਜ਼ਾਈਨ ਅਨੁਸਾਰ ਬਣਾ ਸਕਦੇ ਹੋ?",
          a: "ਹਾਂ। ਆਪਣੀ ਸਪੈੱਕ ਜਾਂ ਲੋੜ ਦੱਸੋ, ਅਸੀਂ ਉਸ ਅਨੁਸਾਰ ਬਣਾਵਾਂਗੇ। ਸਮਾਂ ਨਿਰਮਾਣ ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।",
        },
        {
          q: "ਕੀ ਤੁਸੀਂ ਸਿਰਫ਼ ਆਪਣੇ ਲਈ ਬਣਾਉਂਦੇ ਹੋ?",
          a: "ਨਹੀਂ। ਅਸੀਂ ਹੋਰ ਸਾਊਂਡ ਕੰਪਨੀਆਂ, ਡੀਜੇ ਅਤੇ ਆਯੋਜਕਾਂ ਲਈ ਵੀ ਬਣਾਉਂਦੇ ਹਾਂ।",
        },
      ],
      hi: [
        {
          q: "क्या आप मेरे डिज़ाइन के अनुसार बना सकते हैं?",
          a: "हाँ। अपनी स्पेक या ज़रूरत बताएं, हम उसके अनुसार बनाएंगे। समय निर्माण पर निर्भर करता है।",
        },
        {
          q: "क्या आप केवल अपने लिए बनाते हैं?",
          a: "नहीं। हम अन्य साउंड कंपनियों, डीजे और आयोजकों के लिए भी बनाते हैं।",
        },
      ],
    },
  },
  {
    slug: "rental",
    icon: "rental",
    title: { en: "Rental", pa: "ਕਿਰਾਏ ਤੇ", hi: "किराये पर" },
    short: {
      en: "Sound and light equipment on rent for weddings, events and functions, with setup included.",
      pa: "ਵਿਆਹ ਅਤੇ ਸਮਾਗਮਾਂ ਲਈ ਸਾਊਂਡ ਅਤੇ ਲਾਈਟ ਸਾਮਾਨ ਕਿਰਾਏ ਤੇ, ਸੈੱਟਅੱਪ ਸਮੇਤ।",
      hi: "शादी और कार्यक्रमों के लिए साउंड और लाइट सामान किराये पर, सेटअप सहित।",
    },
    lead: {
      en: "If you need the gear for a day, a week or a season, we rent it out with setup and support. Rental is often the smarter choice before you buy.",
      pa: "ਜੇ ਤੁਹਾਨੂੰ ਸਾਮਾਨ ਇੱਕ ਦਿਨ, ਹਫ਼ਤਾ ਜਾਂ ਸੀਜ਼ਨ ਲਈ ਚਾਹੀਦਾ ਹੈ, ਅਸੀਂ ਸੈੱਟਅੱਪ ਅਤੇ ਸਹਾਇਤਾ ਸਮੇਤ ਕਿਰਾਏ ਤੇ ਦਿੰਦੇ ਹਾਂ। ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਾਇਆ ਅਕਸਰ ਸਮਝਦਾਰੀ ਹੁੰਦੀ ਹੈ।",
      hi: "अगर आपको सामान एक दिन, हफ्ते या सीजन के लिए चाहिए, हम सेटअप और सहायता सहित किराये पर देते हैं। खरीदने से पहले किराया अक्सर समझदारी होती है।",
    },
    includes: {
      en: [
        "Speakers, amplifiers, mixers and microphones",
        "DJ and light equipment",
        "Delivery, setup and operator support",
        "Daily and event rates",
      ],
      pa: [
        "ਸਪੀਕਰ, ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ ਅਤੇ ਮਾਈਕ੍ਰੋਫੋਨ",
        "ਡੀਜੇ ਅਤੇ ਲਾਈਟ ਸਾਮਾਨ",
        "ਡਿਲੀਵਰੀ, ਸੈੱਟਅੱਪ ਅਤੇ ਓਪਰੇਟਰ ਸਹਾਇਤਾ",
        "ਰੋਜ਼ਾਨਾ ਅਤੇ ਸਮਾਗਮ ਦੇ ਰੇਟ",
      ],
      hi: [
        "स्पीकर, एम्पलीफायर, मिक्सर और माइक्रोफोन",
        "डीजे और लाइट सामान",
        "डिलीवरी, सेटअप और ऑपरेटर सहायता",
        "रोजाना और कार्यक्रम के रेट",
      ],
    },
    priceBand: "₹5,000 – ₹60,000 / day",
    faq: {
      en: [
        {
          q: "Is setup included in the rental?",
          a: "Yes. We deliver, set up and support the equipment. Tell us your date and requirements and we will quote.",
        },
        {
          q: "Can I rent for a long period?",
          a: "Yes, daily, weekly and seasonal rentals are all possible.",
        },
      ],
      pa: [
        {
          q: "ਕੀ ਕਿਰਾਏ ਵਿੱਚ ਸੈੱਟਅੱਪ ਸ਼ਾਮਲ ਹੈ?",
          a: "ਹਾਂ। ਅਸੀਂ ਡਿਲੀਵਰੀ, ਸੈੱਟਅੱਪ ਅਤੇ ਸਹਾਇਤਾ ਦਿੰਦੇ ਹਾਂ। ਤਾਰੀਖ ਅਤੇ ਲੋੜ ਦੱਸੋ, ਅਸੀਂ ਭਾਅ ਦੱਸਾਂਗੇ।",
        },
        {
          q: "ਕੀ ਲੰਬੇ ਸਮੇਂ ਲਈ ਕਿਰਾਏ ਤੇ ਮਿਲ ਸਕਦਾ ਹੈ?",
          a: "ਹਾਂ, ਰੋਜ਼ਾਨਾ, ਹਫ਼ਤਾਵਾਰੀ ਅਤੇ ਸੀਜ਼ਨ ਲਈ ਕਿਰਾਇਆ ਸੰਭਵ ਹੈ।",
        },
      ],
      hi: [
        {
          q: "क्या किराये में सेटअप शामिल है?",
          a: "हाँ। हम डिलीवरी, सेटअप और सहायता देते हैं। तारीख और ज़रूरत बताएं, हम दाम बताएंगे।",
        },
        {
          q: "क्या लंबे समय के लिए किराये पर मिल सकता है?",
          a: "हाँ, रोजाना, साप्ताहिक और सीजन के लिए किराया संभव है।",
        },
      ],
    },
  },
];

export function serviceBySlug(slug: string) {
  return servicePages.find((service) => service.slug === slug) ?? null;
}

export function serviceText(text: LocaleText, locale: Locale) {
  return text[locale];
}

export function serviceList(list: LocaleList, locale: Locale) {
  return list[locale];
}

export function serviceFaq(faq: LocaleFaq, locale: Locale) {
  return faq[locale];
}

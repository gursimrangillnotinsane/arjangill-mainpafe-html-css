import type { Locale } from "@/lib/i18n";

/**
 * Extra content for each service page: who it is for, how a job runs from
 * first call to finish, and further questions. Kept apart from `services.ts`
 * so the short card data stays small.
 *
 * Punjabi and Hindi need a native-speaker review before launch, like the rest
 * of the site's translations.
 */

type Localized<T> = Record<Locale, T>;
type Step = { title: string; text: string };
type Faq = { q: string; a: string };

export type ServiceDetail = {
  idealFor: Localized<string[]>;
  process: Localized<Step[]>;
  faq: Localized<Faq[]>;
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "live-sound": {
    idealFor: {
      en: [
        "Weddings, receptions and engagement functions",
        "Jagratas, kirtan darbars and religious gatherings",
        "Artist nights, concerts and college fests",
        "Political rallies, melas and sports events",
        "Corporate events and school functions",
      ],
      pa: [
        "ਵਿਆਹ, ਰਿਸੈਪਸ਼ਨ ਅਤੇ ਮੰਗਣੀ ਦੇ ਸਮਾਗਮ",
        "ਜਾਗਰਾਤੇ, ਕੀਰਤਨ ਦਰਬਾਰ ਅਤੇ ਧਾਰਮਿਕ ਸਮਾਗਮ",
        "ਕਲਾਕਾਰ ਨਾਈਟ, ਕੰਸਰਟ ਅਤੇ ਕਾਲਜ ਫੈਸਟ",
        "ਰੈਲੀਆਂ, ਮੇਲੇ ਅਤੇ ਖੇਡ ਟੂਰਨਾਮੈਂਟ",
        "ਕੰਪਨੀ ਦੇ ਸਮਾਗਮ ਅਤੇ ਸਕੂਲ ਫੰਕਸ਼ਨ",
      ],
      hi: [
        "शादी, रिसेप्शन और सगाई के कार्यक्रम",
        "जागरण, कीर्तन दरबार और धार्मिक आयोजन",
        "कलाकार नाइट, कॉन्सर्ट और कॉलेज फेस्ट",
        "रैलियाँ, मेले और खेल प्रतियोगिताएँ",
        "कंपनी के कार्यक्रम और स्कूल फंक्शन",
      ],
    },
    process: {
      en: [
        { title: "Tell us the event", text: "Date, place, expected crowd and the kind of programme. A phone call or WhatsApp is enough." },
        { title: "We plan the rig", text: "We pick speakers, subs, monitors and mixer for the venue size, and visit the site for big shows." },
        { title: "Setup and sound check", text: "Our team arrives early, sets up, and checks every mic and speaker before guests arrive." },
        { title: "Show and pack-down", text: "An operator mixes the whole programme and we pack down after the last song." },
      ],
      pa: [
        { title: "ਸਮਾਗਮ ਬਾਰੇ ਦੱਸੋ", text: "ਤਾਰੀਖ, ਜਗ੍ਹਾ, ਲੋਕਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਪ੍ਰੋਗਰਾਮ ਦੀ ਕਿਸਮ। ਫ਼ੋਨ ਜਾਂ ਵਟਸਐਪ ਕਾਫ਼ੀ ਹੈ।" },
        { title: "ਅਸੀਂ ਸੈੱਟਅੱਪ ਤਿਆਰ ਕਰਦੇ ਹਾਂ", text: "ਜਗ੍ਹਾ ਦੇ ਹਿਸਾਬ ਨਾਲ ਸਪੀਕਰ, ਸਬ, ਮਾਨੀਟਰ ਅਤੇ ਮਿਕਸਰ ਚੁਣਦੇ ਹਾਂ; ਵੱਡੇ ਸ਼ੋਅ ਲਈ ਜਗ੍ਹਾ ਦੇਖਣ ਆਉਂਦੇ ਹਾਂ।" },
        { title: "ਸੈੱਟਅੱਪ ਅਤੇ ਸਾਊਂਡ ਚੈੱਕ", text: "ਟੀਮ ਸਮੇਂ ਤੋਂ ਪਹਿਲਾਂ ਪਹੁੰਚਦੀ ਹੈ ਅਤੇ ਮਹਿਮਾਨਾਂ ਦੇ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਹਰ ਮਾਈਕ ਅਤੇ ਸਪੀਕਰ ਚੈੱਕ ਕਰਦੀ ਹੈ।" },
        { title: "ਸ਼ੋਅ ਅਤੇ ਸਮਾਨ ਸਮੇਟਣਾ", text: "ਓਪਰੇਟਰ ਪੂਰਾ ਪ੍ਰੋਗਰਾਮ ਮਿਕਸ ਕਰਦਾ ਹੈ ਅਤੇ ਆਖਰੀ ਗੀਤ ਤੋਂ ਬਾਅਦ ਅਸੀਂ ਸਮਾਨ ਸਮੇਟਦੇ ਹਾਂ।" },
      ],
      hi: [
        { title: "कार्यक्रम के बारे में बताएं", text: "तारीख, जगह, लोगों की संख्या और प्रोग्राम का प्रकार। फ़ोन या व्हाट्सएप काफ़ी है।" },
        { title: "हम सेटअप तैयार करते हैं", text: "जगह के हिसाब से स्पीकर, सब, मॉनिटर और मिक्सर चुनते हैं; बड़े शो के लिए जगह देखने आते हैं।" },
        { title: "सेटअप और साउंड चेक", text: "टीम समय से पहले पहुँचती है और मेहमानों के आने से पहले हर माइक और स्पीकर चेक करती है।" },
        { title: "शो और सामान समेटना", text: "ऑपरेटर पूरा प्रोग्राम मिक्स करता है और आखिरी गाने के बाद हम सामान समेटते हैं।" },
      ],
    },
    faq: {
      en: [
        { q: "Do you provide lights and a stage as well?", a: "We provide sound and light. Tell us what else you need for the stage and we will advise or arrange it." },
        { q: "What if the power goes out?", a: "Ask us about generator backup when you book. For outdoor and village functions we plan power with you in advance." },
      ],
      pa: [
        { q: "ਕੀ ਤੁਸੀਂ ਲਾਈਟਾਂ ਅਤੇ ਸਟੇਜ ਵੀ ਦਿੰਦੇ ਹੋ?", a: "ਅਸੀਂ ਸਾਊਂਡ ਅਤੇ ਲਾਈਟ ਦਿੰਦੇ ਹਾਂ। ਸਟੇਜ ਲਈ ਹੋਰ ਕੀ ਚਾਹੀਦਾ ਹੈ ਦੱਸੋ, ਅਸੀਂ ਸਲਾਹ ਦੇਵਾਂਗੇ ਜਾਂ ਪ੍ਰਬੰਧ ਕਰਾਂਗੇ।" },
        { q: "ਜੇ ਬਿਜਲੀ ਚਲੀ ਜਾਵੇ ਤਾਂ?", a: "ਬੁਕਿੰਗ ਵੇਲੇ ਜਨਰੇਟਰ ਬੈਕਅੱਪ ਬਾਰੇ ਪੁੱਛੋ। ਬਾਹਰ ਅਤੇ ਪਿੰਡ ਦੇ ਸਮਾਗਮਾਂ ਲਈ ਅਸੀਂ ਬਿਜਲੀ ਦਾ ਪ੍ਰਬੰਧ ਪਹਿਲਾਂ ਤੁਹਾਡੇ ਨਾਲ ਤੈਅ ਕਰਦੇ ਹਾਂ।" },
      ],
      hi: [
        { q: "क्या आप लाइट और स्टेज भी देते हैं?", a: "हम साउंड और लाइट देते हैं। स्टेज के लिए और क्या चाहिए बताएं, हम सलाह देंगे या इंतज़ाम करेंगे।" },
        { q: "अगर बिजली चली जाए तो?", a: "बुकिंग के समय जनरेटर बैकअप के बारे में पूछें। बाहर और गाँव के कार्यक्रमों के लिए हम बिजली का इंतज़ाम पहले आपके साथ तय करते हैं।" },
      ],
    },
  },

  retail: {
    idealFor: {
      en: [
        "DJs and sound companies building or upgrading a rig",
        "Gurdwaras, temples and schools buying their own system",
        "Musicians and bands who need mics, mixers and monitors",
        "Shops, banquet halls and hotels",
        "Anyone replacing a single speaker, amplifier or mic",
      ],
      pa: [
        "DJ ਅਤੇ ਸਾਊਂਡ ਕੰਪਨੀਆਂ ਜੋ ਨਵਾਂ ਸੈੱਟਅੱਪ ਬਣਾ ਜਾਂ ਵਧਾ ਰਹੀਆਂ ਹਨ",
        "ਗੁਰਦੁਆਰੇ, ਮੰਦਰ ਅਤੇ ਸਕੂਲ ਜੋ ਆਪਣਾ ਸਿਸਟਮ ਖਰੀਦਣਾ ਚਾਹੁੰਦੇ ਹਨ",
        "ਕਲਾਕਾਰ ਅਤੇ ਬੈਂਡ ਜਿਨ੍ਹਾਂ ਨੂੰ ਮਾਈਕ, ਮਿਕਸਰ ਅਤੇ ਮਾਨੀਟਰ ਚਾਹੀਦੇ ਹਨ",
        "ਦੁਕਾਨਾਂ, ਬੈਂਕੁਇਟ ਹਾਲ ਅਤੇ ਹੋਟਲ",
        "ਜਿਸਨੂੰ ਵੀ ਇੱਕ ਸਪੀਕਰ, ਐਂਪਲੀਫਾਇਰ ਜਾਂ ਮਾਈਕ ਬਦਲਣਾ ਹੋਵੇ",
      ],
      hi: [
        "DJ और साउंड कंपनियाँ जो नया सेटअप बना या बढ़ा रही हैं",
        "गुरुद्वारे, मंदिर और स्कूल जो अपना सिस्टम खरीदना चाहते हैं",
        "कलाकार और बैंड जिन्हें माइक, मिक्सर और मॉनिटर चाहिए",
        "दुकानें, बैंक्वेट हॉल और होटल",
        "जिसे भी एक स्पीकर, एम्पलीफायर या माइक बदलना हो",
      ],
    },
    process: {
      en: [
        { title: "Tell us what you need", text: "Call, WhatsApp or visit the shop in Khamanon. Tell us your budget and how you will use it." },
        { title: "Honest advice", text: "We suggest equipment that fits the job, not the most expensive box on the shelf." },
        { title: "Hear it before you buy", text: "Come to the shop and listen to speakers and mics side by side where possible." },
        { title: "Warranty and support", text: "Original products with the manufacturer's warranty, and we stay your contact after the sale." },
      ],
      pa: [
        { title: "ਆਪਣੀ ਲੋੜ ਦੱਸੋ", text: "ਕਾਲ, ਵਟਸਐਪ ਕਰੋ ਜਾਂ ਖਮਾਣੋਂ ਦੁਕਾਨ ਤੇ ਆਓ। ਬਜਟ ਅਤੇ ਵਰਤੋਂ ਬਾਰੇ ਦੱਸੋ।" },
        { title: "ਸੱਚੀ ਸਲਾਹ", text: "ਅਸੀਂ ਕੰਮ ਦੇ ਹਿਸਾਬ ਨਾਲ ਸਮਾਨ ਦੱਸਦੇ ਹਾਂ, ਸਭ ਤੋਂ ਮਹਿੰਗਾ ਨਹੀਂ।" },
        { title: "ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ ਸੁਣੋ", text: "ਦੁਕਾਨ ਤੇ ਆ ਕੇ ਜਿੱਥੇ ਹੋ ਸਕੇ ਸਪੀਕਰ ਅਤੇ ਮਾਈਕ ਨਾਲ-ਨਾਲ ਸੁਣੋ।" },
        { title: "ਵਾਰੰਟੀ ਅਤੇ ਸਹਾਇਤਾ", text: "ਕੰਪਨੀ ਦੀ ਵਾਰੰਟੀ ਨਾਲ ਅਸਲੀ ਸਮਾਨ, ਅਤੇ ਖਰੀਦ ਤੋਂ ਬਾਅਦ ਵੀ ਅਸੀਂ ਤੁਹਾਡੇ ਨਾਲ ਹਾਂ।" },
      ],
      hi: [
        { title: "अपनी ज़रूरत बताएं", text: "कॉल, व्हाट्सएप करें या खमाणों दुकान पर आएं। बजट और इस्तेमाल के बारे में बताएं।" },
        { title: "सच्ची सलाह", text: "हम काम के हिसाब से सामान बताते हैं, सबसे महंगा नहीं।" },
        { title: "खरीदने से पहले सुनें", text: "दुकान पर आकर जहाँ हो सके स्पीकर और माइक साथ-साथ सुनें।" },
        { title: "वारंटी और सहायता", text: "कंपनी की वारंटी के साथ असली सामान, और खरीद के बाद भी हम आपके साथ हैं।" },
      ],
    },
    faq: {
      en: [
        { q: "Do you deliver outside Khamanon?", a: "Yes. We deliver across Punjab and can ship further within India. Ask us for the delivery cost to your town." },
        { q: "Can I pay by UPI or bank transfer?", a: "Yes. We accept UPI, cash and bank transfer." },
      ],
      pa: [
        { q: "ਕੀ ਤੁਸੀਂ ਖਮਾਣੋਂ ਤੋਂ ਬਾਹਰ ਡਿਲੀਵਰੀ ਕਰਦੇ ਹੋ?", a: "ਹਾਂ। ਪੂਰੇ ਪੰਜਾਬ ਵਿੱਚ ਡਿਲੀਵਰੀ ਕਰਦੇ ਹਾਂ ਅਤੇ ਭਾਰਤ ਵਿੱਚ ਹੋਰ ਥਾਵਾਂ ਤੇ ਭੇਜ ਸਕਦੇ ਹਾਂ। ਆਪਣੇ ਸ਼ਹਿਰ ਦਾ ਖ਼ਰਚਾ ਪੁੱਛੋ।" },
        { q: "ਕੀ UPI ਜਾਂ ਬੈਂਕ ਟ੍ਰਾਂਸਫਰ ਨਾਲ ਪੈਸੇ ਦੇ ਸਕਦੇ ਹਾਂ?", a: "ਹਾਂ। UPI, ਨਕਦ ਅਤੇ ਬੈਂਕ ਟ੍ਰਾਂਸਫਰ ਸਭ ਚੱਲਦੇ ਹਨ।" },
      ],
      hi: [
        { q: "क्या आप खमाणों से बाहर डिलीवरी करते हैं?", a: "हाँ। पूरे पंजाब में डिलीवरी करते हैं और भारत में और जगहों पर भेज सकते हैं। अपने शहर का खर्च पूछें।" },
        { q: "क्या UPI या बैंक ट्रांसफर से भुगतान कर सकते हैं?", a: "हाँ। UPI, नकद और बैंक ट्रांसफर सब चलते हैं।" },
      ],
    },
  },

  installation: {
    idealFor: {
      en: [
        "Gurdwaras and temples (darbar hall, langar hall, outdoor horns)",
        "Schools and colleges (assembly, classrooms, auditoriums)",
        "Banquet halls, marriage palaces and hotels",
        "Bars, restaurants and cafes",
        "Offices, shops and showrooms",
      ],
      pa: [
        "ਗੁਰਦੁਆਰੇ ਅਤੇ ਮੰਦਰ (ਦਰਬਾਰ ਹਾਲ, ਲੰਗਰ ਹਾਲ, ਬਾਹਰਲੇ ਹਾਰਨ)",
        "ਸਕੂਲ ਅਤੇ ਕਾਲਜ (ਅਸੈਂਬਲੀ, ਕਲਾਸਾਂ, ਆਡੀਟੋਰੀਅਮ)",
        "ਬੈਂਕੁਇਟ ਹਾਲ, ਮੈਰਿਜ ਪੈਲੇਸ ਅਤੇ ਹੋਟਲ",
        "ਬਾਰ, ਰੈਸਟੋਰੈਂਟ ਅਤੇ ਕੈਫ਼ੇ",
        "ਦਫ਼ਤਰ, ਦੁਕਾਨਾਂ ਅਤੇ ਸ਼ੋਅਰੂਮ",
      ],
      hi: [
        "गुरुद्वारे और मंदिर (दरबार हॉल, लंगर हॉल, बाहर के हॉर्न)",
        "स्कूल और कॉलेज (असेंबली, क्लासरूम, ऑडिटोरियम)",
        "बैंक्वेट हॉल, मैरिज पैलेस और होटल",
        "बार, रेस्टोरेंट और कैफ़े",
        "ऑफ़िस, दुकानें और शोरूम",
      ],
    },
    process: {
      en: [
        { title: "Site visit", text: "We come and see the space, its size and echo, where people sit and where power is." },
        { title: "Plan and quotation", text: "You get a clear plan: which speakers go where, amplifier and mixer, cabling and price." },
        { title: "Installation", text: "Clean wiring, safe mounting and tidy racks, done with as little disruption as possible." },
        { title: "Training and after-care", text: "We tune the system, show your staff how to use it, and are a phone call away afterwards." },
      ],
      pa: [
        { title: "ਜਗ੍ਹਾ ਦੇਖਣਾ", text: "ਅਸੀਂ ਆ ਕੇ ਜਗ੍ਹਾ, ਉਸਦਾ ਆਕਾਰ ਅਤੇ ਗੂੰਜ, ਬੈਠਣ ਦੀ ਥਾਂ ਅਤੇ ਬਿਜਲੀ ਦੇਖਦੇ ਹਾਂ।" },
        { title: "ਯੋਜਨਾ ਅਤੇ ਕੁਟੇਸ਼ਨ", text: "ਸਾਫ਼ ਯੋਜਨਾ ਮਿਲਦੀ ਹੈ: ਕਿਹੜਾ ਸਪੀਕਰ ਕਿੱਥੇ, ਐਂਪਲੀਫਾਇਰ, ਮਿਕਸਰ, ਤਾਰਾਂ ਅਤੇ ਭਾਅ।" },
        { title: "ਇੰਸਟਾਲੇਸ਼ਨ", text: "ਸਾਫ਼ ਵਾਇਰਿੰਗ, ਸੁਰੱਖਿਅਤ ਫਿਟਿੰਗ ਅਤੇ ਸੁਥਰਾ ਰੈਕ, ਘੱਟ ਤੋਂ ਘੱਟ ਰੁਕਾਵਟ ਨਾਲ।" },
        { title: "ਸਿਖਲਾਈ ਅਤੇ ਬਾਅਦ ਦੀ ਸੇਵਾ", text: "ਸਿਸਟਮ ਸੈੱਟ ਕਰਕੇ ਤੁਹਾਡੇ ਸਟਾਫ਼ ਨੂੰ ਚਲਾਉਣਾ ਸਿਖਾਉਂਦੇ ਹਾਂ, ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਇੱਕ ਫ਼ੋਨ ਦੀ ਦੂਰੀ ਤੇ ਹਾਂ।" },
      ],
      hi: [
        { title: "जगह देखना", text: "हम आकर जगह, उसका आकार और गूंज, बैठने की जगह और बिजली देखते हैं।" },
        { title: "योजना और कोटेशन", text: "साफ़ योजना मिलती है: कौन सा स्पीकर कहाँ, एम्पलीफायर, मिक्सर, तार और दाम।" },
        { title: "इंस्टॉलेशन", text: "साफ़ वायरिंग, सुरक्षित फिटिंग और सुथरा रैक, कम से कम रुकावट के साथ।" },
        { title: "ट्रेनिंग और बाद की सेवा", text: "सिस्टम सेट करके आपके स्टाफ़ को चलाना सिखाते हैं, और बाद में एक फ़ोन की दूरी पर हैं।" },
      ],
    },
    faq: {
      en: [
        { q: "Is the site visit free?", a: "Call us to arrange a visit. Nearby we usually come at no charge; for far locations we will tell you upfront." },
        { q: "Can you upgrade our existing system?", a: "Yes. We check what you have, reuse what still works well and replace only what needs replacing." },
      ],
      pa: [
        { q: "ਕੀ ਜਗ੍ਹਾ ਦੇਖਣ ਦਾ ਕੋਈ ਖ਼ਰਚਾ ਹੈ?", a: "ਵਿਜ਼ਿਟ ਲਈ ਕਾਲ ਕਰੋ। ਨੇੜੇ ਆਮ ਤੌਰ ਤੇ ਕੋਈ ਖ਼ਰਚਾ ਨਹੀਂ; ਦੂਰ ਲਈ ਪਹਿਲਾਂ ਹੀ ਦੱਸ ਦਿੰਦੇ ਹਾਂ।" },
        { q: "ਕੀ ਤੁਸੀਂ ਸਾਡਾ ਪੁਰਾਣਾ ਸਿਸਟਮ ਅਪਗ੍ਰੇਡ ਕਰ ਸਕਦੇ ਹੋ?", a: "ਹਾਂ। ਜੋ ਹੈ ਉਹ ਚੈੱਕ ਕਰਦੇ ਹਾਂ, ਜੋ ਠੀਕ ਚੱਲਦਾ ਹੈ ਉਹ ਰੱਖਦੇ ਹਾਂ ਅਤੇ ਸਿਰਫ਼ ਲੋੜੀਂਦਾ ਹੀ ਬਦਲਦੇ ਹਾਂ।" },
      ],
      hi: [
        { q: "क्या जगह देखने का कोई खर्च है?", a: "विज़िट के लिए कॉल करें। पास में आमतौर पर कोई खर्च नहीं; दूर के लिए पहले ही बता देते हैं।" },
        { q: "क्या आप हमारा पुराना सिस्टम अपग्रेड कर सकते हैं?", a: "हाँ। जो है उसे चेक करते हैं, जो ठीक चलता है उसे रखते हैं और सिर्फ़ ज़रूरी चीज़ बदलते हैं।" },
      ],
    },
  },

  "repair-service": {
    idealFor: {
      en: [
        "Power amplifiers that cut out, hum or have no output",
        "Mixers with noisy channels, faders or dead inputs",
        "Speakers with blown drivers or torn cones",
        "Wireless mics with drop-outs or range problems",
        "Seasonal servicing before the wedding season",
      ],
      pa: [
        "ਐਂਪਲੀਫਾਇਰ ਜੋ ਬੰਦ ਹੋ ਜਾਂਦੇ, ਗੂੰਜਦੇ ਜਾਂ ਆਵਾਜ਼ ਨਹੀਂ ਦਿੰਦੇ",
        "ਮਿਕਸਰ ਜਿਨ੍ਹਾਂ ਦੇ ਚੈਨਲ ਸ਼ੋਰ ਕਰਦੇ ਜਾਂ ਇਨਪੁੱਟ ਬੰਦ ਹਨ",
        "ਸਪੀਕਰ ਜਿਨ੍ਹਾਂ ਦਾ ਡਰਾਈਵਰ ਸੜ ਗਿਆ ਜਾਂ ਕੋਨ ਫਟ ਗਈ",
        "ਵਾਇਰਲੈੱਸ ਮਾਈਕ ਜਿਨ੍ਹਾਂ ਦੀ ਆਵਾਜ਼ ਟੁੱਟਦੀ ਹੈ",
        "ਵਿਆਹਾਂ ਦੇ ਸੀਜ਼ਨ ਤੋਂ ਪਹਿਲਾਂ ਸਰਵਿਸ",
      ],
      hi: [
        "एम्पलीफायर जो बंद हो जाते, गूंजते या आवाज़ नहीं देते",
        "मिक्सर जिनके चैनल शोर करते या इनपुट बंद हैं",
        "स्पीकर जिनका ड्राइवर जल गया या कोन फट गई",
        "वायरलेस माइक जिनकी आवाज़ टूटती है",
        "शादी के सीज़न से पहले सर्विस",
      ],
    },
    process: {
      en: [
        { title: "Describe the fault", text: "Call or WhatsApp us with the model and what is happening. A short video helps." },
        { title: "Bring it in", text: "Drop the unit at the shop in Khamanon. For heavy or installed systems, ask about a visit." },
        { title: "Diagnosis and estimate", text: "We find the fault and tell you the cost before any work starts, and whether it is worth repairing." },
        { title: "Repair and test", text: "We repair it, test it under load and hand it back ready for the next show." },
      ],
      pa: [
        { title: "ਖ਼ਰਾਬੀ ਦੱਸੋ", text: "ਮਾਡਲ ਅਤੇ ਸਮੱਸਿਆ ਬਾਰੇ ਕਾਲ ਜਾਂ ਵਟਸਐਪ ਕਰੋ। ਛੋਟੀ ਵੀਡੀਓ ਮਦਦ ਕਰਦੀ ਹੈ।" },
        { title: "ਸਮਾਨ ਲੈ ਆਓ", text: "ਖਮਾਣੋਂ ਦੁਕਾਨ ਤੇ ਛੱਡ ਜਾਓ। ਭਾਰੀ ਜਾਂ ਲੱਗੇ ਸਿਸਟਮ ਲਈ ਵਿਜ਼ਿਟ ਬਾਰੇ ਪੁੱਛੋ।" },
        { title: "ਜਾਂਚ ਅਤੇ ਅੰਦਾਜ਼ਾ", text: "ਖ਼ਰਾਬੀ ਲੱਭ ਕੇ ਕੰਮ ਤੋਂ ਪਹਿਲਾਂ ਖ਼ਰਚਾ ਦੱਸਦੇ ਹਾਂ, ਅਤੇ ਇਹ ਵੀ ਕਿ ਠੀਕ ਕਰਵਾਉਣਾ ਫ਼ਾਇਦੇਮੰਦ ਹੈ ਜਾਂ ਨਹੀਂ।" },
        { title: "ਮੁਰੰਮਤ ਅਤੇ ਟੈਸਟ", text: "ਠੀਕ ਕਰਕੇ ਪੂਰੇ ਲੋਡ ਤੇ ਟੈਸਟ ਕਰਦੇ ਹਾਂ ਅਤੇ ਅਗਲੇ ਸ਼ੋਅ ਲਈ ਤਿਆਰ ਵਾਪਸ ਦਿੰਦੇ ਹਾਂ।" },
      ],
      hi: [
        { title: "खराबी बताएं", text: "मॉडल और समस्या के बारे में कॉल या व्हाट्सएप करें। छोटी वीडियो मदद करती है।" },
        { title: "सामान ले आएं", text: "खमाणों दुकान पर छोड़ जाएं। भारी या लगे हुए सिस्टम के लिए विज़िट के बारे में पूछें।" },
        { title: "जाँच और अनुमान", text: "खराबी ढूंढ कर काम से पहले खर्च बताते हैं, और यह भी कि ठीक करवाना फ़ायदेमंद है या नहीं।" },
        { title: "मरम्मत और टेस्ट", text: "ठीक करके पूरे लोड पर टेस्ट करते हैं और अगले शो के लिए तैयार वापस देते हैं।" },
      ],
    },
    faq: {
      en: [
        { q: "Do you repair brands you do not sell?", a: "Usually yes. Tell us the brand and model and we will say whether parts are available." },
        { q: "How long does a repair take?", a: "Simple repairs are often done within a few days. If parts must be ordered we tell you the expected time first." },
      ],
      pa: [
        { q: "ਕੀ ਤੁਸੀਂ ਉਹ ਬ੍ਰਾਂਡ ਵੀ ਠੀਕ ਕਰਦੇ ਹੋ ਜੋ ਤੁਸੀਂ ਨਹੀਂ ਵੇਚਦੇ?", a: "ਆਮ ਤੌਰ ਤੇ ਹਾਂ। ਬ੍ਰਾਂਡ ਅਤੇ ਮਾਡਲ ਦੱਸੋ, ਅਸੀਂ ਦੱਸਾਂਗੇ ਕਿ ਪਾਰਟਸ ਮਿਲਦੇ ਹਨ ਜਾਂ ਨਹੀਂ।" },
        { q: "ਮੁਰੰਮਤ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?", a: "ਸਧਾਰਨ ਕੰਮ ਅਕਸਰ ਕੁਝ ਦਿਨਾਂ ਵਿੱਚ ਹੋ ਜਾਂਦਾ ਹੈ। ਪਾਰਟਸ ਮੰਗਵਾਉਣੇ ਪੈਣ ਤਾਂ ਪਹਿਲਾਂ ਸਮਾਂ ਦੱਸ ਦਿੰਦੇ ਹਾਂ।" },
      ],
      hi: [
        { q: "क्या आप वो ब्रांड भी ठीक करते हैं जो आप नहीं बेचते?", a: "आमतौर पर हाँ। ब्रांड और मॉडल बताएं, हम बताएंगे कि पार्ट्स मिलते हैं या नहीं।" },
        { q: "मरम्मत में कितना समय लगता है?", a: "साधारण काम अक्सर कुछ दिनों में हो जाता है। पार्ट्स मंगवाने पड़ें तो पहले समय बता देते हैं।" },
      ],
    },
  },

  manufacturing: {
    idealFor: {
      en: [
        "Sound companies that want their own branded cabinets",
        "Line array, top and bass boxes built for Punjabi stages",
        "Stage monitors and side-fills",
        "Flight cases and racks for touring gear",
        "One-off builds to fit a specific space or budget",
      ],
      pa: [
        "ਸਾਊਂਡ ਕੰਪਨੀਆਂ ਜੋ ਆਪਣੇ ਨਾਮ ਦੇ ਕੈਬਿਨੇਟ ਚਾਹੁੰਦੀਆਂ ਹਨ",
        "ਪੰਜਾਬੀ ਸਟੇਜਾਂ ਲਈ ਬਣੇ ਲਾਈਨ ਐਰੇ, ਟਾਪ ਅਤੇ ਬੇਸ ਬਾਕਸ",
        "ਸਟੇਜ ਮਾਨੀਟਰ ਅਤੇ ਸਾਈਡ-ਫਿਲ",
        "ਟੂਰਿੰਗ ਸਮਾਨ ਲਈ ਫਲਾਈਟ ਕੇਸ ਅਤੇ ਰੈਕ",
        "ਖ਼ਾਸ ਜਗ੍ਹਾ ਜਾਂ ਬਜਟ ਲਈ ਇੱਕ-ਵਾਰ ਦਾ ਬਣਾਇਆ ਸਮਾਨ",
      ],
      hi: [
        "साउंड कंपनियाँ जो अपने नाम के कैबिनेट चाहती हैं",
        "पंजाबी स्टेज के लिए बने लाइन ऐरे, टॉप और बेस बॉक्स",
        "स्टेज मॉनिटर और साइड-फिल",
        "टूरिंग सामान के लिए फ्लाइट केस और रैक",
        "ख़ास जगह या बजट के लिए एक बार का बनाया सामान",
      ],
    },
    process: {
      en: [
        { title: "Your specification", text: "Tell us what the box must do, the drivers you want, the size and the finish." },
        { title: "Design and quote", text: "We propose the design and materials and give you a price and delivery time." },
        { title: "Built in our workshop", text: "Cut, braced, finished and wired by our own team, not outsourced." },
        { title: "Tuned and tested", text: "Every cabinet is tested before it leaves, and we stay available for service." },
      ],
      pa: [
        { title: "ਤੁਹਾਡੀ ਲੋੜ", text: "ਦੱਸੋ ਬਾਕਸ ਨੇ ਕੀ ਕਰਨਾ ਹੈ, ਕਿਹੜੇ ਡਰਾਈਵਰ, ਆਕਾਰ ਅਤੇ ਫਿਨਿਸ਼ ਚਾਹੀਦੀ ਹੈ।" },
        { title: "ਡਿਜ਼ਾਈਨ ਅਤੇ ਭਾਅ", text: "ਅਸੀਂ ਡਿਜ਼ਾਈਨ ਅਤੇ ਸਮੱਗਰੀ ਦੱਸਦੇ ਹਾਂ, ਨਾਲ ਹੀ ਭਾਅ ਅਤੇ ਤਿਆਰ ਹੋਣ ਦਾ ਸਮਾਂ।" },
        { title: "ਸਾਡੀ ਵਰਕਸ਼ਾਪ ਵਿੱਚ ਬਣਦਾ ਹੈ", text: "ਕਟਾਈ, ਮਜ਼ਬੂਤੀ, ਫਿਨਿਸ਼ ਅਤੇ ਵਾਇਰਿੰਗ ਸਾਡੀ ਆਪਣੀ ਟੀਮ ਕਰਦੀ ਹੈ, ਬਾਹਰੋਂ ਨਹੀਂ।" },
        { title: "ਟਿਊਨ ਅਤੇ ਟੈਸਟ", text: "ਹਰ ਕੈਬਿਨੇਟ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਟੈਸਟ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਸਰਵਿਸ ਲਈ ਅਸੀਂ ਹਮੇਸ਼ਾ ਹਾਜ਼ਰ ਹਾਂ।" },
      ],
      hi: [
        { title: "आपकी ज़रूरत", text: "बताएं बॉक्स को क्या करना है, कौन से ड्राइवर, आकार और फिनिश चाहिए।" },
        { title: "डिज़ाइन और दाम", text: "हम डिज़ाइन और सामग्री बताते हैं, साथ ही दाम और तैयार होने का समय।" },
        { title: "हमारी वर्कशॉप में बनता है", text: "कटाई, मज़बूती, फिनिश और वायरिंग हमारी अपनी टीम करती है, बाहर से नहीं।" },
        { title: "ट्यून और टेस्ट", text: "हर कैबिनेट भेजने से पहले टेस्ट होता है, और सर्विस के लिए हम हमेशा हाज़िर हैं।" },
      ],
    },
    faq: {
      en: [
        { q: "Can I supply my own speakers and drivers?", a: "Yes. We can build around drivers you already own, or supply them for you." },
        { q: "Can you put our company name on the boxes?", a: "Yes. Ask us about branding and finish options when you order." },
      ],
      pa: [
        { q: "ਕੀ ਮੈਂ ਆਪਣੇ ਸਪੀਕਰ ਅਤੇ ਡਰਾਈਵਰ ਦੇ ਸਕਦਾ ਹਾਂ?", a: "ਹਾਂ। ਤੁਹਾਡੇ ਆਪਣੇ ਡਰਾਈਵਰਾਂ ਦੇ ਹਿਸਾਬ ਨਾਲ ਬਣਾ ਸਕਦੇ ਹਾਂ, ਜਾਂ ਅਸੀਂ ਦੇ ਸਕਦੇ ਹਾਂ।" },
        { q: "ਕੀ ਬਾਕਸਾਂ ਉੱਤੇ ਸਾਡੀ ਕੰਪਨੀ ਦਾ ਨਾਮ ਲੱਗ ਸਕਦਾ ਹੈ?", a: "ਹਾਂ। ਆਰਡਰ ਵੇਲੇ ਨਾਮ ਅਤੇ ਫਿਨਿਸ਼ ਬਾਰੇ ਪੁੱਛੋ।" },
      ],
      hi: [
        { q: "क्या मैं अपने स्पीकर और ड्राइवर दे सकता हूँ?", a: "हाँ। आपके अपने ड्राइवरों के हिसाब से बना सकते हैं, या हम दे सकते हैं।" },
        { q: "क्या बॉक्स पर हमारी कंपनी का नाम लग सकता है?", a: "हाँ। ऑर्डर के समय नाम और फिनिश के बारे में पूछें।" },
      ],
    },
  },

  rental: {
    idealFor: {
      en: [
        "Family functions at home or in the village",
        "Sound companies that need extra gear for a big date",
        "Schools, colleges and clubs with a one-day event",
        "Trying a system before buying it",
        "Seasonal hire for the wedding months",
      ],
      pa: [
        "ਘਰ ਜਾਂ ਪਿੰਡ ਵਿੱਚ ਪਰਿਵਾਰਕ ਸਮਾਗਮ",
        "ਸਾਊਂਡ ਕੰਪਨੀਆਂ ਜਿਨ੍ਹਾਂ ਨੂੰ ਵੱਡੀ ਤਾਰੀਖ ਲਈ ਵਾਧੂ ਸਮਾਨ ਚਾਹੀਦਾ ਹੈ",
        "ਇੱਕ ਦਿਨ ਦੇ ਸਮਾਗਮ ਵਾਲੇ ਸਕੂਲ, ਕਾਲਜ ਅਤੇ ਕਲੱਬ",
        "ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ ਸਿਸਟਮ ਅਜ਼ਮਾਉਣਾ",
        "ਵਿਆਹਾਂ ਦੇ ਮਹੀਨਿਆਂ ਲਈ ਸੀਜ਼ਨ ਭਰ ਦਾ ਕਿਰਾਇਆ",
      ],
      hi: [
        "घर या गाँव में पारिवारिक कार्यक्रम",
        "साउंड कंपनियाँ जिन्हें बड़ी तारीख के लिए अतिरिक्त सामान चाहिए",
        "एक दिन के कार्यक्रम वाले स्कूल, कॉलेज और क्लब",
        "खरीदने से पहले सिस्टम आज़माना",
        "शादी के महीनों के लिए सीज़न भर का किराया",
      ],
    },
    process: {
      en: [
        { title: "Share date and needs", text: "Tell us the date, the place and roughly how many people." },
        { title: "Get a quote", text: "We suggest the right package and give you a clear price for the days you need." },
        { title: "Delivery and setup", text: "We deliver, set up and check everything works before handing over." },
        { title: "Pickup", text: "We collect the equipment after the event. No need to bring anything back." },
      ],
      pa: [
        { title: "ਤਾਰੀਖ ਅਤੇ ਲੋੜ ਦੱਸੋ", text: "ਤਾਰੀਖ, ਜਗ੍ਹਾ ਅਤੇ ਲਗਭਗ ਕਿੰਨੇ ਲੋਕ ਹੋਣਗੇ ਦੱਸੋ।" },
        { title: "ਭਾਅ ਲਓ", text: "ਅਸੀਂ ਠੀਕ ਪੈਕੇਜ ਦੱਸਦੇ ਹਾਂ ਅਤੇ ਲੋੜੀਂਦੇ ਦਿਨਾਂ ਦਾ ਸਾਫ਼ ਭਾਅ ਦਿੰਦੇ ਹਾਂ।" },
        { title: "ਡਿਲੀਵਰੀ ਅਤੇ ਸੈੱਟਅੱਪ", text: "ਅਸੀਂ ਪਹੁੰਚਾਉਂਦੇ, ਲਗਾਉਂਦੇ ਅਤੇ ਸਭ ਕੁਝ ਚੈੱਕ ਕਰਕੇ ਸੌਂਪਦੇ ਹਾਂ।" },
        { title: "ਵਾਪਸੀ", text: "ਸਮਾਗਮ ਤੋਂ ਬਾਅਦ ਅਸੀਂ ਸਮਾਨ ਲੈ ਜਾਂਦੇ ਹਾਂ। ਤੁਹਾਨੂੰ ਕੁਝ ਵਾਪਸ ਨਹੀਂ ਲਿਆਉਣਾ ਪੈਂਦਾ।" },
      ],
      hi: [
        { title: "तारीख और ज़रूरत बताएं", text: "तारीख, जगह और लगभग कितने लोग होंगे बताएं।" },
        { title: "दाम लें", text: "हम सही पैकेज बताते हैं और ज़रूरी दिनों का साफ़ दाम देते हैं।" },
        { title: "डिलीवरी और सेटअप", text: "हम पहुँचाते, लगाते और सब कुछ चेक करके सौंपते हैं।" },
        { title: "वापसी", text: "कार्यक्रम के बाद हम सामान ले जाते हैं। आपको कुछ वापस नहीं लाना पड़ता।" },
      ],
    },
    faq: {
      en: [
        { q: "Is an operator included?", a: "For most rentals, yes. If you only want the equipment without an operator, tell us and we will quote that." },
        { q: "Do you take a deposit?", a: "For some equipment we ask for a booking amount to hold your date. We tell you when we quote." },
      ],
      pa: [
        { q: "ਕੀ ਓਪਰੇਟਰ ਸ਼ਾਮਲ ਹੈ?", a: "ਜ਼ਿਆਦਾਤਰ ਕਿਰਾਏ ਵਿੱਚ ਹਾਂ। ਜੇ ਸਿਰਫ਼ ਸਮਾਨ ਚਾਹੀਦਾ ਹੈ ਤਾਂ ਦੱਸੋ, ਉਸਦਾ ਭਾਅ ਦੇਵਾਂਗੇ।" },
        { q: "ਕੀ ਤੁਸੀਂ ਐਡਵਾਂਸ ਲੈਂਦੇ ਹੋ?", a: "ਕੁਝ ਸਮਾਨ ਲਈ ਤਾਰੀਖ ਪੱਕੀ ਕਰਨ ਲਈ ਬੁਕਿੰਗ ਰਕਮ ਲੈਂਦੇ ਹਾਂ। ਭਾਅ ਦੱਸਣ ਵੇਲੇ ਦੱਸ ਦਿੰਦੇ ਹਾਂ।" },
      ],
      hi: [
        { q: "क्या ऑपरेटर शामिल है?", a: "ज़्यादातर किराये में हाँ। अगर सिर्फ़ सामान चाहिए तो बताएं, उसका दाम देंगे।" },
        { q: "क्या आप एडवांस लेते हैं?", a: "कुछ सामान के लिए तारीख पक्की करने के लिए बुकिंग राशि लेते हैं। दाम बताते समय बता देते हैं।" },
      ],
    },
  },
};

export function serviceDetail(slug: string, locale: Locale) {
  const detail = serviceDetails[slug];
  if (!detail) return null;
  return {
    idealFor: detail.idealFor[locale],
    process: detail.process[locale],
    faq: detail.faq[locale],
  };
}

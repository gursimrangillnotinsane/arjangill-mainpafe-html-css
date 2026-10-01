import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import { alternatesFor, getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

type Copy = {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

const copy: Record<Locale, Copy> = {
  en: {
    title: "Privacy notice",
    updated: "Last updated: 2026",
    intro:
      "Arjan Gill Sounds and Light collects a small amount of personal information when you submit an enquiry through this website. This notice explains what we collect and why.",
    sections: [
      {
        heading: "What we collect",
        body: "When you submit the enquiry form we collect your name, phone number, and anything you choose to add such as event date, village or city, preferred call time and a note. We do not use cookies for advertising.",
      },
      {
        heading: "Why we collect it",
        body: "We use this information only to contact you about your enquiry, to quote for equipment or a live sound booking, and to follow up on your request.",
      },
      {
        heading: "Who we share it with",
        body: "We do not sell your information. It is stored in our own systems and shared only with the people who handle your enquiry. If a notification service is used to alert our team, the details are passed to that provider solely to deliver the alert.",
      },
      {
        heading: "How long we keep it",
        body: "Enquiry records are kept while we may need to serve you and for our business records. You can ask us to delete your details at any time.",
      },
      {
        heading: "Your choices",
        body: "You can ask to see, correct or delete the information we hold about you, and you can withdraw your consent to be contacted. Call or email us and we will act on your request.",
      },
      {
        heading: "Contact",
        body: `For any privacy request, contact ${site.contacts[0].name} at ${site.contacts[0].phone} or email ${site.email}.`,
      },
    ],
  },
  pa: {
    title: "ਪਰਾਈਵੇਸੀ ਨੋਟਿਸ",
    updated: "ਆਖਰੀ ਅੱਪਡੇਟ: 2026",
    intro:
      "ਅਰਜਨ ਗਿੱਲ ਸਾਊਂਡਸ ਐਂਡ ਲਾਈਟ ਇਸ ਵੈੱਬਸਾਈਟ ਰਾਹੀਂ ਪੁੱਛਗਿੱਛ ਭੇਜਣ ਵੇਲੇ ਥੋੜ੍ਹੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਇਕੱਠੀ ਕਰਦੀ ਹੈ। ਇਹ ਨੋਟਿਸ ਦੱਸਦਾ ਹੈ ਕਿ ਅਸੀਂ ਕੀ ਇਕੱਠਾ ਕਰਦੇ ਹਾਂ ਅਤੇ ਕਿਉਂ।",
    sections: [
      {
        heading: "ਅਸੀਂ ਕੀ ਇਕੱਠਾ ਕਰਦੇ ਹਾਂ",
        body: "ਫ਼ਾਰਮ ਭੇਜਣ ਵੇਲੇ ਅਸੀਂ ਤੁਹਾਡਾ ਨਾਮ, ਫ਼ੋਨ ਨੰਬਰ ਅਤੇ ਤੁਹਾਡੀ ਦਿੱਤੀ ਹੋਰ ਜਾਣਕਾਰੀ (ਸਮਾਗਮ ਦੀ ਤਾਰੀਖ, ਪਿੰਡ ਜਾਂ ਸ਼ਹਿਰ, ਕਾਲ ਦਾ ਸਮਾਂ, ਨੋਟ) ਲੈਂਦੇ ਹਾਂ। ਅਸੀਂ ਇਸ਼ਤਿਹਾਰਾਂ ਲਈ ਕੂਕੀਜ਼ ਨਹੀਂ ਵਰਤਦੇ।",
      },
      {
        heading: "ਇਹ ਕਿਉਂ ਲੈਂਦੇ ਹਾਂ",
        body: "ਇਹ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਬਾਰੇ ਸੰਪਰਕ ਕਰਨ, ਸਾਮਾਨ ਜਾਂ ਲਾਈਵ ਸਾਊਂਡ ਦਾ ਭਾਅ ਦੱਸਣ ਅਤੇ ਤੁਹਾਡੀ ਬੇਨਤੀ ਦਾ ਜਵਾਬ ਦੇਣ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।",
      },
      {
        heading: "ਕਿਸ ਨਾਲ ਸਾਂਝਾ ਕਰਦੇ ਹਾਂ",
        body: "ਅਸੀਂ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਵੇਚਦੇ। ਇਹ ਸਾਡੇ ਹੀ ਸਿਸਟਮ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ ਅਤੇ ਸਿਰਫ਼ ਉਹਨਾਂ ਲੋਕਾਂ ਨਾਲ ਸਾਂਝੀ ਹੁੰਦੀ ਹੈ ਜੋ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਸੰਭਾਲਦੇ ਹਨ।",
      },
      {
        heading: "ਕਿੰਨਾ ਚਿਰ ਰੱਖਦੇ ਹਾਂ",
        body: "ਪੁੱਛਗਿੱਛ ਦਾ ਰਿਕਾਰਡ ਉਦੋਂ ਤੱਕ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ ਜਿੰਨਾ ਸੇਵਾ ਲਈ ਲੋੜੀਂਦਾ ਹੋਵੇ। ਤੁਸੀਂ ਕਦੇ ਵੀ ਆਪਣੀ ਜਾਣਕਾਰੀ ਮਿਟਾਉਣ ਲਈ ਕਹਿ ਸਕਦੇ ਹੋ।",
      },
      {
        heading: "ਤੁਹਾਡੇ ਹੱਕ",
        body: "ਤੁਸੀਂ ਸਾਡੇ ਕੋਲ ਰੱਖੀ ਜਾਣਕਾਰੀ ਵੇਖਣ, ਸੋਧਣ ਜਾਂ ਮਿਟਾਉਣ ਲਈ ਕਹਿ ਸਕਦੇ ਹੋ। ਕਾਲ ਕਰੋ ਜਾਂ ਈਮੇਲ ਭੇਜੋ, ਅਸੀਂ ਤੁਹਾਡੀ ਬੇਨਤੀ ਤੇ ਕਾਰਵਾਈ ਕਰਾਂਗੇ।",
      },
      {
        heading: "ਸੰਪਰਕ",
        body: `ਪਰਾਈਵੇਸੀ ਬਾਰੇ ਕਿਸੇ ਵੀ ਬੇਨਤੀ ਲਈ ${site.contacts[0].name} ਨਾਲ ${site.contacts[0].phone} ਤੇ ਕਾਲ ਕਰੋ ਜਾਂ ${site.email} ਤੇ ਈਮੇਲ ਭੇਜੋ।`,
      },
    ],
  },
  hi: {
    title: "प्राइवेसी नोटिस",
    updated: "अंतिम अपडेट: 2026",
    intro:
      "अरजन गिल साउंड्स एंड लाइट इस वेबसाइट से पूछताछ भेजने पर थोड़ी व्यक्तिगत जानकारी एकत्र करता है। यह नोटिस बताता है कि हम क्या और क्यों एकत्र करते हैं।",
    sections: [
      {
        heading: "हम क्या एकत्र करते हैं",
        body: "फॉर्म भेजने पर हम आपका नाम, फोन नंबर और आपकी दी गई अन्य जानकारी (कार्यक्रम की तारीख, गांव या शहर, कॉल का समय, नोट) लेते हैं। हम विज्ञापन के लिए कुकीज़ नहीं उपयोग करते।",
      },
      {
        heading: "यह क्यों लेते हैं",
        body: "यह जानकारी केवल आपकी पूछताछ पर संपर्क करने, सामान या लाइव साउंड का दाम बताने और आपके अनुरोध का जवाब देने के लिए उपयोग होती है।",
      },
      {
        heading: "किसके साथ साझा करते हैं",
        body: "हम आपकी जानकारी नहीं बेचते। यह हमारे ही सिस्टम में रहती है और केवल उन्हीं लोगों के साथ साझा होती है जो आपकी पूछताछ संभालते हैं।",
      },
      {
        heading: "कितने समय तक रखते हैं",
        body: "पूछताछ का रिकॉर्ड उतने समय तक रखा जाता है जितना सेवा के लिए आवश्यक हो। आप कभी भी अपनी जानकारी हटाने के लिए कह सकते हैं।",
      },
      {
        heading: "आपके विकल्प",
        body: "आप हमारे पास रखी जानकारी देखने, सुधारने या हटाने के लिए कह सकते हैं। कॉल करें या ईमेल भेजें, हम आपके अनुरोध पर कार्रवाई करेंगे।",
      },
      {
        heading: "संपर्क",
        body: `प्राइवेसी से जुड़े किसी भी अनुरोध के लिए ${site.contacts[0].name} को ${site.contacts[0].phone} पर कॉल करें या ${site.email} पर ईमेल भेजें।`,
      },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : "en";
  return {
    title: copy[safe].title,
    description: copy[safe].intro,
    alternates: {
      canonical: `/${safe}/privacy`,
      languages: alternatesFor("/privacy"),
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const t = getDictionary(locale);
  const c = copy[locale];

  return (
    <>
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.blog}
        title={c.title}
        description={c.updated}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: c.title }]}
        actions={null}
        size="md"
      />
      <div className="band-white section">
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-fg">{c.intro}</p>

          <div className="mt-10 space-y-8">
            {c.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-bold text-fg">{section.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-fg">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

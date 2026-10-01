import { Clock, Download, Mail, MapPin, MessageCircle, Navigation, PhoneCall } from "lucide-react";
import OpeningStatus from "@/components/OpeningStatus";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SmartImage from "@/components/SmartImage";
import type { Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { people, vcardPath } from "@/lib/vcard";
import { directionsUrl, mapsUrl, site, team, upiQr } from "@/lib/site";

export default function Contact({
  t,
  headless = false,
}: {
  t: Dictionary;
  /** Omit the section title when the page hero already shows it. */
  headless?: boolean;
}) {
  const contacts = team.filter((member) => member.phoneRaw);
  const roles: Record<string, string> = {
    "+919855327591": t.team.equipmentInquiry,
    "+919417538691": t.team.liveSoundBooking,
  };

  return (
    <section id="contact" className="band-grey section scroll-mt-20">
      <div className="container-x">
        {headless ? null : (
          <SectionTitle
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            description={t.contact.subtitle}
          />
        )}

        <Reveal className={`${headless ? "" : "mt-12 "}overflow-hidden rounded-3xl border border-line`}>
          <iframe
            title={`${site.fullName} location`}
            src={site.address.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[22rem] w-full"
          />
        </Reveal>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-card p-6 sm:flex-row">
          <p className="flex items-start gap-3 text-lg font-semibold text-fg">
            <MapPin className="mt-1 h-6 w-6 shrink-0 text-brand-600" aria-hidden />
            <span>
              {site.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary w-full sm:w-auto"
          >
            <Navigation className="h-5 w-5" aria-hidden />
            {t.actions.getDirections}
          </a>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="card h-full p-6">
              <h3 className="font-display text-xl font-bold text-fg">{t.contact.call}</h3>
              <div className="mt-5 space-y-5">
                {contacts.map((contact, index) => (
                  <div key={contact.phoneRaw} className="flex items-center gap-4">
                    <span className="inline-flex h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line">
                      <SmartImage
                        src={contact.image}
                        alt={contact.name}
                        label={contact.name}
                        className="h-full w-full object-cover"
                        wrapperClassName="h-full w-full"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold text-fg">{contact.name}</span>
                      <span className="block text-base text-subtle">
                        {roles[contact.phoneRaw ?? ""] ?? ""}
                      </span>
                      <span className="mt-2 flex flex-wrap gap-2">
                        <a
                          href={`tel:${contact.phoneRaw}`}
                          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-base font-semibold text-fg hover:border-brand-400"
                        >
                          <PhoneCall className="h-5 w-5 text-brand-600" aria-hidden />
                          {t.actions.call}
                        </a>
                        <a
                          href={whatsappLink(
                            contact.phoneRaw ?? "",
                            index === 0 ? t.whatsapp.equipment : t.whatsapp.booking,
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-base font-semibold text-fg hover:border-brand-400"
                        >
                          <MessageCircle className="h-5 w-5 text-emerald-600" aria-hidden />
                          {t.actions.whatsapp}
                        </a>
                        {(() => {
                          const person = people.find((entry) => entry.phoneRaw === contact.phoneRaw);
                          return person ? (
                            <a
                              href={vcardPath(person)}
                              download
                              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-base font-semibold text-fg hover:border-brand-400"
                            >
                              <Download className="h-5 w-5 text-brand-600" aria-hidden />
                              {t.card.save}
                            </a>
                          ) : null;
                        })()}
                      </span>
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={`mailto:${site.email}`}
                className="mt-6 flex items-center gap-3 break-all text-base font-semibold text-fg hover:text-brand-600"
              >
                <Mail className="h-6 w-6 shrink-0 text-brand-600" aria-hidden />
                {site.email.toUpperCase()}
              </a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="card h-full p-6">
              <h3 className="flex items-center gap-3 font-display text-xl font-bold text-fg">
                <Clock className="h-6 w-6 text-brand-600" aria-hidden />
                {t.contact.hours}
              </h3>
              <div className="mt-5">
                <OpeningStatus t={t} />
              </div>
              <dl className="mt-6 space-y-3 text-base text-fg">
                <div className="flex justify-between gap-4">
                  <dt className="text-subtle">{t.hours.weekdays}</dt>
                  <dd className="font-semibold">{t.hours.morning}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-subtle">{t.hours.sunday}</dt>
                  <dd className="font-semibold">{t.hours.sundayHours}</dd>
                </div>
              </dl>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost mt-6 w-full"
              >
                {t.actions.seeAllReviews}
              </a>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="card h-full p-6">
              <h3 className="font-display text-xl font-bold text-fg">{t.contact.delivery}</h3>
              <p className="mt-4 text-base leading-relaxed text-fg">{t.contact.deliveryText}</p>
              <p className="mt-6 text-base font-semibold text-fg">{t.contact.upi}</p>
              <div className="mt-3 inline-flex overflow-hidden rounded-2xl border border-line">
                <SmartImage
                  src={upiQr}
                  alt={t.contact.upi}
                  label="UPI"
                  className="h-full w-full object-contain"
                  wrapperClassName="h-40 w-40"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

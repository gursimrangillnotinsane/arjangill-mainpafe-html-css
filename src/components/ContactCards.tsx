import Link from "next/link";
import { ChevronRight, Download, MessageCircle, PhoneCall } from "lucide-react";
import QrCode from "@/components/QrCode";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { buildVCard, fullName, people, vcardPath } from "@/lib/vcard";

/**
 * "Save our numbers": one QR visiting card per person. The QR holds the
 * contact itself, so a phone camera offers "Add contact" straight away.
 */
export default function ContactCards({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="band-white section">
      <div className="container-x">
        <SectionTitle
          eyebrow={t.card.eyebrow}
          title={t.card.sectionTitle}
          description={t.card.sectionSubtitle}
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {people.map((person, index) => {
            const name = fullName(person);
            const role = t.team[person.roleKey];
            return (
              <Reveal key={person.slug} delay={index * 80}>
                <article className="card flex h-full flex-col items-center p-8 text-center">
                  <div className="rounded-3xl bg-white p-3 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)] ring-1 ring-line">
                    <QrCode
                      value={buildVCard(person, { compact: true })}
                      label={`${t.card.scan}: ${name}`}
                      className="size-48"
                    />
                  </div>
                  <p className="mt-3 text-xs text-subtle">{t.card.scan}</p>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-fg">{name}</h3>
                  <p className="text-brand-600">{role}</p>
                  <p className="mt-1 text-lg font-semibold tabular-nums text-fg">{person.phone}</p>

                  <div className="mt-6 grid w-full gap-2 sm:grid-cols-2">
                    <a href={vcardPath(person)} download className="btn btn-primary min-h-11 w-full text-sm">
                      <Download className="h-4 w-4" aria-hidden />
                      {t.card.save}
                    </a>
                    <a href={`tel:${person.phoneRaw}`} className="btn btn-ghost min-h-11 w-full text-sm">
                      <PhoneCall className="h-4 w-4" aria-hidden />
                      {t.team.callDirect}
                    </a>
                  </div>
                  <div className="mt-4 flex items-center gap-5 text-sm">
                    <a
                      href={whatsappLink(person.phoneRaw, t.whatsapp.equipment)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-emerald-700 hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden />
                      {t.actions.whatsapp}
                    </a>
                    <Link href={`/${locale}/card/${person.slug}`} className="link-more">
                      {t.card.open}
                      <ChevronRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

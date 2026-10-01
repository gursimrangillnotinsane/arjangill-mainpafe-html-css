import { PhoneCall } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SmartImage from "@/components/SmartImage";
import type { Dictionary } from "@/lib/i18n";
import { team } from "@/lib/site";

export default function Team({ t }: { t: Dictionary }) {
  return (
    <section id="team" className="band-grey section scroll-mt-20">
      <div className="container-x">
        <SectionTitle
          eyebrow={t.team.eyebrow}
          title={t.team.title}
          description={t.team.subtitle}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <Reveal key={member.name} delay={index * 80}>
              <div className="card h-full overflow-hidden">
                <SmartImage
                  src={member.image}
                  alt={member.name}
                  label={member.name}
                  className="h-full w-full object-cover"
                  wrapperClassName="aspect-4/3 w-full"
                />
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-fg">{member.name}</h3>
                  <p className="mt-1 text-base text-subtle">{t.team[member.roleKey]}</p>
                  {member.phoneRaw ? (
                    <a
                      href={`tel:${member.phoneRaw}`}
                      className="btn btn-ghost mt-5 w-full"
                    >
                      <PhoneCall className="h-5 w-5" aria-hidden />
                      {t.team.callDirect}
                    </a>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

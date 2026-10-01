import SmartImage from "@/components/SmartImage";
import type { Dictionary } from "@/lib/i18n";
import { clients } from "@/lib/site";

export default function Clients({ t }: { t: Dictionary }) {
  return (
    <section id="clients" className="band-grey py-12">
      <div className="container-x">
        <p className="text-center text-sm font-medium text-subtle">{t.clients.label}</p>

        <div className="mt-6 grid grid-cols-3 items-center gap-x-6 gap-y-4 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 sm:grid-cols-5">
          {clients.map((client) => (
            <div key={client.name} className="flex h-12 items-center justify-center">
              <SmartImage
                src={client.src}
                alt={client.name}
                fallback="text"
                className="max-h-12 w-auto object-contain"
                wrapperClassName="h-12 w-full rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

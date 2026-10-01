"use client";

import Link from "next/link";
import { MapPin, MessageCircle, PhoneCall, ShoppingBag } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { directionsUrl, site } from "@/lib/site";

export default function BottomBar({ locale, t }: { locale: Locale; t: Dictionary }) {
  const items = [
    {
      key: "call",
      label: t.actions.call,
      href: `tel:${site.contacts[0].phoneRaw}`,
      icon: PhoneCall,
    },
    {
      key: "whatsapp",
      label: t.actions.whatsapp,
      href: whatsappLink(site.contacts[0].phoneRaw, t.whatsapp.equipment),
      icon: MessageCircle,
      external: true,
    },
    {
      key: "directions",
      label: t.actions.directions,
      href: directionsUrl,
      icon: MapPin,
      external: true,
    },
    {
      key: "order",
      label: t.actions.order,
      href: `/${locale}#order`,
      icon: ShoppingBag,
    },
  ];

  return (
    <nav
      aria-label="Quick actions"
      className="glass fixed inset-x-0 bottom-0 z-40 border-t border-line/70 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          const className =
            "flex min-h-[4rem] flex-col items-center justify-center gap-1 px-1 text-center text-xs font-medium text-fg active:bg-surface";
          if ("external" in item && item.external) {
            return (
              <a
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={className}
              >
                <Icon className="h-5 w-5 text-brand-600" aria-hidden />
                {item.label}
              </a>
            );
          }
          return (
            <Link key={item.key} href={item.href} className={className}>
              <Icon className="h-5 w-5 text-brand-600" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

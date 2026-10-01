import { site } from "@/lib/site";

/**
 * Digital visiting cards (vCard 3.0) for the people customers call. Built from
 * site.ts so the cards never drift from the website. `legacyFile` keeps the
 * old /DS0B.vcf style links (already printed on QR codes) working.
 */
export const people = [
  {
    slug: "bikramjit-singh",
    givenName: "Bikramjit",
    familyName: "Singh",
    roleKey: "equipmentInquiry",
    title: "Equipment Sales",
    phoneRaw: "+919855327591",
    phone: "+91 98553 27591",
    legacyFile: "DS0B.vcf",
  },
  {
    slug: "harpreet-singh",
    givenName: "Harpreet",
    familyName: "Singh",
    roleKey: "liveSoundBooking",
    title: "Live Sound Booking",
    phoneRaw: "+919417538691",
    phone: "+91 94175 38691",
    legacyFile: "HARPREETSINGH.vcf",
  },
] as const;

export type Person = (typeof people)[number];

export function personBySlug(slug: string) {
  return people.find((person) => person.slug === slug);
}

export function fullName(person: Person) {
  return `${person.givenName} ${person.familyName}`;
}

/** Public path of the downloadable card, e.g. /vcard/harpreet-singh.vcf */
export function vcardPath(person: Person) {
  return `/vcard/${person.slug}.vcf`;
}

// vCard text values escape backslash, comma, semicolon and newlines.
function esc(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\;").replace(/\r?\n/g, "\\n");
}

/**
 * The vCard text. Kept compact (no photo) so it also fits in a QR code that
 * phone cameras turn straight into "Add contact".
 */
export function buildVCard(person: Person, { compact = false }: { compact?: boolean } = {}) {
  const instagram = site.socials.find((social) => social.icon === "instagram")?.href;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(person.familyName)};${esc(person.givenName)};;;`,
    `FN:${esc(fullName(person))}`,
    `ORG:${esc(site.fullName)}`,
    `TITLE:${esc(person.title)}`,
    `TEL;TYPE=CELL,VOICE,PREF:${person.phoneRaw}`,
    `EMAIL;TYPE=WORK,INTERNET:${site.email}`,
    `URL:${site.url}`,
    `ADR;TYPE=WORK:;;${esc("Sco No. 3-4, Arjan Gill Market, Back Side Bus Stand")};Khamanon;Punjab;141801;India`,
  ];
  if (!compact && instagram) lines.push(`X-SOCIALPROFILE;TYPE=instagram:${instagram}`);
  lines.push("END:VCARD");
  // The spec requires CRLF line endings.
  return `${lines.join("\r\n")}\r\n`;
}

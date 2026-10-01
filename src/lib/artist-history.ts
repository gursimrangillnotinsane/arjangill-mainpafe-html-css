import type { ArtistEvent, Show } from "@/lib/types";

export type HistoryEntry = {
  year: string;
  place: string;
  title: string;
  slug?: string;
};

/**
 * Merges an artist's manually-entered events with their documented shows into a
 * single, year-sorted history. Shows carry a full date; events carry a year.
 */
export function buildHistory(events: ArtistEvent[], shows: Show[]): HistoryEntry[] {
  const entries: HistoryEntry[] = [];

  for (const show of shows) {
    entries.push({
      year: show.date ? show.date.slice(0, 4) : "",
      place: show.city || show.venue,
      title: show.title,
      slug: show.slug,
    });
  }

  for (const event of events) {
    entries.push({ year: event.year, place: event.place, title: event.title });
  }

  const seen = new Set<string>();
  return entries
    .filter((entry) => entry.title || entry.place)
    .filter((entry) => {
      const key = `${entry.year}|${entry.place}|${entry.title}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => (a.year < b.year ? 1 : a.year > b.year ? -1 : 0));
}

export function formatHistoryTag(template: string, entry: HistoryEntry) {
  if (entry.place && entry.year) {
    return template.replace("{place}", entry.place).replace("{year}", entry.year);
  }
  if (entry.place) return entry.place;
  if (entry.year) return entry.year;
  return entry.title;
}

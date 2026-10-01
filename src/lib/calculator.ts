export type EventType =
  | "wedding"
  | "jagrata"
  | "kirtan"
  | "concert"
  | "corporate"
  | "school";

export type StageContent = "speech" | "dj" | "band";
export type Environment = "indoor" | "outdoor";

export type CalculatorInput = {
  eventType: EventType;
  environment: Environment;
  guests: number;
  content: StageContent;
};

export type CalculatorResult = {
  watts: number;
  tops: number;
  subs: number;
  priceBand: string;
};

// Watts needed per guest, before the event and venue factors. These are field
// rules of thumb, not laboratory figures.
const PER_GUEST_WATTS: Record<StageContent, number> = {
  speech: 1.2,
  dj: 4,
  band: 6,
};

const EVENT_FACTOR: Record<EventType, number> = {
  wedding: 1,
  jagrata: 0.9,
  kirtan: 0.8,
  concert: 1.3,
  corporate: 0.9,
  school: 0.8,
};

const ENVIRONMENT_FACTOR: Record<Environment, number> = {
  indoor: 1,
  outdoor: 2.2,
};

const PRICE_BANDS: { maxWatts: number; band: string }[] = [
  { maxWatts: 4000, band: "₹12,000 – ₹20,000" },
  { maxWatts: 8000, band: "₹20,000 – ₹35,000" },
  { maxWatts: 15000, band: "₹35,000 – ₹60,000" },
  { maxWatts: 30000, band: "₹60,000 – ₹1,10,000" },
  { maxWatts: Number.POSITIVE_INFINITY, band: "₹1,10,000+" },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function calculate(input: CalculatorInput): CalculatorResult {
  const guests = clamp(Math.round(input.guests) || 0, 20, 200000);
  const raw =
    guests *
    PER_GUEST_WATTS[input.content] *
    EVENT_FACTOR[input.eventType] *
    ENVIRONMENT_FACTOR[input.environment];

  const watts = Math.max(1000, Math.round(raw / 500) * 500);
  const tops = clamp(Math.ceil(watts / 1200), 2, 24);
  const subs =
    input.content === "speech"
      ? clamp(Math.round(tops / 4), 1, 6)
      : clamp(Math.round(tops / 2), 1, 12);

  const band = PRICE_BANDS.find((entry) => watts <= entry.maxWatts);

  return { watts, tops, subs, priceBand: band?.band ?? "Call for best price" };
}

export const eventTypes: EventType[] = [
  "wedding",
  "jagrata",
  "kirtan",
  "concert",
  "corporate",
  "school",
];

export const stageContents: StageContent[] = ["speech", "dj", "band"];

export function calculatorSummary(result: CalculatorResult) {
  return [
    `Recommended power: ${result.watts.toLocaleString("en-IN")} W`,
    `Top speakers: ${result.tops}`,
    `Subwoofers: ${result.subs}`,
    `Indicative price: ${result.priceBand} per day`,
  ].join("\n");
}

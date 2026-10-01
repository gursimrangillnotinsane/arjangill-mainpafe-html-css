import Reveal from "@/components/Reveal";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  /** Use "h1" when this title is the page's main heading. */
  as?: "h1" | "h2";
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  as: Heading = "h2",
}: SectionTitleProps) {
  const alignment =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";

  return (
    <Reveal className={`flex max-w-3xl flex-col gap-3 ${alignment}`}>
      <span className="eyebrow">{eyebrow}</span>
      <Heading className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-fg sm:text-5xl lg:text-6xl">
        {title}
      </Heading>
      <span className="title-accent mt-2" aria-hidden />
      {description ? (
        <p className="mt-2 max-w-2xl text-lg leading-relaxed text-subtle sm:text-xl">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

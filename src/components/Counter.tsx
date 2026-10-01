type CounterProps = {
  value: number;
  /** "plain" shows 1960, "number" shows 1,500. */
  format?: "plain" | "number";
  className?: string;
};

export default function Counter({ value, format = "number", className = "" }: CounterProps) {
  const text = format === "plain" ? String(value) : value.toLocaleString("en-IN");
  return <span className={className}>{text}</span>;
}

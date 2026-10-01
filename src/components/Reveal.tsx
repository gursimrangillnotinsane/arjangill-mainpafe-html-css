import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger in milliseconds; converted to a later start in the scroll range. */
  delay?: number;
  as?: ElementType;
};

/**
 * Fades content in as it scrolls into view using CSS scroll-driven animations
 * (see `.reveal` in globals.css). Content is never hidden: without support, or
 * with reduced motion, it simply renders.
 */
export default function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: RevealProps) {
  const style = delay
    ? ({ "--reveal-start": `${Math.min(delay / 10, 30)}%` } as CSSProperties)
    : undefined;

  return (
    <Tag className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}

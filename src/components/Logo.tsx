import SmartImage from "@/components/SmartImage";
import { site } from "@/lib/site";

type LogoProps = {
  size?: number;
  className?: string;
};

export default function Logo({ size = 44, className = "" }: LogoProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-black ${className}`}
      style={{ width: size, height: size }}
    >
      <SmartImage
        src={site.logoMark}
        alt="Arjan Gill logo"
        label="AG"
        className="h-full w-full object-contain"
        wrapperClassName="h-full w-full"
      />
    </span>
  );
}

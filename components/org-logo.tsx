import { cn } from "@/lib/utils";
import Image from "next/image";

const STOPWORDS = new Set(["de", "da", "do", "of", "the", "and", "e"]);

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => word && !STOPWORDS.has(word.toLowerCase()))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

export function OrgLogo({
  logo,
  name,
  size = 32,
  className,
}: {
  logo?: string;
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-neutral-100 ring-1 ring-white/10",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {logo ? (
        <Image
          src={`/logos/${logo}`}
          alt=""
          fill
          sizes={`${size * 2}px`}
          unoptimized={logo.endsWith(".svg")}
          className="object-cover"
        />
      ) : (
        <span
          className="font-mono font-semibold text-neutral-500"
          style={{ fontSize: size * 0.34 }}
        >
          {initials(name)}
        </span>
      )}
    </span>
  );
}

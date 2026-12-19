import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  tone?: "default" | "on-dark";
  className?: string;
  priority?: boolean;
}

const SIZE_MAP = {
  sm: {
    emblem: 26,
    logoWidth: 67,
    logoHeight: 28,
    logoClass: "h-7 w-[67px]",
    wordmarkClass: "text-[0.9375rem]",
  },
  md: {
    emblem: 32,
    logoWidth: 86,
    logoHeight: 36,
    logoClass: "h-9 w-[86px]",
    wordmarkClass: "text-[1.0625rem]",
  },
  lg: {
    emblem: 40,
    logoWidth: 106,
    logoHeight: 44,
    logoClass: "h-11 w-[106px]",
    wordmarkClass: "text-[1.1875rem]",
  },
} as const;

export function BrandMark({
  showWordmark = true,
  size = "md",
  tone = "default",
  className,
  priority = false,
}: BrandMarkProps) {
  const dimensions = SIZE_MAP[size];

  if (!showWordmark) {
    return (
      <div className={cn("inline-flex items-center select-none", className)}>
        <Image
          src="/astroupaayEmblem.svg"
          alt="AstroUpaay emblem"
          width={dimensions.emblem}
          height={dimensions.emblem}
          priority={priority}
          className="shrink-0 object-contain"
        />
      </div>
    );
  }

  if (tone === "on-dark") {
    return (
      <div
        className={cn("inline-flex items-center gap-2 select-none", className)}
      >
        <Image
          src="/astroupaayEmblem.svg"
          alt=""
          aria-hidden="true"
          width={dimensions.emblem}
          height={dimensions.emblem}
          priority={priority}
          className="shrink-0 object-contain"
        />
        <span
          className={cn(
            "font-semibold tracking-[-0.015em] text-white",
            dimensions.wordmarkClass
          )}
        >
          AstroUpaay
        </span>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center select-none", className)}>
      <Image
        src="/astroupaayLogo.svg"
        alt="AstroUpaay"
        width={dimensions.logoWidth}
        height={dimensions.logoHeight}
        priority={priority}
        className={cn(
          dimensions.logoClass,
          "shrink-0 object-contain dark:hidden"
        )}
      />
      <span className="hidden items-center gap-2 dark:inline-flex">
        <Image
          src="/astroupaayEmblem.svg"
          alt=""
          aria-hidden="true"
          width={dimensions.emblem}
          height={dimensions.emblem}
          priority={priority}
          className="shrink-0 object-contain"
        />
        <span
          className={cn(
            "font-semibold tracking-[-0.015em] text-foreground",
            dimensions.wordmarkClass
          )}
        >
          AstroUpaay
        </span>
      </span>
    </div>
  );
}

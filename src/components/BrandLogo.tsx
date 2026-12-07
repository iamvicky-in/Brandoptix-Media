import React from "react";

interface BrandLogoProps {
  theme?: "light" | "dark";
  compact?: boolean;
  logoUrl?: string;
  sizeClass?: string;
}

/**
 * Renders the Brandoptix Media logo from an editable SVG / PNG / GIF image path.
 */
export function BrandLogo({
  theme = "light",
  compact = false,
  logoUrl,
  sizeClass = "h-10 sm:h-11 w-auto max-w-[190px]",
}: BrandLogoProps) {
  const isDark = theme === "dark";
  const src =
    logoUrl ||
    (isDark
      ? "/brand/brandoptix-media-logo-dark.svg"
      : "/brand/brandoptix-media-logo-light.svg");
  const subText = isDark ? "rgba(255,255,255,0.72)" : "#5A4C70";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src={src}
        alt="Brandoptix Media"
        className={`${sizeClass} object-contain shrink-0`}
      />

      {!compact && (
        <span
          className="hidden sm:inline-block border-l pl-2.5 text-[10px] font-medium uppercase tracking-[0.14em] leading-tight"
          style={{
            borderColor: isDark
              ? "rgba(255,255,255,0.22)"
              : "rgba(62,32,109,0.2)",
            color: subText,
          }}
        >
          by
          <br />
          Brandoptix
        </span>
      )}
    </span>
  );
}

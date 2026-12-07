import React from "react";

interface EyebrowPillProps {
  label: string;
  dark?: boolean;
}

/**
 * Matches the double-dot / semicircle motif from the UI reference,
 * styled in Brandoptix Colour Plate tokens.
 */
export function EyebrowPill({ label, dark = false }: EyebrowPillProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        <span
          className={`h-3 w-3 rounded-full ${
            dark ? "bg-[#A087C7]" : "bg-[#6B3BB3]"
          }`}
        />
        <span
          className={`h-3 w-2 rounded-r-full ${
            dark ? "bg-[#F3EAF9]" : "bg-[#3E206D]"
          }`}
        />
      </span>
      <span
        className={`text-[13px] font-medium ${
          dark ? "text-[#F3EAF9]" : "text-[#3E206D]"
        }`}
      >
        {label}
      </span>
    </span>
  );
}

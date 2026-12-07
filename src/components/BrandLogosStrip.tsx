import React from "react";
import { BrandLogoItem } from "@/lib/types";

interface BrandLogosStripProps {
  brands: BrandLogoItem[];
  title?: string;
}

export function BrandLogosStrip({
  brands,
  title = "Trusted By Growing Brands",
}: BrandLogosStripProps) {
  if (!brands || brands.length === 0) return null;

  const repeated = [...brands, ...brands, ...brands];

  return (
    <section
      aria-label="Brands and partners"
      className="border-y border-[#3E206D]/10 bg-white py-8 sm:py-10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 mb-6 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5A4C70]">
          {title}
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="animate-ticker flex items-center gap-12 sm:gap-16 px-6">
          {repeated.map((brand, idx) => {
            const inner = brand.logoUrl ? (
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="h-9 sm:h-11 w-auto max-w-[160px] object-contain opacity-80 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span className="font-display text-[19px] sm:text-[22px] font-semibold tracking-tight text-[#3E206D]/55 transition-colors hover:text-[#6B3BB3]">
                {brand.name}
              </span>
            );

            return (
              <div
                key={`${brand.id}-${idx}`}
                className="shrink-0 flex items-center justify-center"
              >
                {brand.url ? (
                  <a
                    href={brand.url}
                    target="_blank"
                    rel="noreferrer"
                    title={brand.name}
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

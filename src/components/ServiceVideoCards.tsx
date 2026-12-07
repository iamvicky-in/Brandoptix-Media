import React from "react";
import { ServiceVideoCard } from "@/lib/types";
import { ArrowUpRightIcon, PlayIcon } from "./Icons";

interface ServiceVideoCardsProps {
  videos: ServiceVideoCard[];
  heading?: string;
}

/**
 * Displays 16:9 widescreen video link cards on Service pages.
 * Clicking any card redirects directly to the original external video link.
 */
export function ServiceVideoCards({
  videos,
  heading = "Related Video Links",
}: ServiceVideoCardsProps) {
  if (!videos || videos.length === 0) return null;

  return (
    <div className="mt-7 pt-6 border-t border-[#3E206D]/12">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B3BB3] mb-4">
        {heading}
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {videos.map((vid) => (
          <a
            key={vid.id}
            href={vid.videoUrl}
            target="_blank"
            rel="noreferrer"
            className="group block overflow-hidden rounded-2xl border border-[#3E206D]/12 bg-white shadow-[0_8px_24px_rgba(62,32,109,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6B3BB3]/50"
          >
            {/* 16:9 Widescreen Frame */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#271248]">
              <img
                src={vid.thumbnailUrl || "/images/creative-production.jpg"}
                alt={vid.title}
                className="h-full w-full object-cover opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D0D36]/75 via-[#1D0D36]/15 to-transparent" />

              <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#1D0D36]/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md border border-white/15">
                <span>Watch Original</span>
                <ArrowUpRightIcon className="w-3 h-3" />
              </span>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/45 bg-white/20 text-white backdrop-blur-md shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#6B3BB3] group-hover:border-[#6B3BB3]">
                  <PlayIcon className="w-5 h-5 ml-0.5" />
                </span>
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-[15px] font-semibold text-[#241142] group-hover:text-[#6B3BB3] transition-colors">
                  {vid.title}
                </h3>
                <p className="truncate text-[12px] text-[#5A4C70]">
                  {vid.label}
                </p>
              </div>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3EAF9] text-[#3E206D] transition-colors group-hover:bg-[#6B3BB3] group-hover:text-white">
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

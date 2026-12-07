"use client";

import React, { useState } from "react";
import { SocialReelItem, SocialShowcaseConfig } from "@/lib/types";
import { ArrowRightIcon, ArrowUpRightIcon, PlayIcon } from "./Icons";

interface SocialReelsShowcaseProps {
  socialShowcase: SocialShowcaseConfig;
}

/**
 * Staggered 9:16 social media reel cover slider in Brandoptix lavender/plum theme.
 * Clicking any reel cover redirects straight to its configured link.
 */
export function SocialReelsShowcase({
  socialShowcase,
}: SocialReelsShowcaseProps) {
  const reels = socialShowcase.reels || [];
  const [centerIndex, setCenterIndex] = useState(
    reels.length > 1 ? 1 % reels.length : 0
  );

  if (!reels.length) return null;

  const safeCenter = ((centerIndex % reels.length) + reels.length) % reels.length;
  const prevIdx = (safeCenter - 1 + reels.length) % reels.length;
  const nextIdx = (safeCenter + 1) % reels.length;

  const prevReel: SocialReelItem = reels[prevIdx];
  const centerReel: SocialReelItem = reels[safeCenter];
  const nextReel: SocialReelItem = reels[nextIdx];

  function resolveHref(reel: SocialReelItem): string {
    const raw = (reel.videoUrl || socialShowcase.ctaUrl || "").trim();
    return raw || "#";
  }

  return (
    <div className="rounded-[28px] border border-[#3E206D]/12 bg-[#F3EAF9]/80 p-7 sm:p-11 lg:p-14 shadow-[0_24px_60px_rgba(36,17,66,0.06)]">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Clean Studio Editorial Copy (No Follower Commitment) */}
        <div className="lg:col-span-5 space-y-5">
          {socialShowcase.eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#3E206D] border border-[#3E206D]/10 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#6B3BB3]" />
              <span>{socialShowcase.eyebrow}</span>
            </span>
          )}

          <h2 className="text-[32px] sm:text-[42px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#241142]">
            {socialShowcase.title}
          </h2>

          {socialShowcase.description && (
            <p className="max-w-sm text-[15px] leading-relaxed text-[#5A4C70]">
              {socialShowcase.description}
            </p>
          )}

          {socialShowcase.ctaLabel && socialShowcase.ctaUrl && (
            <div className="pt-1">
              <a
                href={socialShowcase.ctaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#241142] px-6 py-3.5 text-[14px] font-medium text-white shadow-md hover:bg-[#6B3BB3] transition-colors"
              >
                <span>{socialShowcase.ctaLabel}</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Right Column: "our reels" + Clickable 9:16 Cover Carousel */}
        <div className="lg:col-span-7">
          {/* Handwritten Eyebrow + Curved Arrow */}
          <div className="mb-4 flex items-center justify-center sm:justify-start sm:pl-24 gap-2 text-[#241142]">
            <span className="font-serif italic text-[20px] sm:text-[22px] tracking-tight">
              {socialShowcase.reelsEyebrow || "our reels"}
            </span>
            <svg
              viewBox="0 0 64 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="w-12 h-5 text-[#241142]/80 mt-2"
              aria-hidden="true"
            >
              <path d="M2 10C18 3 40 3 56 15" strokeLinecap="round" />
              <path
                d="M49 16L57 16L54 8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* 3-Card Staggered Clickable Cover Carousel */}
          <div className="relative flex items-center justify-center gap-3 sm:gap-5 py-2 overflow-hidden">
            {/* Left Side Cover (Clickable Redirect Link) */}
            {reels.length > 2 && (
              <a
                href={resolveHref(prevReel)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${prevReel.title}`}
                className="group relative hidden sm:block shrink-0 w-[135px] md:w-[160px] h-[250px] md:h-[290px] overflow-hidden rounded-[20px] bg-[#190A30] opacity-60 hover:opacity-85 transition-all duration-300 shadow-lg"
              >
                <img
                  src={prevReel.thumbnailUrl || "/images/studio-direction.jpg"}
                  alt={prevReel.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#F3EAF9]/85 via-[#F3EAF9]/20 to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#241142] shadow">
                    <PlayIcon className="w-4 h-4 ml-0.5" />
                  </span>
                </span>
              </a>
            )}

            {/* Center Focused Cover (Clickable Redirect Link) */}
            <a
              href={resolveHref(centerReel)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${centerReel.title}`}
              className="group relative z-10 shrink-0 w-[205px] sm:w-[225px] md:w-[240px] h-[355px] sm:h-[390px] md:h-[415px] overflow-hidden rounded-[24px] bg-[#190A30] shadow-[0_24px_60px_rgba(36,17,66,0.22)] ring-2 ring-[#3E206D]/12 transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src={centerReel.thumbnailUrl || "/images/reel-filming.jpg"}
                alt={centerReel.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15 opacity-80" />

              <span className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/45 border border-white/25 text-white backdrop-blur-sm opacity-90 group-hover:bg-[#6B3BB3] transition-colors">
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>

              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#241142] shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <PlayIcon className="w-5 h-5 ml-0.5" />
                </span>
              </span>

              <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                <p className="truncate text-[14px] font-semibold text-white drop-shadow">
                  {centerReel.title}
                </p>
                {centerReel.caption && (
                  <p className="truncate text-[11px] text-white/80">
                    {centerReel.caption}
                  </p>
                )}
              </div>
            </a>

            {/* Right Side Cover (Clickable Redirect Link) */}
            {reels.length > 1 && (
              <a
                href={resolveHref(nextReel)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${nextReel.title}`}
                className="group relative shrink-0 w-[125px] sm:w-[135px] md:w-[160px] h-[250px] md:h-[290px] overflow-hidden rounded-[20px] bg-[#190A30] opacity-60 hover:opacity-85 transition-all duration-300 shadow-lg"
              >
                <img
                  src={nextReel.thumbnailUrl || "/images/strategy-craft.jpg"}
                  alt={nextReel.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-[#F3EAF9]/85 via-[#F3EAF9]/20 to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#241142] shadow">
                    <PlayIcon className="w-4 h-4 ml-0.5" />
                  </span>
                </span>
              </a>
            )}
          </div>

          {/* Bottom Controls: Pagination Pill/Dots + Counter + Prev/Next Buttons */}
          {reels.length > 1 && (
            <div className="mt-6 flex items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-1.5">
                {reels.map((r, idx) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setCenterIndex(idx)}
                    aria-label={`View reel ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === safeCenter
                        ? "w-7 bg-[#241142]"
                        : "w-2 bg-[#3E206D]/25 hover:bg-[#6B3BB3]/60"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-[12px] text-[#5A4C70] tabular-nums">
                  {String(safeCenter + 1).padStart(2, "0")} /{" "}
                  {String(reels.length).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCenterIndex(prevIdx)}
                    aria-label="Previous reel"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E206D]/25 bg-white text-[#241142] hover:bg-[#241142] hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowRightIcon className="w-4 h-4 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCenterIndex(nextIdx)}
                    aria-label="Next reel"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#6B3BB3] text-white hover:bg-[#3E206D] transition-colors cursor-pointer shadow-sm"
                  >
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

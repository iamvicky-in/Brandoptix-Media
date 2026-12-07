"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CaseStudy } from "@/lib/types";
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from "./Icons";

interface CaseStudiesInteractiveProps {
  caseStudies: CaseStudy[];
  showFilters?: boolean;
}

const CATEGORIES = [
  "All",
  "Performance Marketing",
  "Social & Creative",
  "Full-Funnel Growth",
] as const;

export function CaseStudiesInteractive({
  caseStudies,
  showFilters = false,
}: CaseStudiesInteractiveProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleStudies =
    filter === "All"
      ? caseStudies
      : caseStudies.filter((item) => item.category === filter);

  const activeStudy =
    selectedIndex !== null ? visibleStudies[selectedIndex] ?? null : null;

  function showPrev() {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + visibleStudies.length) % visibleStudies.length
    );
  }

  function showNext() {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % visibleStudies.length);
  }

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap gap-2 pb-10">
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setFilter(category);
                  setSelectedIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#3E206D] text-white"
                    : "bg-[#F3EAF9] text-[#3E206D] hover:bg-[#A087C7]/30"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Clean Visual-First Cards (Minimal Text) */}
      <div className="grid gap-7 md:grid-cols-3">
        {visibleStudies.map((study, idx) => (
          <button
            key={study.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group text-left cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-3xl bg-[#F3EAF9] aspect-[4/3]">
              <img
                src={study.image || "/images/studio-direction.jpg"}
                alt={study.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#190A30]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#241142] shadow-lg transition-transform duration-300 group-hover:scale-110">
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>
            </div>

            <div className="mt-4 px-1">
              <span className="text-[12px] font-medium text-[#6B3BB3]">
                {study.category}
              </span>
              <h3 className="mt-1 text-[20px] font-semibold text-[#241142] group-hover:text-[#6B3BB3] transition-colors">
                {study.title}
              </h3>
              <p className="mt-0.5 text-[13px] text-[#5A4C70]">
                {study.clientType}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Viewport-Fit Case Study Modal with Fixed Header & Fixed Bottom Controls */}
      {activeStudy && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140926]/75 p-3 sm:p-5 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] rounded-3xl bg-white text-[#241142] shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Fixed Top Bar */}
            <div className="shrink-0 flex items-center justify-between px-5 sm:px-7 py-3.5 bg-[#3E206D] text-white">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#A087C7] px-3 py-0.5 text-[11px] font-semibold text-[#241142]">
                  {activeStudy.category}
                </span>
                <span className="font-mono text-[11px] text-[#F3EAF9]/85">
                  {selectedIndex + 1} of {visibleStudies.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-[#6B3BB3] transition-colors cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Compact Fit-to-Page Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <div className="grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5 space-y-3">
                  <div className="overflow-hidden rounded-2xl bg-[#F3EAF9]">
                    <img
                      src={activeStudy.image || "/images/studio-direction.jpg"}
                      alt={activeStudy.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  {activeStudy.outcomes.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {activeStudy.outcomes.map((out, i) => (
                        <div
                          key={i}
                          className="rounded-xl bg-[#3E206D] px-3.5 py-2 text-white"
                        >
                          <span className="font-display text-[15px] font-semibold text-[#A087C7]">
                            {out.metric}
                          </span>{" "}
                          <span className="text-[11px] text-[#F3EAF9]/85">
                            {out.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div>
                    <p className="text-[12px] font-medium text-[#6B3BB3]">
                      {activeStudy.clientType} · {activeStudy.year}
                    </p>
                    <h3 className="mt-1 text-[22px] sm:text-[26px] font-semibold leading-tight text-[#241142]">
                      {activeStudy.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5A4C70]">
                      {activeStudy.summary}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#F3EAF9]/65 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B3BB3]">
                        The Challenge
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A4C70]">
                        {activeStudy.challenge}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#3E206D]/12 bg-white p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B3BB3]">
                        What We Built
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A4C70]">
                        {activeStudy.execution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Fixed Bottom Action Bar */}
            <div className="shrink-0 border-t border-[#3E206D]/12 bg-[#FAF8FD] px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous case study"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E206D]/20 bg-white text-[#3E206D] hover:bg-[#F3EAF9] cursor-pointer"
                >
                  <ArrowRightIcon className="w-4 h-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next case study"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#3E206D] text-white hover:bg-[#6B3BB3] cursor-pointer"
                >
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`/work/${activeStudy.slug}`}
                  className="text-[13px] font-medium text-[#3E206D] hover:text-[#6B3BB3] underline underline-offset-4"
                >
                  Full Page View
                </Link>
                <Link
                  href="/contact#book"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#6B3BB3] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#3E206D] transition-colors"
                >
                  <span>Book Similar Work</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

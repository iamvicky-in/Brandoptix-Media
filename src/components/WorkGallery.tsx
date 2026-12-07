"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CaseStudy } from "@/lib/types";
import { ArrowUpRightIcon } from "./Icons";

interface WorkGalleryProps {
  caseStudies: CaseStudy[];
}

const CATEGORIES = [
  "All",
  "Performance Marketing",
  "Social & Creative",
  "Full-Funnel Growth",
] as const;

export function WorkGallery({ caseStudies }: WorkGalleryProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const visibleStudies =
    filter === "All"
      ? caseStudies
      : caseStudies.filter((item) => item.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2 pb-10">
        {CATEGORIES.map((category) => {
          const active = filter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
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

      <div className="grid gap-8 md:grid-cols-2">
        {visibleStudies.map((study) => (
          <Link
            key={study.id}
            href={`/work/${study.slug}`}
            className="group block rounded-2xl border border-[#3E206D]/12 bg-white p-5 shadow-[0_10px_32px_rgba(62,32,109,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6B3BB3]/45"
          >
            <div className="overflow-hidden rounded-xl bg-[#F3EAF9] relative">
              <img
                src={study.image || "/images/studio-direction.jpg"}
                alt={study.title}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-[#3E206D]/90 px-3 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Read Case Study ↗
              </span>
            </div>

            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-[#3E206D] px-3 py-1 text-[11px] font-medium text-white">
                  {study.category}
                </span>
                <h2 className="mt-3 text-[22px] font-semibold text-[#241142] group-hover:text-[#6B3BB3] transition-colors">
                  {study.title}
                </h2>
                <p className="mt-1 text-[13px] font-medium text-[#6B3BB3]">
                  {study.clientType}
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#5A4C70]">
                  {study.summary}
                </p>
              </div>
              <span className="mt-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A087C7] text-[#241142] transition-colors group-hover:bg-[#6B3BB3] group-hover:text-white">
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>
            </div>

            <div className="mt-5 pt-4 border-t border-[#3E206D]/10 flex flex-wrap gap-6">
              {study.outcomes.map((out, i) => (
                <div key={i}>
                  <div className="font-display text-[17px] font-semibold text-[#3E206D]">
                    {out.metric}
                  </div>
                  <div className="text-[12px] text-[#5A4C70]">{out.label}</div>
                </div>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ServiceItem } from "@/lib/types";
import { ArrowUpRightIcon } from "./Icons";

interface ServicesVisualShowcaseProps {
  services: ServiceItem[];
}

const SERVICE_IMAGES = [
  "/images/studio-direction.jpg",
  "/images/strategy-craft.jpg",
  "/images/reel-filming.jpg",
  "/images/creative-production.jpg",
];

export function ServicesVisualShowcase({
  services,
}: ServicesVisualShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex] || services[0];
  const activeImage =
    activeService?.image ||
    SERVICE_IMAGES[activeIndex % SERVICE_IMAGES.length] ||
    "/images/studio-direction.jpg";

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      {/* Left Interactive Editorial Service List (Minimal, Zero Card Clutter) */}
      <div className="lg:col-span-7 divide-y divide-[#3E206D]/12 border-y border-[#3E206D]/12">
        {services.map((srv, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Link
              key={srv.id}
              href={`/services/${srv.id}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              className="group flex items-center justify-between gap-4 py-6 sm:py-7 transition-colors"
            >
              <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                <span
                  className={`font-mono text-[13px] transition-colors ${
                    isActive ? "text-[#6B3BB3]" : "text-[#5A4C70]/60"
                  }`}
                >
                  {srv.index}
                </span>
                <div className="min-w-0">
                  <h3
                    className={`text-[22px] sm:text-[28px] font-medium tracking-[-0.015em] transition-colors ${
                      isActive
                        ? "text-[#6B3BB3]"
                        : "text-[#241142] group-hover:text-[#6B3BB3]"
                    }`}
                  >
                    {srv.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#5A4C70] truncate">
                    {srv.pillar} · {srv.platforms.slice(0, 3).join(" · ")}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all ${
                  isActive
                    ? "bg-[#3E206D] text-white"
                    : "bg-white text-[#3E206D] border border-[#3E206D]/15 group-hover:bg-[#6B3BB3] group-hover:text-white"
                }`}
              >
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Right Dynamic Visual Preview */}
      <div className="lg:col-span-5">
        {activeService && (
          <Link
            href={`/services/${activeService.id}`}
            className="group relative block overflow-hidden rounded-3xl bg-[#271248] aspect-[4/5] shadow-[0_24px_60px_rgba(36,17,66,0.14)]"
          >
            <img
              src={activeImage}
              alt={activeService.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#190A30]/90 via-[#190A30]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A087C7]">
                {activeService.pillar}
              </span>
              <p className="mt-2 text-[22px] font-semibold leading-snug">
                {activeService.title}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F3EAF9]">
                <span>Explore Service</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}

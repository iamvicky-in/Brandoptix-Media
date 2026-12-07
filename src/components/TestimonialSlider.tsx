"use client";

import React, { useState } from "react";
import { Testimonial } from "@/lib/types";
import { ArrowRightIcon } from "./Icons";

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [index, setIndex] = useState(0);
  if (!testimonials.length) return null;

  const current = testimonials[index % testimonials.length];

  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }

  return (
    <div className="rounded-3xl bg-white p-7 sm:p-9 text-[#241142] shadow-lg flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-[#6B3BB3]" aria-label="5 out of 5 stars">
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
          </div>
          <span className="font-mono text-[11px] text-[#5A4C70]">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>

        <blockquote className="mt-5 text-[18px] sm:text-[21px] leading-[1.45] font-medium text-[#241142]">
          &ldquo;{current.quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-8 pt-5 border-t border-[#3E206D]/10 flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-[15px] text-[#241142]">
            {current.author}
          </p>
          <p className="text-[13px] text-[#5A4C70]">
            {current.role} · {current.company}
          </p>
        </div>

        {testimonials.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E206D]/18 text-[#3E206D] hover:bg-[#F3EAF9] transition-colors cursor-pointer"
            >
              <ArrowRightIcon className="w-4 h-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#3E206D] text-white hover:bg-[#6B3BB3] transition-colors cursor-pointer"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

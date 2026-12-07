"use client";

import React, { useState } from "react";
import { FaqItem } from "@/lib/types";
import { MinusIcon, PlusIcon } from "./Icons";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id || "");

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-[#161616]/8 bg-white px-6 py-4 transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="text-[16px] font-medium text-[#161616]">
                {item.question}
              </span>
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen
                    ? "bg-[#6B3BB3] text-white"
                    : "bg-[#F3EAF9] text-[#6B3BB3]"
                }`}
              >
                {isOpen ? (
                  <MinusIcon className="w-3.5 h-3.5" />
                ) : (
                  <PlusIcon className="w-3.5 h-3.5" />
                )}
              </span>
            </button>
            {isOpen && (
              <p className="mt-3 pr-8 text-[14px] leading-relaxed text-[#52505A]">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

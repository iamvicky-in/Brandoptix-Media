"use client";

import React, { useEffect, useRef, useState } from "react";

interface CountUpStatProps {
  value: string;
}

/**
 * Animates numeric values like "20+", "50+", "4.8★" smoothly on viewport entry.
 */
export function CountUpStat({ value }: CountUpStatProps) {
  const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? Number(match[2]) : null;
  const suffix = match?.[3] ?? "";
  const decimals = match?.[2]?.includes(".")
    ? match[2].split(".")[1].length
    : 0;

  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (target === null || Number.isNaN(target)) return;
    const el = ref.current;
    if (!el) return;

    let frameId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 850;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const current = target * eased;
          const formatted =
            decimals > 0
              ? current.toFixed(decimals)
              : Math.round(current).toString();
          setDisplay(`${prefix}${formatted}${suffix}`);
          if (t < 1) {
            frameId = requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };

        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [value, prefix, target, suffix, decimals]);

  return <span ref={ref}>{display}</span>;
}

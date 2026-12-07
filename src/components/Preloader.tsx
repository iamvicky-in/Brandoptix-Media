"use client";

import React, { useEffect, useState } from "react";

interface PreloaderProps {
  logoUrl?: string;
}

/**
 * Full-screen opening animation displaying the editable SVG / GIF / image logo.
 */
export function Preloader({
  logoUrl = "/brand/brandoptix-media-logo-dark.svg",
}: PreloaderProps) {
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");

  useEffect(() => {
    const exitTimer = setTimeout(() => setPhase("exit"), 1150);
    const doneTimer = setTimeout(() => setPhase("done"), 1700);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#6B3BB3_0%,#3E206D_100%)] transition-all duration-550 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "exit"
          ? "-translate-y-full opacity-95 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6">
        <div className="anim-wordmark-rise">
          <img
            src={logoUrl}
            alt="Brandoptix Media"
            className="h-28 sm:h-36 md:h-40 w-auto max-w-[360px] sm:max-w-[440px] object-contain"
          />
        </div>

        <div className="h-[3px] w-56 sm:w-64 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-full bg-white animate-preloader-bar" />
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#F3EAF9]/80 anim-wordmark-rise">
          by Brandoptix
        </span>
      </div>
    </div>
  );
}

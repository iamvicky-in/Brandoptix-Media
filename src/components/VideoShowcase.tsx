"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { VideoShowcaseItem } from "@/lib/types";
import { EyebrowPill } from "./EyebrowPill";
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon, PlayIcon } from "./Icons";

interface VideoShowcaseProps {
  videos: VideoShowcaseItem[];
  showFilters?: boolean;
}

const VIDEO_FILTERS = [
  "All",
  "Client Testimonial",
  "Brand Work",
  "Reels & Ads",
] as const;

type ParsedVideoSource =
  | { kind: "iframe"; embedUrl: string; isPortrait?: boolean }
  | { kind: "mp4"; src: string }
  | { kind: "external"; href: string };

function parseVideoSource(rawUrl: string): ParsedVideoSource {
  const url = (rawUrl || "").trim();
  if (!url) return { kind: "external", href: "#" };

  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url)) {
    return { kind: "mp4", src: url };
  }

  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i
  );
  if (ytMatch?.[1]) {
    const isShort = /\/shorts\//i.test(url);
    return {
      kind: "iframe",
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
      isPortrait: isShort,
    };
  }

  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch?.[1]) {
    return {
      kind: "iframe",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch?.[1]) {
    return {
      kind: "iframe",
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  // Instagram Reel or Post (/p/CODE or /reel/CODE)
  const igMatch = url.match(/instagram\.com\/(reel|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (igMatch?.[1] && igMatch?.[2]) {
    return {
      kind: "iframe",
      embedUrl: `https://www.instagram.com/${igMatch[1].toLowerCase()}/${igMatch[2]}/embed/`,
      isPortrait: true,
    };
  }

  return { kind: "external", href: url };
}

export function VideoShowcase({
  videos,
  showFilters = false,
}: VideoShowcaseProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<(typeof VIDEO_FILTERS)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!videos.length) return null;

  const visibleVideos =
    filter === "All"
      ? videos
      : videos.filter((item) => item.category === filter);

  const activeVideo =
    activeIndex !== null ? visibleVideos[activeIndex] ?? null : null;
  const activeSource = activeVideo
    ? parseVideoSource(activeVideo.videoUrl)
    : null;

  function scrollTrack(direction: -1 | 1) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 300, behavior: "smooth" });
  }

  function prevModal() {
    if (activeIndex === null) return;
    setActiveIndex(
      (activeIndex - 1 + visibleVideos.length) % visibleVideos.length
    );
  }

  function nextModal() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % visibleVideos.length);
  }

  return (
    <section className="mx-auto max-w-[1220px] px-4 py-16 sm:px-6 sm:py-24">
      {showFilters ? (
        <>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <EyebrowPill label="Videos & Reels" />
              <h2 className="mt-3 text-[30px] sm:text-[42px] font-semibold leading-[1.1] text-[#241142]">
                Stories in Motion
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {VIDEO_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      setActiveIndex(null);
                    }}
                    className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#3E206D] text-white"
                        : "bg-white border border-[#3E206D]/12 text-[#3E206D] hover:bg-[#A087C7]/25"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleVideos.map((vid, idx) => (
              <ReelCard
                key={vid.id}
                video={vid}
                onPlay={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-3xl bg-[#F3EAF9]/65 border border-[#3E206D]/10 p-6 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Intro + Controls */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              <div>
                <EyebrowPill label="Videos & Reels" />
                <h2 className="mt-4 text-[30px] sm:text-[38px] font-semibold leading-[1.1] text-[#241142]">
                  Stories in Motion
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5A4C70]">
                  Client stories, brand films, and short-form ad creatives built to hold attention.
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollTrack(-1)}
                    aria-label="Scroll reels left"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3E206D]/18 bg-white text-[#3E206D] hover:bg-[#3E206D] hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowRightIcon className="w-4 h-4 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTrack(1)}
                    aria-label="Scroll reels right"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#3E206D] text-white hover:bg-[#6B3BB3] transition-colors cursor-pointer"
                  >
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6B3BB3] hover:underline"
                >
                  <span>All Videos</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Full-Bleed Portrait Reel Strip */}
            <div className="lg:col-span-8 min-w-0">
              <div
                ref={trackRef}
                className="no-scrollbar flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1"
              >
                {visibleVideos.map((vid, idx) => (
                  <div
                    key={vid.id}
                    className="w-[245px] sm:w-[265px] shrink-0 snap-start"
                  >
                    <ReelCard
                      video={vid}
                      onPlay={() => setActiveIndex(idx)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && activeSource && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140926]/82 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-3xl bg-[#1D0D36] text-white shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#A087C7]">
                  {activeVideo.category}
                  {activeVideo.duration ? ` · ${activeVideo.duration}` : ""}
                </span>
                <h3 className="text-[18px] font-semibold text-white">
                  {activeVideo.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {visibleVideos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevModal}
                      aria-label="Previous video"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#6B3BB3] transition-colors cursor-pointer"
                    >
                      <ArrowRightIcon className="w-4 h-4 rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={nextModal}
                      aria-label="Next video"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#6B3BB3] transition-colors cursor-pointer"
                    >
                      <ArrowRightIcon className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close video player"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#6B3BB3] transition-colors cursor-pointer"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-black flex justify-center">
              {activeSource.kind === "iframe" && (
                <iframe
                  src={activeSource.embedUrl}
                  title={activeVideo.title}
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                  className={
                    activeSource.isPortrait
                      ? "h-[540px] max-h-[75vh] w-full max-w-[440px] bg-white"
                      : "aspect-video w-full"
                  }
                />
              )}
              {activeSource.kind === "mp4" && (
                <video
                  src={activeSource.src}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-video w-full"
                />
              )}
              {activeSource.kind === "external" && (
                <div className="relative aspect-video w-full flex flex-col items-center justify-center p-8 text-center bg-[#271248]">
                  <p className="text-[15px] text-[#F3EAF9]/85 max-w-md">
                    {activeVideo.clientOrLabel}
                  </p>
                  <a
                    href={activeSource.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#6B3BB3] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#A087C7] hover:text-[#241142] transition-colors"
                  >
                    <span>Open Video Link</span>
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
            {activeSource.kind === "iframe" && (
              <div className="flex items-center justify-between px-6 py-2.5 bg-[#190A30] text-[12px] text-[#F3EAF9]/70 border-t border-white/10">
                <span>{activeVideo.clientOrLabel}</span>
                <a
                  href={activeVideo.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#A087C7] hover:text-white"
                >
                  <span>Open Original</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function ReelCard({
  video,
  onPlay,
}: {
  video: VideoShowcaseItem;
  onPlay: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className="group relative block w-full overflow-hidden rounded-3xl bg-[#271248] text-left shadow-[0_14px_34px_rgba(36,17,66,0.16)] cursor-pointer aspect-[9/13]"
    >
      <img
        src={video.thumbnailUrl || "/images/creative-production.jpg"}
        alt={video.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#190A30]/95 via-[#190A30]/25 to-[#190A30]/40" />

      {/* Top Metadata Row */}
      <div className="relative z-10 flex items-center justify-between p-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#190A30]/65 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md border border-white/15">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A087C7]" />
          <span>{video.category}</span>
        </span>
        {video.duration && (
          <span className="rounded-full bg-black/50 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-md">
            {video.duration}
          </span>
        )}
      </div>

      {/* Center Frosted Play Button */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/45 bg-white/20 text-white backdrop-blur-md shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#6B3BB3] group-hover:border-[#6B3BB3]">
          <PlayIcon className="w-6 h-6 ml-0.5" />
        </span>
      </div>

      {/* Bottom Title Overlay */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5">
        <h3 className="text-[18px] font-semibold leading-snug text-white">
          {video.title}
        </h3>
        <p className="mt-1 text-[12px] text-[#E4D4FF]/85">
          {video.clientOrLabel}
        </p>
      </div>
    </button>
  );
}

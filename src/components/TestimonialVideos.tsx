"use client";

import React, { useEffect, useRef, useState } from "react";
import { VideoShowcaseItem } from "@/lib/types";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CloseIcon,
  ExpandArrowsIcon,
  HeartIcon,
  PlayIcon,
  ShareForwardIcon,
  VolumeMuteIcon,
  VolumeOnIcon,
} from "./Icons";

interface TestimonialVideosProps {
  videos: VideoShowcaseItem[];
}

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
    return {
      kind: "iframe",
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
      isPortrait: /\/shorts\//i.test(url),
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

/**
 * Clean full-bleed 9:16 portrait video reel slider + interactive story lightbox.
 */
export function TestimonialVideos({ videos }: TestimonialVideosProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [copiedMsg, setCopiedMsg] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  function openVideo(idx: number) {
    setProgress(0);
    setPaused(false);
    setCopiedMsg(false);
    setActiveIndex(idx);
  }

  function stepModal(delta: number) {
    setProgress(0);
    setPaused(false);
    setCopiedMsg(false);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + delta + videos.length) % videos.length
    );
  }

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        setProgress(0);
        setPaused(false);
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + videos.length) % videos.length
        );
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        setProgress(0);
        setPaused(false);
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % videos.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, videos.length]);

  if (!videos.length) return null;

  const fallbackThumbnails = [
    "/images/reel-filming.jpg",
    "/images/client-testimonial.jpg",
    "/images/creative-production.jpg",
  ];

  function getThumb(vid: VideoShowcaseItem, idx: number): string {
    return vid.thumbnailUrl && !vid.thumbnailUrl.includes("creative-production")
      ? vid.thumbnailUrl
      : fallbackThumbnails[idx % fallbackThumbnails.length];
  }

  function slideStrip(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) {
      return;
    }

    const step = Math.max(track.clientWidth * 0.6, 260);
    if (direction === 1 && track.scrollLeft >= maxScroll - 8) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && track.scrollLeft <= 8) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  }

  function togglePlayPause() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  }

  function toggleLike(id: string) {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function handleShare(vid: VideoShowcaseItem) {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/#testimonial-${vid.id}`
        : "";
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: vid.title,
          text: `${vid.title} — ${vid.clientOrLabel}`,
          url: shareUrl,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedMsg(true);
        setTimeout(() => setCopiedMsg(false), 2200);
      }
    } catch {
      // User dismissed native share dialog
    }
  }

  const activeVideo =
    activeIndex !== null ? videos[activeIndex] ?? null : null;
  const activeThumb =
    activeVideo && activeIndex !== null ? getThumb(activeVideo, activeIndex) : "";
  const activeSource = activeVideo
    ? parseVideoSource(activeVideo.videoUrl)
    : null;
  const isLiked = activeVideo ? Boolean(likedIds[activeVideo.id]) : false;

  return (
    <div className="relative w-full">
      {/* Clean Horizontal Multi-Card 9:16 Reel Strip */}
      <div
        ref={trackRef}
        className={`flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          videos.length <= 4 ? "lg:justify-center" : ""
        }`}
      >
        {videos.map((vid, idx) => {
          const thumb = getThumb(vid, idx);

          return (
            <button
              key={vid.id}
              type="button"
              onClick={() => openVideo(idx)}
              aria-label={`Play ${vid.title}`}
              className="group relative shrink-0 w-[180px] sm:w-[215px] lg:w-[235px] snap-start overflow-hidden rounded-2xl bg-[#190A30] text-left shadow-xl ring-1 ring-white/15 cursor-pointer aspect-[9/16] transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src={thumb}
                alt={vid.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15 opacity-75 group-hover:opacity-90 transition-opacity" />

              {/* Centered Dark Translucent Play Button */}
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 border border-white/25 text-white backdrop-blur-sm shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#6B3BB3] group-hover:border-[#6B3BB3]">
                  <PlayIcon className="w-4 h-4 ml-0.5" />
                </span>
              </div>

              {/* Clean Minimal Bottom Caption */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-3.5">
                <p className="truncate text-[13px] font-medium text-white drop-shadow-sm">
                  {vid.title}
                </p>
                <p className="truncate text-[11px] text-white/75">
                  {vid.clientOrLabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Centered Compact Slider Arrows Underneath (Matching Reference) */}
      {videos.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => slideStrip(-1)}
            aria-label="Scroll stories left"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 border border-white/20 text-white hover:bg-[#6B3BB3] hover:border-[#6B3BB3] transition-colors cursor-pointer"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => slideStrip(1)}
            aria-label="Scroll stories right"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 border border-white/20 text-white hover:bg-[#6B3BB3] hover:border-[#6B3BB3] transition-colors cursor-pointer"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Full Story / Reel Viewer Lightbox */}
      {activeVideo && activeSource && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex items-center gap-4 sm:gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 9:16 Vertical Reel Card */}
            <div
              className={`relative aspect-[9/16] max-w-[90vw] overflow-hidden rounded-[22px] bg-[#120724] shadow-[0_30px_90px_rgba(0,0,0,0.75)] ring-1 ring-white/20 transition-all duration-300 ${
                expanded
                  ? "h-[90vh] max-h-[820px]"
                  : "h-[80vh] max-h-[680px]"
              }`}
            >
              {/* Video / Embed Layer */}
              {activeSource.kind === "iframe" && (
                <iframe
                  key={activeVideo.id}
                  src={activeSource.embedUrl}
                  title={activeVideo.title}
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                  className="h-full w-full bg-black"
                />
              )}

              {activeSource.kind === "mp4" && (
                <div
                  className="relative h-full w-full cursor-pointer bg-black"
                  onClick={togglePlayPause}
                >
                  <video
                    key={activeVideo.id}
                    ref={videoRef}
                    src={activeSource.src}
                    autoPlay
                    loop
                    playsInline
                    muted={muted}
                    onTimeUpdate={(e) => {
                      const el = e.currentTarget;
                      if (el.duration > 0) {
                        setProgress((el.currentTime / el.duration) * 100);
                      }
                    }}
                    className="h-full w-full object-cover"
                  />
                  {paused && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-black/60 border border-white/30 text-white backdrop-blur-md">
                        <PlayIcon className="w-7 h-7 ml-0.5" />
                      </span>
                    </div>
                  )}
                </div>
              )}

              {activeSource.kind === "external" && (
                <div className="relative h-full w-full flex flex-col items-center justify-center p-7 text-center">
                  <img
                    src={activeThumb}
                    alt={activeVideo.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-35 blur-xs scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120724] via-[#120724]/60 to-[#120724]/70" />
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/15 border border-white/30 text-white backdrop-blur-md mb-4">
                      <PlayIcon className="w-6 h-6 ml-0.5" />
                    </span>
                    <p className="text-[14px] text-[#F3EAF9]/85 max-w-[230px]">
                      {activeVideo.clientOrLabel}
                    </p>
                    <a
                      href={activeSource.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-[#241142] hover:bg-[#A087C7] transition-colors shadow-xl"
                    >
                      <span>Watch Original</span>
                      <ArrowUpRightIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}

              {/* Top Story Progress Bar + Top-Right Actions (Expand, Mute, Close) */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-black/70 via-black/25 to-transparent px-3.5 pt-3.5 pb-10">
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/30">
                  <div
                    className="h-full rounded-full bg-white transition-[width] duration-150"
                    style={{
                      width:
                        activeSource.kind === "mp4"
                          ? `${Math.max(progress, 4)}%`
                          : "100%",
                    }}
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setExpanded((prev) => !prev)}
                    aria-label={expanded ? "Restore size" : "Expand player"}
                    className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full text-white/95 hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <ExpandArrowsIcon className="w-4 h-4" />
                  </button>

                  {activeSource.kind === "mp4" && (
                    <button
                      type="button"
                      onClick={() => setMuted((prev) => !prev)}
                      aria-label={muted ? "Unmute video" : "Mute video"}
                      className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full text-white/95 hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      {muted ? (
                        <VolumeMuteIcon className="w-4 h-4" />
                      ) : (
                        <VolumeOnIcon className="w-4 h-4" />
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close video player"
                    className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full text-white/95 hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Bottom Caption + Right-Side Share & Like Actions */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4 pt-12">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-white drop-shadow-sm">
                    {activeVideo.title}
                  </p>
                  <p className="truncate text-[12px] text-white/75">
                    {activeVideo.clientOrLabel}
                  </p>
                </div>

                <div className="pointer-events-auto flex flex-col items-center gap-3">
                  {copiedMsg && (
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#241142] shadow">
                      Copied
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleShare(activeVideo)}
                    aria-label="Share video"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer drop-shadow"
                  >
                    <ShareForwardIcon className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleLike(activeVideo.id)}
                    aria-label={isLiked ? "Unlike video" : "Like video"}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-110 hover:bg-white/15 cursor-pointer drop-shadow ${
                      isLiked ? "text-rose-500" : "text-white"
                    }`}
                  >
                    <HeartIcon className="w-5 h-5" filled={isLiked} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right-Side Stacked Up / Down Navigation Arrows (Reels Style) */}
            {videos.length > 1 && (
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => stepModal(-1)}
                  aria-label="Previous video"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/12 border border-white/20 text-white backdrop-blur-md hover:bg-[#6B3BB3] hover:border-[#6B3BB3] transition-colors cursor-pointer"
                >
                  <ChevronUpIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepModal(1)}
                  aria-label="Next video"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/12 border border-white/20 text-white backdrop-blur-md hover:bg-[#6B3BB3] hover:border-[#6B3BB3] transition-colors cursor-pointer"
                >
                  <ChevronDownIcon className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

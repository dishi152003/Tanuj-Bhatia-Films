"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Play,
} from "lucide-react";
import { FILM_PROJECTS } from "../data/studio";

interface HeroSectionProps {
  onOpenShowreel: () => void;
  /** Optional real montage video path (e.g. "/videos/hero-reel.mp4") */
  videoUrl?: string;
}

interface FramingPreset {
  objectPos: string;
  zoomClass: string;
  cropBars?: boolean;
  shiftRight?: boolean;
}

const FRAMING_BY_ID: Record<string, FramingPreset> = {
  army: {
    objectPos: "object-[24%_36%]",
    zoomClass: "scale-[1.06]",
    shiftRight: true,
  },
  nda: {
    objectPos: "object-[68%_45%]",
    zoomClass: "scale-[1.52]",
    cropBars: true,
  },
  "operation-maa": {
    objectPos: "object-[58%_50%]",
    zoomClass: "scale-[1.52]",
    cropBars: true,
  },
  puqaar: {
    objectPos: "object-[62%_30%]",
    zoomClass: "scale-[1.06]",
    shiftRight: true,
  },
  police: {
    objectPos: "object-[52%_24%]",
    zoomClass: "scale-[1.05]",
    shiftRight: true,
  },
};

const DEFAULT_FRAMING: FramingPreset = {
  objectPos: "object-center",
  zoomClass: "scale-[1.06]",
  shiftRight: true,
};

const AUTO_ADVANCE_MS = 4_000;

export function HeroSection({ onOpenShowreel, videoUrl }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const heroTakes = useMemo(
    () =>
      FILM_PROJECTS.map((project, idx) => {
        const preset = FRAMING_BY_ID[project.id] ?? DEFAULT_FRAMING;
        return {
          id: project.id,
          code: project.index || String(idx + 1).padStart(2, "0"),
          src: project.image,
          alt: `${project.title} — ${project.categoryLabel}`,
          title: project.title,
          category: project.categoryLabel,
          ...preset,
        };
      }),
    []
  );

  const total = heroTakes.length;

  // Tripled track for seamless infinite horizontal sliding with zero jump-back
  const stripTrack = useMemo(
    () => [
      ...heroTakes.map((t, i) => ({ ...t, copy: 0, takeIndex: i })),
      ...heroTakes.map((t, i) => ({ ...t, copy: 1, takeIndex: i })),
      ...heroTakes.map((t, i) => ({ ...t, copy: 2, takeIndex: i })),
    ],
    [heroTakes]
  );

  const [trackOffset, setTrackOffset] = useState(total);
  const [animateTrack, setAnimateTrack] = useState(true);
  const [visibleCount, setVisibleCount] = useState(5);

  const activeIndex = ((trackOffset % total) + total) % total;
  const activeTake = heroTakes[activeIndex] ?? heroTakes[0];

  // Match responsive card count (2 mobile / 4 tablet / 5 desktop)
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setVisibleCount(5);
      else if (window.innerWidth >= 640) setVisibleCount(4);
      else setVisibleCount(2);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Silently re-center into the middle copy once a slide completes
  const handleTrackTransitionEnd = useCallback(() => {
    if (trackOffset >= total * 2) {
      setAnimateTrack(false);
      setTrackOffset((prev) => prev - total);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setAnimateTrack(true))
      );
    } else if (trackOffset < total) {
      setAnimateTrack(false);
      setTrackOffset((prev) => prev + total);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setAnimateTrack(true))
      );
    }
  }, [trackOffset, total]);

  const handleNext = useCallback(() => {
    setAnimateTrack(true);
    setTrackOffset((prev) => prev + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setAnimateTrack(true);
    setTrackOffset((prev) => prev - 1);
  }, []);

  const handleJumpTo = useCallback(
    (targetIdx: number) => {
      const forwardDelta = (targetIdx - activeIndex + total) % total;
      if (forwardDelta === 0) return;
      setAnimateTrack(true);
      setTrackOffset((prev) => prev + forwardDelta);
    },
    [activeIndex, total]
  );

  // Automatically slide to the next film every 4 seconds; reset on manual change
  useEffect(() => {
    if (prefersReducedMotion || videoUrl) return;
    const id = setTimeout(handleNext, AUTO_ADVANCE_MS);
    return () => clearTimeout(id);
  }, [trackOffset, prefersReducedMotion, videoUrl, handleNext]);

  // Keyboard shortcuts: Left/Right arrows & 1–9
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
      else if (/^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < total) handleJumpTo(idx);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleNext, handlePrev, handleJumpTo, total]);

  return (
    <section
      id="top"
      aria-label="Tanuj Bhatia Films Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#080705] text-[#f3efe6]"
    >
      {/* Full-bleed atmospheric cinematic background */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTake.id}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-y-0 right-0 ${
                activeTake.shiftRight
                  ? "left-0 lg:left-[24%] xl:left-[26%]"
                  : "left-0"
              }`}
            >
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 1.03 }}
                animate={prefersReducedMotion ? { scale: 1 } : { scale: 1.08 }}
                transition={{ duration: 4, ease: "linear" }}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src={activeTake.src}
                  alt={activeTake.alt}
                  fill
                  priority
                  loading="eager"
                  sizes="100vw"
                  className={`object-cover ${activeTake.objectPos} ${activeTake.zoomClass} contrast-[1.09] brightness-[0.84] saturate-[0.8] sepia-[0.14]`}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Warm golden diagonal sunbeam piercing from upper-right canopy */}
        <div
          aria-hidden="true"
          className="absolute -top-20 right-[6%] h-[68vh] w-[52vw] rotate-[-18deg] bg-[radial-gradient(ellipse_at_top_right,rgba(244,210,130,0.30)_0%,rgba(214,162,78,0.12)_35%,transparent_72%)] blur-2xl mix-blend-screen"
        />

        {/* Deep obsidian left-to-right feathered scrim for razor-sharp headline legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#080705_0%,#080705_18%,rgba(8,7,5,0.92)_34%,rgba(8,7,5,0.56)_50%,rgba(8,7,5,0.16)_68%,rgba(8,7,5,0.18)_100%)]"
        />

        {/* Top & bottom moody cinema vignettes */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#070605]/88 via-[#070605]/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080705] via-[#080705]/72 to-transparent"
        />

        {/* Subtle warm atmospheric glow behind center-left script accent */}
        <div
          aria-hidden="true"
          className="absolute left-[14%] top-[38%] h-56 w-80 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(216,171,91,0.09)_0%,transparent_72%)] blur-2xl"
        />

        {/* Silent preload for instant switching across all films */}
        <div className="hidden" aria-hidden="true">
          {heroTakes.map((t) => (
            <Image
              key={t.id}
              src={t.src}
              alt=""
              width={16}
              height={9}
              loading="eager"
            />
          ))}
        </div>
      </div>

      {/* Main Content Grid (spacer for fixed navbar + centered hero lockup) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1480px] flex-1 items-center px-5 pt-24 pb-8 md:px-10 md:pt-28 lg:px-14">
        {/* Left Vertical Studio Rail + Interactive Slide Counter */}
        <div className="hidden md:flex flex-col items-center justify-between self-stretch pr-10 lg:pr-14 xl:pr-16 pt-4 pb-6 shrink-0">
          <div className="flex flex-col items-center gap-4">
            <span className="h-12 w-px bg-[#d8ab5b]/55" />
            <span className="font-mono text-[8.5px] tracking-[0.34em] text-[#cfc6b8]/70 uppercase [writing-mode:vertical-rl] rotate-180 select-none">
              Film Production Studio
            </span>
            <span className="h-12 w-px bg-[#d8ab5b]/55" />
          </div>

          <div className="flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.16em] tabular-nums mt-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous film"
              className="text-[#c7bfb2]/75 hover:text-[#e6c16a] transition-colors cursor-pointer p-1"
            >
              <ChevronUp className="h-3.5 w-3.5" />
            </button>
            <div className="flex flex-col items-center leading-[1.2]">
              <span className="text-[11px] text-[#f5f1e8] font-medium">
                {activeTake.code}
              </span>
              <span className="h-px w-4 bg-[#d8ab5b]/60 my-1" />
              <span className="text-[9.5px] text-[#8e8679]">
                {String(total).padStart(2, "0")}
              </span>
            </div>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next film"
              className="text-[#c7bfb2]/75 hover:text-[#e6c16a] transition-colors cursor-pointer p-1"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Center-Left Hero Typography & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-2xl"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-8 bg-[#d8ab5b]" />
            <p className="font-mono text-[10px] md:text-[10.5px] tracking-[0.34em] text-[#e8e1d5]/85 uppercase">
              Tanuj Bhatia Films
            </p>
          </div>

          {/* Main Lockup: Refined Uppercase Sans + Editorial Gold Italic Serif */}
          <h1 className="flex flex-col items-start">
            <span className="font-sans font-semibold uppercase leading-[0.96] tracking-[0.015em] text-[#f5f1e8] text-[clamp(2.7rem,6vw,5.65rem)]">
              Roll Sound
            </span>
            <span className="font-serif italic font-normal leading-[1.1] tracking-[-0.015em] bg-gradient-to-r from-[#f7dda0] via-[#e5b864] to-[#c68f40] bg-clip-text text-transparent text-[clamp(3.05rem,6.7vw,6.25rem)] pb-2 pr-4">
              And Action.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-3 max-w-md text-[14px] md:text-[16px] font-light leading-[1.6] tracking-[0.04em] text-[#cfc7ba]">
            Everything after this is a story.
          </p>

          {/* CTA Row */}
          <div className="mt-9 flex flex-wrap items-center gap-6 md:gap-8">
            <button
              type="button"
              onClick={onOpenShowreel}
              className="group inline-flex items-center gap-3.5 font-mono text-[10.5px] tracking-[0.22em] text-[#f5f1e8] uppercase hover:text-[#f2cf7e] transition-colors cursor-pointer"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e6b95c]/80 bg-[#080705]/45 text-[#f5f1e8] transition-all duration-300 group-hover:scale-105 group-hover:border-[#f2ca6b] group-hover:bg-[#f2ca6b] group-hover:text-[#0b0a09]">
                <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
              </span>
              <span>Watch Our Work</span>
            </button>

            <span
              aria-hidden="true"
              className="hidden sm:block h-7 w-px bg-[#eee9e0]/20"
            />

            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 border-b border-[#d8ab5b]/65 pb-1.5 font-mono text-[10.5px] tracking-[0.22em] text-[#f5f1e8] uppercase transition-colors hover:border-[#f2cf7e] hover:text-[#f2cf7e]"
            >
              <span>Explore Our Films</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Now Featuring Film Credit (clean, no duplicate counter on desktop) */}
          <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] tracking-[0.22em] uppercase">
            <span className="md:hidden text-[#8e8679] tabular-nums">
              {activeTake.code} / {String(total).padStart(2, "0")}
            </span>
            <span className="h-px w-5 bg-[#d8ab5b]/60 shrink-0" />
            <span className="text-[#9e9689]">Now Featuring</span>
            <span className="text-[#f2cf7e] font-medium">
              {activeTake.title}
            </span>
            <span className="hidden sm:inline text-[#857d71]">
              · {activeTake.category}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Tilted 35mm Filmstrip ("OUR UNIVERSE") */}
      <div className="relative z-20 w-full pt-2 pb-4 md:pb-5 overflow-hidden">
        {/* Right-side "OUR UNIVERSE" label floating above the filmstrip */}
        <div className="pointer-events-none mx-auto flex w-full max-w-[1480px] justify-end px-5 md:px-10 lg:px-12 mb-1">
          <div className="flex items-center gap-3">
            <span className="h-8 w-px bg-[#d8ab5b]/65" />
            <p className="font-mono text-[9.5px] leading-[1.35] tracking-[0.26em] text-[#f0e9dc]/90 uppercase text-left">
              Our
              <span className="block text-[#d8ab5b]">Universe</span>
            </p>
          </div>
        </div>

        {/* Filmstrip wrapper with circular arrow buttons pinned left & right */}
        <div className="relative w-full py-2">
          {/* Left Prev Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous filmstrip frame"
            className="absolute left-3 sm:left-5 md:left-7 top-1/2 -translate-y-1/2 z-30 flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-[#d8ab5b]/70 bg-[#090807]/75 text-[#f3efe6] backdrop-blur-sm transition-all duration-300 hover:border-[#f2ca6b] hover:bg-[#f2ca6b] hover:text-[#0b0a09] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          {/* Right Next Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next filmstrip frame"
            className="absolute right-3 sm:right-5 md:right-7 top-1/2 -translate-y-1/2 z-30 flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-[#d8ab5b]/70 bg-[#090807]/75 text-[#f3efe6] backdrop-blur-sm transition-all duration-300 hover:border-[#f2ca6b] hover:bg-[#f2ca6b] hover:text-[#0b0a09] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Tilted 35mm Celluloid Ribbon */}
          <div className="relative -mx-4 md:-mx-6 rotate-[1.4deg] bg-[#0a0907]/95 border-y border-[#c7a161]/32 shadow-[0_-12px_40px_rgba(0,0,0,0.65)]">
            {/* Viewport clipping the rolling track */}
            <div className="overflow-hidden px-12 sm:px-16 md:px-20">
              <div
                onTransitionEnd={handleTrackTransitionEnd}
                style={{
                  transform: `translate3d(-${(trackOffset * 100) / visibleCount}%, 0, 0)`,
                  transition:
                    animateTrack && !prefersReducedMotion
                      ? "transform 950ms cubic-bezier(0.22, 1, 0.36, 1)"
                      : "none",
                }}
                className="flex will-change-transform"
              >
                {stripTrack.map((frame, idx) => {
                  const isSelected = idx === trackOffset;
                  return (
                    <div
                      key={`${frame.copy}-${frame.id}`}
                      style={{ width: `${100 / visibleCount}%` }}
                      className="shrink-0"
                    >
                      {/* Top Sprocket Perforations scrolling with the film */}
                      <div
                        aria-hidden="true"
                        className="h-2.5 w-full bg-[repeating-linear-gradient(to_right,transparent_0px,transparent_8px,rgba(230,193,106,0.22)_8px,rgba(230,193,106,0.22)_18px)] my-1"
                      />

                      <div className="px-1 md:px-1.5">
                        <button
                          type="button"
                          onClick={() => handleJumpTo(frame.takeIndex)}
                          aria-label={`View ${frame.title}`}
                          className={`group relative block aspect-[16/9] w-full overflow-hidden bg-[#141210] border transition-all duration-500 cursor-pointer ${
                            isSelected
                              ? "border-[#e6c16a] shadow-[0_0_20px_rgba(230,193,106,0.28)]"
                              : "border-[#eee9e0]/15 opacity-78 hover:opacity-100 hover:border-[#d8ab5b]/70"
                          }`}
                        >
                          <Image
                            src={frame.src}
                            alt={frame.alt}
                            fill
                            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 24vw, 20vw"
                            className={`object-cover transition-transform duration-500 ${
                              frame.cropBars
                                ? "scale-[1.52] group-hover:scale-[1.58]"
                                : "scale-[1.03] group-hover:scale-[1.08]"
                            } ${
                              isSelected
                                ? "sepia-[0.06] brightness-100"
                                : "sepia-[0.22] contrast-[1.08] brightness-[0.86] group-hover:sepia-0 group-hover:brightness-100"
                            }`}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

                          <span
                            className={`pointer-events-none absolute bottom-1.5 left-2 font-mono text-[8px] tracking-[0.18em] uppercase transition-opacity duration-300 ${
                              isSelected
                                ? "text-[#f2cf7e] opacity-100"
                                : "text-[#f3efe6]/85 opacity-0 group-hover:opacity-100"
                            }`}
                          >
                            {frame.code} · {frame.title}
                          </span>

                          {/* 4-second golden countdown bar along the active filmstrip frame */}
                          {isSelected && !prefersReducedMotion && !videoUrl && (
                            <motion.span
                              key={`progress-${activeIndex}`}
                              aria-hidden="true"
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: AUTO_ADVANCE_MS / 1000,
                                ease: "linear",
                              }}
                              style={{ transformOrigin: "left center" }}
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#e6c16a]"
                            />
                          )}
                        </button>
                      </div>

                      {/* Bottom Sprocket Perforations scrolling with the film */}
                      <div
                        aria-hidden="true"
                        className="h-2.5 w-full bg-[repeating-linear-gradient(to_right,transparent_0px,transparent_8px,rgba(230,193,106,0.22)_8px,rgba(230,193,106,0.22)_18px)] my-1"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

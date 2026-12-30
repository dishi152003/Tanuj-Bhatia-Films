"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Film,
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
    zoomClass: "scale-100",
    shiftRight: true,
  },
  nda: {
    objectPos: "object-[68%_45%]",
    zoomClass: "scale-[1.34]",
    cropBars: true,
  },
  "operation-maa": {
    objectPos: "object-[58%_50%]",
    zoomClass: "scale-[1.34]",
    cropBars: true,
  },
  puqaar: {
    objectPos: "object-[62%_30%]",
    zoomClass: "scale-100",
    shiftRight: true,
  },
  police: {
    objectPos: "object-[52%_24%]",
    zoomClass: "scale-100",
    shiftRight: true,
  },
};

const DEFAULT_FRAMING: FramingPreset = {
  objectPos: "object-center",
  zoomClass: "scale-100",
  shiftRight: true,
};

const REEL_SPEED_PX_PER_SEC = 95;

export function HeroSection({ videoUrl }: HeroSectionProps) {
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

  // Duplicated track for seamless, endless GPU-accelerated marquee rolling across all 11 films
  const loopTakes = useMemo(
    () => [
      ...heroTakes.map((t, i) => ({ ...t, copy: 0, takeIndex: i })),
      ...heroTakes.map((t, i) => ({ ...t, copy: 1, takeIndex: i })),
    ],
    [heroTakes]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const nudgeRef = useRef(0);
  const hoveredRef = useRef(false);
  const activeIndexRef = useRef(0);
  const manualLockUntilRef = useRef(0);

  const activeTake = heroTakes[activeIndex] ?? heroTakes[0];

  const nudgeBySlots = useCallback(
    (slots: number) => {
      const track = trackRef.current;
      if (!track || total === 0) return;
      const slotWidth = track.scrollWidth / 2 / total;
      if (slotWidth <= 0) return;
      nudgeRef.current += slots * slotWidth;
    },
    [total]
  );

  const handleNext = useCallback(() => {
    manualLockUntilRef.current = performance.now() + 900;
    setActiveIndex((prev) => {
      const next = (prev + 1) % total;
      activeIndexRef.current = next;
      return next;
    });
    nudgeBySlots(1);
  }, [total, nudgeBySlots]);

  const handlePrev = useCallback(() => {
    manualLockUntilRef.current = performance.now() + 900;
    setActiveIndex((prev) => {
      const next = (prev - 1 + total) % total;
      activeIndexRef.current = next;
      return next;
    });
    nudgeBySlots(-1);
  }, [total, nudgeBySlots]);

  const handleJumpTo = useCallback(
    (targetIdx: number) => {
      if (targetIdx < 0 || targetIdx >= total) return;
      manualLockUntilRef.current = performance.now() + 2600;
      activeIndexRef.current = targetIdx;
      setActiveIndex(targetIdx);
    },
    [total]
  );

  // Continuous buttery-smooth 60fps infinite reel loop
  useEffect(() => {
    const track = trackRef.current;
    if (!track || total === 0) return;

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        let delta = 0;

        if (!prefersReducedMotion && !hoveredRef.current && !videoUrl) {
          delta += REEL_SPEED_PX_PER_SEC * dt;
        }

        // Smooth eased catch-up for Left/Right arrow nudges
        if (Math.abs(nudgeRef.current) > 0.5) {
          const step = nudgeRef.current * Math.min(1, dt * 8);
          delta += step;
          nudgeRef.current -= step;
        } else {
          nudgeRef.current = 0;
        }

        offsetRef.current =
          (((offsetRef.current + delta) % halfWidth) + halfWidth) % halfWidth;
        track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;

        // Keep Hero background & "Now Featuring" synced with the spotlight film in the reel
        if (now >= manualLockUntilRef.current && !hoveredRef.current) {
          const slotWidth = halfWidth / total;
          const spotlightOffset = slotWidth * 1.1;
          const idx =
            Math.floor((offsetRef.current + spotlightOffset) / slotWidth) %
            total;
          if (idx !== activeIndexRef.current) {
            activeIndexRef.current = idx;
            setActiveIndex(idx);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [total, prefersReducedMotion, videoUrl]);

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
      {/* Full-bleed atmospheric cinematic background — starts cleanly below the fixed header */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[74px] md:top-[88px] select-none overflow-hidden">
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
          <AnimatePresence initial={false}>
            <motion.div
              key={activeTake.id}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              className={`absolute inset-y-0 right-0 ${activeTake.shiftRight
                ? "left-0 lg:left-[24%] xl:left-[26%]"
                : "left-0"
                }`}
            >
              <Image
                src={activeTake.src}
                alt={activeTake.alt}
                fill
                priority
                quality={95}
                loading="eager"
                sizes="100vw"
                className={`object-cover ${activeTake.objectPos} ${activeTake.zoomClass}`}
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Seamless dark left gradient covering image left edge cleanly — zero visible seam */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#080705_0%,#080705_27%,rgba(8,7,5,0.92)_33%,rgba(8,7,5,0.48)_45%,rgba(8,7,5,0.12)_58%,transparent_72%)]"
        />

        {/* Crisp minimal top & bottom edge vignettes */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#080705]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080705]/90 via-[#080705]/40 to-transparent"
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

      {/* Main Content Grid (starts cleanly below fixed navbar + centered hero lockup) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1480px] flex-1 items-center px-5 pt-[106px] pb-8 md:px-10 md:pt-[124px] lg:px-14">
        {/* Left Vertical Studio Rail */}
        <div className="hidden md:flex flex-col items-center justify-center self-stretch pr-10 lg:pr-14 xl:pr-16 py-6 shrink-0">
          <div className="flex flex-col items-center gap-4">
            <span className="h-12 w-px bg-[#d8ab5b]/55" />
            <span className="font-mono text-[8.5px] tracking-[0.34em] text-[#cfc6b8]/70 uppercase [writing-mode:vertical-rl] rotate-180 select-none">
              Film Production Studio
            </span>
            <span className="h-12 w-px bg-[#d8ab5b]/55" />
          </div>
        </div>

        {/* Center-Left Hero Typography & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-3xl"
        >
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

          {/* Primary CTAs → Uniform Circular Gold Icons with Hairline Bars */}
          <div className="mt-9 flex flex-wrap items-center gap-5 md:gap-7">
            <a
              href="#work"
              className="group inline-flex items-center gap-3.5 font-mono text-[10.5px] tracking-[0.22em] text-[#f5f1e8] uppercase hover:text-[#f2cf7e] transition-colors whitespace-nowrap"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e6b95c]/80 bg-[#080705]/45 text-[#f5f1e8] transition-all duration-300 group-hover:scale-105 group-hover:border-[#f2ca6b] group-hover:bg-[#f2ca6b] group-hover:text-[#0b0a09]">
                <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
              </span>
              <span>Watch Our Work</span>
            </a>

            <span
              aria-hidden="true"
              className="hidden sm:block h-7 w-px bg-[#eee9e0]/22"
            />

            <a
              href="#screening"
              className="group inline-flex items-center gap-3.5 font-mono text-[10.5px] tracking-[0.22em] text-[#f5f1e8] uppercase hover:text-[#f2cf7e] transition-colors whitespace-nowrap"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e6b95c]/80 bg-[#080705]/45 text-[#f5f1e8] transition-all duration-300 group-hover:scale-105 group-hover:border-[#f2ca6b] group-hover:bg-[#f2ca6b] group-hover:text-[#0b0a09]">
                <Film className="h-4 w-4" strokeWidth={1.7} />
              </span>
              <span>Screening</span>
            </a>

            <span
              aria-hidden="true"
              className="hidden sm:block h-7 w-px bg-[#eee9e0]/22"
            />

            <a
              href="#archive"
              className="group inline-flex items-center gap-3.5 font-mono text-[10.5px] tracking-[0.22em] text-[#f5f1e8] uppercase hover:text-[#f2cf7e] transition-colors whitespace-nowrap"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e6b95c]/80 bg-[#080705]/45 text-[#f5f1e8] transition-all duration-300 group-hover:scale-105 group-hover:border-[#f2ca6b] group-hover:bg-[#f2ca6b] group-hover:text-[#0b0a09]">
                <Award className="h-4 w-4" strokeWidth={1.7} />
              </span>
              <span>Awards &amp; Archive</span>
            </a>
          </div>

          {/* Now Featuring Film Credit */}
          <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] tracking-[0.22em] uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
            <span className="md:hidden text-[#b8b0a3] tabular-nums">
              {activeTake.code} / {String(total).padStart(2, "0")}
            </span>
            <span className="h-px w-5 bg-[#d8ab5b]/70 shrink-0" />
            <span className="text-[#c5bdb0]">Now Featuring</span>
            <span className="text-[#f2cf7e] font-medium">
              {activeTake.title}
            </span>
            <span className="hidden sm:inline text-[#d5cdc0]/90">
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

          {/* Tilted 35mm Celluloid Ribbon — big thumbnails, continuously moving in an endless loop */}
          <div
            onMouseEnter={() => {
              hoveredRef.current = true;
            }}
            onMouseLeave={() => {
              hoveredRef.current = false;
            }}
            className="relative -mx-4 md:-mx-6 rotate-[1.4deg] overflow-hidden bg-[#0a0907]/95 border-y border-[#c7a161]/32 shadow-[0_-12px_40px_rgba(0,0,0,0.65)]"
          >
            <div ref={trackRef} className="flex w-max will-change-transform">
              {loopTakes.map((frame) => {
                const isSelected = frame.takeIndex === activeIndex;
                return (
                  <div
                    key={`${frame.copy}-${frame.id}`}
                    className="shrink-0 w-[62vw] sm:w-[34vw] md:w-[26vw] lg:w-[20.5vw] xl:w-[19.5vw]"
                  >
                    {/* Top Sprocket Perforations rolling with the film */}
                    <div
                      aria-hidden="true"
                      className="h-2.5 w-full bg-[repeating-linear-gradient(to_right,transparent_0px,transparent_8px,rgba(230,193,106,0.22)_8px,rgba(230,193,106,0.22)_18px)] my-1.5"
                    />

                    <div className="px-1 md:px-1.5">
                      <button
                        type="button"
                        onClick={() => handleJumpTo(frame.takeIndex)}
                        aria-label={`View ${frame.title}`}
                        className={`group relative block aspect-[16/9] w-full overflow-hidden bg-[#141210] border transition-all duration-500 cursor-pointer ${
                          isSelected
                            ? "border-[#e6c16a] shadow-[0_0_20px_rgba(230,193,106,0.3)]"
                            : "border-[#eee9e0]/15 opacity-78 hover:opacity-100 hover:border-[#d8ab5b]/70"
                        }`}
                      >
                        <Image
                          src={frame.src}
                          alt={frame.alt}
                          fill
                          sizes="(max-width: 640px) 65vw, (max-width: 1024px) 34vw, 21vw"
                          className={`object-cover transition-transform duration-300 ${
                            frame.cropBars
                              ? "scale-[1.46] group-hover:scale-[1.52]"
                              : "scale-100 group-hover:scale-[1.04]"
                          } ${
                            isSelected
                              ? "brightness-100"
                              : "brightness-[0.82] group-hover:brightness-100"
                          }`}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15" />

                        <span
                          className={`pointer-events-none absolute bottom-1.5 left-2 right-2 truncate text-left font-mono text-[8px] tracking-[0.16em] uppercase transition-opacity duration-300 ${
                            isSelected
                              ? "text-[#f2cf7e] opacity-100"
                              : "text-[#f3efe6]/85 opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          {frame.code} · {frame.title}
                        </span>
                      </button>
                    </div>

                    {/* Bottom Sprocket Perforations rolling with the film */}
                    <div
                      aria-hidden="true"
                      className="h-2.5 w-full bg-[repeating-linear-gradient(to_right,transparent_0px,transparent_8px,rgba(230,193,106,0.22)_8px,rgba(230,193,106,0.22)_18px)] my-1.5"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

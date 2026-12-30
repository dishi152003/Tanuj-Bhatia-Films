"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Aperture, Play } from "lucide-react";

const OPERATION_MAA_VIDEOS = {
  raw: {
    id: "1kPlmzURjEC67v-9a0Gw7tEUOB7XvlUuH",
    label: "Raw / Log Cut",
    fileName: "Operation maa.mp4",
    previewUrl:
      "https://drive.google.com/file/d/1kPlmzURjEC67v-9a0Gw7tEUOB7XvlUuH/preview",
  },
  graded: {
    id: "1984cZp_4jAQ1PIXC6WH_iH1_dCrB43iw",
    label: "Final Grade Master",
    fileName: "Operation maa Colour.mp4",
    previewUrl:
      "https://drive.google.com/file/d/1984cZp_4jAQ1PIXC6WH_iH1_dCrB43iw/preview",
  },
} as const;

const LENS_PRESETS = [
  { label: "50mm", radius: 115 },
  { label: "85mm", radius: 165 },
  { label: "Wide", radius: 235 },
];

type ShowcaseMode = "lens" | "raw" | "graded";

export function ColorGradeShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  const [mode, setMode] = useState<ShowcaseMode>("lens");
  const [lensRadius, setLensRadius] = useState(165);
  const [expanded, setExpanded] = useState(false);
  const [pointerActive, setPointerActive] = useState(false);
  const [coords, setCoords] = useState({ x: 52, y: 48 });
  const hasInteractedRef = useRef(false);

  // Smooth spring-driven lens center (percentage coordinates across the stage)
  const rawX = useMotionValue(52);
  const rawY = useMotionValue(48);
  const smoothX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.35 });
  const smoothY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.35 });

  // Animated aperture radius (blooms cleanly to cover full frame when expanded)
  const targetRadius = useMotionValue(165);
  const smoothRadius = useSpring(targetRadius, {
    stiffness: 190,
    damping: 26,
    mass: 0.5,
  });

  useEffect(() => {
    targetRadius.set(expanded ? 1800 : lensRadius);
  }, [expanded, lensRadius, targetRadius]);

  const clipPath = useMotionTemplate`circle(${smoothRadius}px at ${smoothX}% ${smoothY}%)`;
  const lensDiameter = useMotionTemplate`calc(${smoothRadius}px * 2)`;
  const ringLeft = useMotionTemplate`${smoothX}%`;
  const ringTop = useMotionTemplate`${smoothY}%`;

  // Subtle idle figure-8 optical patrol before the visitor interacts
  useEffect(() => {
    if (
      mode !== "lens" ||
      !isInView ||
      prefersReducedMotion ||
      expanded ||
      hasInteractedRef.current
    ) {
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const patrol = (now: number) => {
      if (hasInteractedRef.current) return;
      const t = (now - start) / 1000;
      const nx = 50 + Math.sin(t * 0.72) * 20;
      const ny = 50 + Math.sin(t * 1.44) * 9;
      rawX.set(nx);
      rawY.set(ny);
      rafId = requestAnimationFrame(patrol);
    };

    rafId = requestAnimationFrame(patrol);
    return () => cancelAnimationFrame(rafId);
  }, [mode, isInView, prefersReducedMotion, expanded, rawX, rawY]);

  const updatePointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const px = Math.min(98, Math.max(2, ((clientX - rect.left) / rect.width) * 100));
      const py = Math.min(96, Math.max(4, ((clientY - rect.top) / rect.height) * 100));
      rawX.set(px);
      rawY.set(py);
      setCoords({ x: Math.round(px), y: Math.round(py) });
    },
    [rawX, rawY]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    hasInteractedRef.current = true;
    setPointerActive(true);
    updatePointer(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    hasInteractedRef.current = true;
    setPointerActive(true);
    updatePointer(e.clientX, e.clientY);
  };

  const handleStageClick = () => {
    hasInteractedRef.current = true;
    setExpanded((prev) => !prev);
  };

  const activeVideo =
    mode === "raw"
      ? OPERATION_MAA_VIDEOS.raw
      : mode === "graded"
      ? OPERATION_MAA_VIDEOS.graded
      : null;

  return (
    <section
      ref={sectionRef}
      id="colour-suite"
      aria-label="Director's Grade Lens and Operation Maa Screening"
      className="relative w-full bg-[#0a0a09] text-[#eee9e0] py-20 md:py-28 px-5 md:px-10 lg:px-14 border-t border-[#eee9e0]/8"
    >
      <div className="mx-auto w-full max-w-[1460px]">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8 md:mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-7 bg-[#e6c16a]" />
              <p className="font-mono text-[10px] tracking-[0.26em] text-[#b48b70] uppercase">
                DI &amp; Finishing Suite · Operation Maa
              </p>
            </div>
            <h2 className="font-sans text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#f3efe6]">
              Look Through the{" "}
              <span className="font-serif text-[#e6c16a] italic font-normal">
                Final Grade
              </span>
            </h2>
            <p className="mt-3.5 text-[14px] md:text-[15px] font-light leading-relaxed text-[#a8a196]">
              Glide the optical lens across the ungraded log frame of{" "}
              <span className="text-[#f3efe6]">Operation Maa</span> to reveal the
              final DI master — click anywhere to open the full aperture, or
              stream either cut inline.
            </p>
          </div>

          {/* Unified Sliding Segmented Toggle: Grade Lens · Watch Raw · Watch Final Grade */}
          <div
            role="tablist"
            aria-label="Operation Maa view mode"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-full border border-[#eee9e0]/15 bg-[#12110f] p-1 shrink-0"
          >
            {(
              [
                { id: "lens", label: "Grade Lens", Icon: Aperture, fill: false },
                { id: "raw", label: "Watch Raw", Icon: Play, fill: true },
                {
                  id: "graded",
                  label: "Watch Final Grade",
                  Icon: Play,
                  fill: true,
                },
              ] as const
            ).map(({ id, label, Icon, fill }) => {
              const active = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    if (id !== "lens") hasInteractedRef.current = true;
                    setMode(id);
                  }}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[9px] tracking-[0.18em] uppercase whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    active
                      ? "text-[#0b0b0a] font-medium"
                      : "text-[#cfc8bc] hover:text-[#f3efe6]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="colour-suite-mode-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#e6c16a] shadow-[0_0_18px_rgba(230,193,106,0.28)]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 ${
                      fill ? "h-3 w-3 fill-current" : "h-3.5 w-3.5"
                    }`}
                  />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-bar: Lens focal-length pills OR active video telemetry */}
        {mode === "lens" ? (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[8.5px] tracking-[0.2em] text-[#7c756b] uppercase">
              {expanded
                ? "Full Aperture · Final Grade Master"
                : "Move cursor to inspect · Click frame to reveal all"}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {LENS_PRESETS.map((preset) => {
                const active = !expanded && lensRadius === preset.radius;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      hasInteractedRef.current = true;
                      setExpanded(false);
                      setLensRadius(preset.radius);
                    }}
                    className={`rounded-full border px-3.5 py-1 font-mono text-[8.5px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                      active
                        ? "border-[#e6c16a]/75 text-[#e6c16a]"
                        : "border-[#eee9e0]/15 text-[#989186] hover:border-[#b48b70] hover:text-[#f3efe6]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  hasInteractedRef.current = true;
                  setExpanded((prev) => !prev);
                }}
                className={`rounded-full border px-3.5 py-1 font-mono text-[8.5px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                  expanded
                    ? "border-[#e6c16a] bg-[#e6c16a]/15 text-[#e6c16a]"
                    : "border-[#eee9e0]/15 text-[#989186] hover:border-[#b48b70] hover:text-[#f3efe6]"
                }`}
              >
                {expanded ? "Back to Lens" : "Reveal All"}
              </button>
            </div>
          </div>
        ) : activeVideo ? (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] tracking-[0.2em] uppercase">
            <span className="text-[#e6c16a]">
              Now Playing · {activeVideo.label}
            </span>
            <span className="text-[#7c756b]">{activeVideo.fileName}</span>
          </div>
        ) : null}

        {/* Stage: Director's Optical Grade Lens OR Embedded Drive Video */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {activeVideo ? (
            <div className="relative w-full aspect-[16/9] overflow-hidden border border-[#eee9e0]/15 bg-black">
              <iframe
                key={activeVideo.id}
                src={activeVideo.previewUrl}
                title={`Operation Maa — ${activeVideo.label}`}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <div
              ref={stageRef}
              role="button"
              tabIndex={0}
              aria-label={
                expanded
                  ? "Showing full Final Grade — click to switch back to optical Grade Lens"
                  : "Move pointer across Raw frame to reveal Final Grade through the optical lens — click to reveal full frame"
              }
              onPointerMove={handlePointerMove}
              onPointerDown={handlePointerDown}
              onPointerLeave={() => setPointerActive(false)}
              onClick={handleStageClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleStageClick();
                }
              }}
              className={`relative w-full aspect-[2.39/1] overflow-hidden border border-[#eee9e0]/12 bg-[#141311] select-none touch-none focus:outline-none focus:ring-1 focus:ring-[#e6c16a]/60 ${
                expanded ? "cursor-zoom-out" : "cursor-none"
              }`}
            >
              {/* Base Layer: RAW / LOG ungraded camera cut */}
              <Image
                src="/images/drive/operation-maa-log.jpg"
                alt="Operation Maa — raw ungraded log frame"
                fill
                draggable={false}
                sizes="(max-width: 1460px) 100vw, 1460px"
                className="object-cover object-center pointer-events-none"
              />

              {/* Subtle cool desaturation dim on outer raw canvas so the golden lens pops */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-[#080706]/18 transition-opacity duration-500 ${
                  expanded ? "opacity-0" : "opacity-100"
                }`}
              />

              {/* Top Layer: FINAL GRADED master clipped dynamically inside the circular lens */}
              <motion.div
                style={{ clipPath }}
                className="pointer-events-none absolute inset-0 will-change-[clip-path]"
              >
                <Image
                  src="/images/drive/operation-maa-colour.jpg"
                  alt="Operation Maa — final colour-graded frame"
                  fill
                  draggable={false}
                  sizes="(max-width: 1460px) 100vw, 1460px"
                  className="object-cover object-center pointer-events-none"
                />
              </motion.div>

              {/* Optical Cinema Lens Reticle Ring */}
              <motion.div
                aria-hidden="true"
                style={{
                  left: ringLeft,
                  top: ringTop,
                  width: lensDiameter,
                  height: lensDiameter,
                }}
                className={`pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e6c16a]/90 shadow-[0_0_40px_rgba(230,193,106,0.22),inset_0_0_24px_rgba(0,0,0,0.2)] transition-opacity duration-300 ${
                  expanded ? "opacity-0" : "opacity-100"
                }`}
              >
                {/* Inner fine aperture ring */}
                <span className="absolute inset-2.5 rounded-full border border-[#f3efe6]/20" />

                {/* Optical tick marks at N / S / E / W */}
                <span className="absolute top-0 left-1/2 -translate-x-1/2 h-3 w-px bg-[#e6c16a]" />
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-3 w-px bg-[#e6c16a]" />
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-px bg-[#e6c16a]" />
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-px bg-[#e6c16a]" />

                {/* Center subtle optical crosshair dot */}
                <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e6c16a]/85 shadow-[0_0_8px_rgba(230,193,106,0.8)]" />

                {/* Floating badge beneath the lens rim */}
                <span className="hidden sm:inline-flex items-center gap-1.5 absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#e6c16a]/45 bg-[#0b0b0a]/85 px-2.5 py-0.5 font-mono text-[8px] tracking-[0.2em] text-[#e6c16a] uppercase backdrop-blur-sm">
                  <span>Final Grade · DI</span>
                </span>
              </motion.div>

              {/* Subtle top & bottom vignettes for crisp HUD labels */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/55 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Top-left RAW / LOG badge */}
              <span
                className={`pointer-events-none absolute top-3.5 left-4 md:top-5 md:left-5 z-20 rounded-full border border-[#f3efe6]/30 bg-[#0b0b0a]/70 px-3 py-1 font-mono text-[8px] md:text-[9px] tracking-[0.2em] text-[#f3efe6]/90 uppercase backdrop-blur-sm transition-opacity duration-300 ${
                  expanded ? "opacity-0" : "opacity-100"
                }`}
              >
                Base · Raw Log
              </span>

              {/* Top-right FINAL GRADE badge */}
              <span className="pointer-events-none absolute top-3.5 right-4 md:top-5 md:right-5 z-20 rounded-full border border-[#e6c16a]/55 bg-[#0b0b0a]/75 px-3 py-1 font-mono text-[8px] md:text-[9px] tracking-[0.2em] text-[#e6c16a] uppercase backdrop-blur-sm">
                {expanded ? "Full Frame · Final Grade" : "Inside Lens · Final Grade"}
              </span>

              {/* Bottom telemetry */}
              <div className="pointer-events-none absolute inset-x-4 md:inset-x-5 bottom-3.5 md:bottom-4 z-20 flex items-center justify-between font-mono text-[8px] md:text-[9px] tracking-[0.18em] text-[#f3efe6]/85 uppercase tabular-nums">
                <span>Operation Maa · 2.39:1</span>
                <span>
                  {expanded
                    ? "Click to restore lens"
                    : pointerActive
                    ? `Focus X:${String(coords.x).padStart(2, "0")} Y:${String(coords.y).padStart(2, "0")}`
                    : "Click frame for full grade"}
                </span>
              </div>
            </div>
          )}

          <p className="mt-4 flex items-center justify-between gap-4 font-mono text-[9px] tracking-[0.2em] text-[#6d675e] uppercase">
            <span>
              {activeVideo
                ? "Switch between Grade Lens, Raw Cut, and Final Grade above"
                : "Glide pointer or touch to inspect · Use 50mm / 85mm / Wide to resize lens"}
            </span>
            <span className="hidden sm:inline">
              Source: Operation maa.mp4 → Operation maa Colour.mp4
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

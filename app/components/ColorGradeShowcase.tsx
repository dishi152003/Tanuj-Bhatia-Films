"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";

const PRESETS = [
  { label: "Raw / Log", value: 100 },
  { label: "Split 50/50", value: 50 },
  { label: "Final Grade", value: 0 },
];

export function ColorGradeShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  // `splitPct` represents the left portion showing the RAW / LOG frame (0 = all graded, 100 = all log)
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const hasInteractedRef = useRef(false);

  // Subtle one-time preview sweep when the section first enters view
  useEffect(() => {
    if (!isInView || prefersReducedMotion || hasInteractedRef.current) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 1400;

    const animate = (now: number) => {
      if (hasInteractedRef.current) return;
      const t = Math.min(1, (now - start) / duration);
      // Gentle sinusoidal nudge: 50 -> 34 -> 66 -> 50
      const ease = Math.sin(t * Math.PI);
      const wave = Math.sin(t * Math.PI * 2) * 16 * ease;
      setSplitPct(50 - wave);
      if (t < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setSplitPct(50);
      }
    };

    const timer = setTimeout(() => {
      rafId = requestAnimationFrame(animate);
    }, 300);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [isInView, prefersReducedMotion]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.min(100, Math.max(0, next)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    hasInteractedRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    hasInteractedRef.current = true;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplitPct((v) => Math.max(0, v - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplitPct((v) => Math.min(100, v + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSplitPct(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setSplitPct(100);
    }
  };

  const rounded = Math.round(splitPct);

  return (
    <section
      ref={sectionRef}
      id="colour-suite"
      aria-label="Colour Grading Before and After Comparison"
      className="relative w-full bg-[#0a0a09] text-[#eee9e0] py-20 md:py-28 px-5 md:px-10 lg:px-14 border-t border-[#eee9e0]/8"
    >
      <div className="mx-auto w-full max-w-[1460px]">
        {/* Header Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#b48b70] uppercase">
              DI &amp; Finishing Suite · Operation Maa
            </p>
            <h2 className="mt-3 font-sans text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#f3efe6]">
              From Raw Frame to{" "}
              <span className="text-[#e6c16a] italic font-normal">
                Final Grade
              </span>
            </h2>
            <p className="mt-3.5 text-[14px] md:text-[15px] font-light leading-relaxed text-[#a8a196]">
              Drag across the frame to compare the original ungraded camera cut
              against the final colour-graded theatrical master of{" "}
              <span className="text-[#f3efe6]">Operation Maa</span>.
            </p>
          </div>

          {/* Preset jump pills */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {PRESETS.map((preset) => {
              const active = Math.abs(rounded - preset.value) <= 2;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    hasInteractedRef.current = true;
                    setSplitPct(preset.value);
                  }}
                  className={`rounded-full border px-4 py-1.5 font-mono text-[9px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                    active
                      ? "border-[#e6c16a] bg-[#e6c16a] text-[#0b0b0a] font-medium"
                      : "border-[#eee9e0]/18 text-[#cfc8bc] hover:border-[#b48b70] hover:text-[#f3efe6]"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2.39:1 Anamorphic Interactive Before/After Stage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            ref={stageRef}
            data-cursor="DRAG"
            role="slider"
            tabIndex={0}
            aria-label="Compare raw log frame and final colour grade"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={rounded}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className={`relative w-full aspect-[2.39/1] overflow-hidden border border-[#eee9e0]/12 bg-[#141311] select-none touch-none focus:outline-none focus:ring-1 focus:ring-[#e6c16a]/60 ${
              dragging ? "cursor-grabbing" : "cursor-ew-resize"
            }`}
          >
            {/* Base Layer: FINAL GRADED frame (fills whole stage) */}
            <Image
              src="/images/drive/operation-maa-colour.jpg"
              alt="Operation Maa — final colour-graded frame"
              fill
              draggable={false}
              sizes="(max-width: 1460px) 100vw, 1460px"
              className="object-cover object-center pointer-events-none"
            />

            {/* Top Clipped Layer: RAW / LOG ungraded frame */}
            <div
              style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              className="absolute inset-0 pointer-events-none will-change-[clip-path]"
            >
              <Image
                src="/images/drive/operation-maa-log.jpg"
                alt="Operation Maa — raw ungraded log frame"
                fill
                draggable={false}
                sizes="(max-width: 1460px) 100vw, 1460px"
                className="object-cover object-center pointer-events-none"
              />
            </div>

            {/* Subtle top/bottom vignette for label legibility */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent" />

            {/* Top-left RAW / LOG badge */}
            <span
              style={{ opacity: splitPct > 10 ? 1 : 0 }}
              className="pointer-events-none absolute top-3.5 left-4 md:top-5 md:left-5 z-20 rounded-full border border-[#f3efe6]/30 bg-[#0b0b0a]/70 px-3 py-1 font-mono text-[8px] md:text-[9px] tracking-[0.2em] text-[#f3efe6]/90 uppercase backdrop-blur-sm transition-opacity duration-200"
            >
              Raw · Log
            </span>

            {/* Top-right FINAL GRADE badge */}
            <span
              style={{ opacity: splitPct < 90 ? 1 : 0 }}
              className="pointer-events-none absolute top-3.5 right-4 md:top-5 md:right-5 z-20 rounded-full border border-[#e6c16a]/55 bg-[#0b0b0a]/75 px-3 py-1 font-mono text-[8px] md:text-[9px] tracking-[0.2em] text-[#e6c16a] uppercase backdrop-blur-sm transition-opacity duration-200"
            >
              Final Grade · DI
            </span>

            {/* Vertical Wipe Divider + Draggable Cinema Handle */}
            <div
              style={{ left: `${splitPct}%` }}
              className="pointer-events-none absolute inset-y-0 z-30 -translate-x-1/2 flex flex-col items-center justify-center"
            >
              <div className="h-full w-[1.5px] bg-[#e6c16a] shadow-[0_0_12px_rgba(230,193,106,0.65)]" />
              <div
                className={`absolute top-1/2 -translate-y-1/2 flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full border border-[#e6c16a] bg-[#0b0b0a]/88 text-[#e6c16a] backdrop-blur-sm shadow-[0_0_24px_rgba(0,0,0,0.7)] transition-transform duration-150 ${
                  dragging ? "scale-110 bg-[#e6c16a] text-[#0b0b0a]" : ""
                }`}
              >
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Bottom bar telemetry */}
            <div className="pointer-events-none absolute inset-x-4 md:inset-x-5 bottom-3.5 md:bottom-4 z-20 flex items-center justify-between font-mono text-[8px] md:text-[9px] tracking-[0.18em] text-[#f3efe6]/85 uppercase tabular-nums">
              <span>Operation Maa · 2.39:1</span>
              <span>
                {rounded}% Log · {100 - rounded}% Graded
              </span>
            </div>
          </div>

          <p className="mt-4 flex items-center justify-between gap-4 font-mono text-[9px] tracking-[0.2em] text-[#6d675e] uppercase">
            <span>Drag handle or press ← / → keys to compare</span>
            <span className="hidden sm:inline">
              Source: Operation maa.mp4 → Operation maa Colour.mp4
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TOTAL_WORDS = 8;
const WORD_STEP = 0.84 / TOTAL_WORDS;
const WORD_WINDOW = WORD_STEP * 1.65;
const FADED_OPACITY = 0.22;

interface ScrollWordProps {
  children: React.ReactNode;
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean | null;
  className?: string;
  style?: React.CSSProperties;
}

function ScrollWord({
  children,
  index,
  progress,
  reducedMotion,
  className = "",
  style,
}: ScrollWordProps) {
  const start = 0.04 + index * WORD_STEP;
  const end = Math.min(1, start + WORD_WINDOW);
  const opacity = useTransform(progress, [start, end], [FADED_OPACITY, 1]);

  return (
    <motion.span
      style={{
        ...style,
        opacity: reducedMotion ? 1 : opacity,
      }}
      className={`inline-block will-change-[opacity] ${className}`}
    >
      {children}
    </motion.span>
  );
}

interface CinemaPillProps {
  src: string;
  alt: string;
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean | null;
  bgClass: string;
}

function CinemaPill({
  src,
  alt,
  index,
  progress,
  reducedMotion,
  bgClass,
}: CinemaPillProps) {
  const start = 0.04 + index * WORD_STEP - 0.08;
  const end = Math.min(1, start + WORD_WINDOW + 0.14);
  const frameOpacity = useTransform(progress, [start, end], [0.28, 0.96]);
  const frameScale = useTransform(progress, [start, end], [1.22, 1.02]);
  const containerOpacity = useTransform(progress, [start, end], [0.55, 1]);

  return (
    <motion.a
      href="#work"
      data-cursor="FRAME"
      aria-label={`View films — ${alt}`}
      style={{ opacity: reducedMotion ? 1 : containerOpacity }}
      className={`group relative h-[clamp(2.2rem,6.1vw,5.7rem)] w-[clamp(4.6rem,13.4vw,12.8rem)] shrink-0 overflow-hidden rounded-full border border-[#b86f42]/75 transition-all duration-500 hover:border-[#e6c16a] hover:scale-[1.06] hover:shadow-[0_0_32px_rgba(230,193,106,0.22)] ${bgClass}`}
    >
      <motion.div
        style={
          reducedMotion
            ? { opacity: 0.9, scale: 1 }
            : { opacity: frameOpacity, scale: frameScale }
        }
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="220px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </motion.div>

      {/* Tiny warm film scanline & corner dot */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/10" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-3 h-1 w-1 rounded-full bg-[#e6c16a]/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </motion.a>
  );
}

export function ManifestoBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [timecode, setTimecode] = useState("00:00:24:12");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 62%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.28,
  });

  // Opposite subtle anamorphic horizontal parallax across the 4 lines
  const line1X = useTransform(smoothProgress, [0, 1], [-18, 12]);
  const line2X = useTransform(smoothProgress, [0, 1], [16, -12]);
  const line3X = useTransform(smoothProgress, [0, 1], [-14, 14]);
  const line4X = useTransform(smoothProgress, [0, 1], [-14, 10]);

  // "STORIES." outline wipes smoothly into luminous gold as you finish scrolling
  const storiesFillClip = useTransform(
    smoothProgress,
    [0.64, 0.96],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]
  );

  useEffect(() => {
    let totalFrames = 24 * 24 + 12;
    const id = setInterval(() => {
      totalFrames += 1;
      const ff = totalFrames % 24;
      const totalSec = Math.floor(totalFrames / 24);
      const ss = totalSec % 60;
      const mm = Math.floor(totalSec / 60) % 60;
      const hh = Math.floor(totalSec / 3600) % 24;
      const pad = (n: number) => String(n).padStart(2, "0");
      setTimecode(`${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`);
    }, 1000 / 24);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio statement"
      className="relative w-full bg-[#0b0b0a] text-[#f3efe6] px-5 md:px-10 lg:px-14 py-14 md:py-22 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1460px]">
        {/* Top hairline meta row */}
        <div className="flex items-center justify-between border-b border-[#f3efe6]/12 pb-4 font-mono text-[9px] md:text-[10px] tracking-[0.22em] uppercase">
          <span className="text-[#f3efe6]/75">Tanuj Bhatia Films</span>
          <div className="flex items-center gap-2.5 tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-[#eb2f59] animate-pulse" />
            <span className="text-[#ff6b8a]">REC</span>
            <span className="text-[#f3efe6]/75">{timecode}</span>
          </div>
        </div>

        {/* Monumental 4-line statement with scroll reveal, parallax & glowing cinema windows */}
        <div className="py-12 md:py-16 lg:py-20 flex flex-col gap-1.5 sm:gap-2 md:gap-3">
          {/* Line 1 */}
          <motion.h2
            style={prefersReducedMotion ? undefined : { x: line1X }}
            className="flex flex-wrap gap-x-[0.24em] font-sans font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#f3efe6] text-[clamp(2.15rem,6.9vw,6.8rem)] will-change-transform"
          >
            {["We", "don’t", "just", "shoot"].map((word, idx) => (
              <ScrollWord
                key={`${word}-${idx}`}
                index={idx}
                progress={smoothProgress}
                reducedMotion={prefersReducedMotion}
              >
                {word}
              </ScrollWord>
            ))}
          </motion.h2>

          {/* Line 2: indented glowing Army frame pill + FRAMES. */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: line2X }}
            className="flex items-center gap-3 sm:gap-5 pl-[6%] sm:pl-[8%] will-change-transform"
          >
            <CinemaPill
              src="/images/drive/army.jpg"
              alt="The Brave Gorkha film frame"
              index={4}
              progress={smoothProgress}
              reducedMotion={prefersReducedMotion}
              bgClass="bg-[#162b28]"
            />
            <ScrollWord
              index={4}
              progress={smoothProgress}
              reducedMotion={prefersReducedMotion}
              className="font-sans font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#f3efe6] text-[clamp(2.15rem,6.9vw,6.8rem)]"
            >
              Frames.
            </ScrollWord>
          </motion.div>

          {/* Line 3: WE DIRECT + glowing Operation Maa frame pill */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: line3X }}
            className="flex items-center gap-3 sm:gap-5 will-change-transform"
          >
            <span className="flex gap-x-[0.24em] font-sans font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#f3efe6] text-[clamp(2.15rem,6.9vw,6.8rem)] whitespace-nowrap">
              <ScrollWord
                index={5}
                progress={smoothProgress}
                reducedMotion={prefersReducedMotion}
              >
                We
              </ScrollWord>
              <ScrollWord
                index={6}
                progress={smoothProgress}
                reducedMotion={prefersReducedMotion}
              >
                direct
              </ScrollWord>
            </span>
            <CinemaPill
              src="/images/drive/operation-maa-colour.jpg"
              alt="Operation Maa graded frame"
              index={6}
              progress={smoothProgress}
              reducedMotion={prefersReducedMotion}
              bgClass="bg-[#361b14]"
            />
          </motion.div>

          {/* Line 4: STORIES. anchored left, small intro + THE STUDIO → on the right */}
          <div className="mt-4 sm:mt-6 md:mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            {/* Left side: Monumental STORIES. filling left-to-right with gold */}
            <motion.div
              style={prefersReducedMotion ? undefined : { x: line4X }}
              className="md:col-span-6 lg:col-span-7 flex md:justify-start will-change-transform"
            >
              <div className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="block font-sans font-bold uppercase leading-[0.88] tracking-[-0.03em] text-transparent text-[clamp(2.4rem,6.9vw,6.8rem)] whitespace-nowrap select-none"
                  style={{
                    WebkitTextStroke: "1.4px rgba(243, 239, 230, 0.32)",
                  }}
                >
                  Stories.
                </span>
                <motion.span
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { clipPath: storiesFillClip }
                  }
                  className="pointer-events-none absolute inset-0 block font-sans font-bold uppercase leading-[0.88] tracking-[-0.03em] text-[#e6c16a] text-[clamp(2.4rem,6.9vw,6.8rem)] whitespace-nowrap will-change-[clip-path]"
                >
                  Stories.
                </motion.span>
              </div>
            </motion.div>

            {/* Right side: Intro copy + Exposure telemetry + THE STUDIO → */}
            <div className="md:col-span-6 lg:col-span-5 space-y-5 md:ml-auto">
              <p className="text-[14px] md:text-[15.5px] font-light leading-[1.68] tracking-[-0.01em] text-[#cfc8bc] max-w-[490px]">
                Founded in 2020, Tanuj Bhatia Films is a full-spectrum film
                production house crafting impactful visual stories for brands,
                audiences, and culture. We produce{" "}
                <a
                  href="#work"
                  className="text-[#f3efe6] border-b border-[#e6c16a]/40 hover:border-[#e6c16a] hover:text-[#e6c16a] transition-colors"
                >
                  documentaries
                </a>
                ,{" "}
                <a
                  href="#work"
                  className="text-[#f3efe6] border-b border-[#e6c16a]/40 hover:border-[#e6c16a] hover:text-[#e6c16a] transition-colors"
                >
                  commercials
                </a>
                ,{" "}
                <a
                  href="#work"
                  className="text-[#f3efe6] border-b border-[#e6c16a]/40 hover:border-[#e6c16a] hover:text-[#e6c16a] transition-colors"
                >
                  OTT series
                </a>
                , and{" "}
                <a
                  href="#work"
                  className="text-[#f3efe6] border-b border-[#e6c16a]/40 hover:border-[#e6c16a] hover:text-[#e6c16a] transition-colors"
                >
                  short films
                </a>{" "}
                that linger long after the credits roll.
              </p>

              <div className="relative z-20 flex flex-wrap items-center justify-between gap-5 max-w-[490px] pt-1">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#f3efe6]/85 uppercase transition-colors hover:text-[#e6c16a] shrink-0"
                >
                  <span>The Studio</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

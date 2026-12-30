"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import { PLATFORMS, FILM_PROJECTS } from "../data/studio";

interface StudioManifestoProps {
  onOpenInquiry?: (subject?: string) => void;
}

const HERO_SLIDES = [
  {
    src: "/images/archive/p01.jpg",
    alt: "Tanuj Bhatia Films crew with cadets at Sudan Block, National Defence Academy",
    caption: "Sudan Block · 75 Years of NDA",
    objectPos: "object-[62%_38%]",
  },
  {
    src: "/images/archive/p06.jpg",
    alt: "Night unit portrait in front of Sudan Block illuminated in the Indian tricolour",
    caption: "Night Unit · NDA Tricolour",
    objectPos: "object-center",
  },
  {
    src: "/images/archive/p07.jpg",
    alt: "On location in the mountains with full cinema camera crew",
    caption: "On Location · Mountain Unit",
    objectPos: "object-center",
  },
  {
    src: "/images/archive/p30.jpg",
    alt: "Director Tanuj Bhatia framing a shot on the camera monitor between takes",
    caption: "On Set · Director at Monitor",
    objectPos: "object-[58%_24%]",
  },
  {
    src: "/images/archive/p34.jpg",
    alt: "Team Tanuj Bhatia Films at DPIFF 2024 Red Carpet",
    caption: "DPIFF 2024 · Red Carpet",
    objectPos: "object-[55%_22%]",
  },
];

const CREDENTIALS = [
  {
    value: "2020",
    label: "Year Founded",
    note: "Mumbai & Delhi",
  },
  {
    value: "72nd NFA",
    label: "National Film Award",
    note: "Silver Lotus · Best Editing",
  },
  {
    value: String(FILM_PROJECTS.length),
    label: "Showcase Films",
    note: "Docs · Commercials · Shorts",
  },
  {
    value: "6+",
    label: "Broadcast & OTT",
    note: "Netflix · Prime · Zee5 · JioHotstar",
  },
];

const PILLARS = [
  {
    num: "01",
    title: "Identities With Soul",
    detail:
      "We treat every brand, institution, and subject as a living human story — never a checklist.",
  },
  {
    num: "02",
    title: "Craft & Access",
    detail:
      "Hands-on filmmaking from field research and principal photography to DI colour finishing.",
  },
  {
    num: "03",
    title: "Stories That Stay",
    detail:
      "Built for emotion, adrenaline, and meaning that lingers long after the screen fades to black.",
  },
];

const RECOGNITION = [
  {
    event: "72nd National Film Awards",
    detail: "Silver Lotus · Best Editing (Non-Feature)",
    work: "75 Years of NDA",
  },
  {
    event: "Asian Television Awards",
    detail: "International Documentary Recognition",
    work: "Operation Maa",
  },
  {
    event: "Asian Academy Creative Awards",
    detail: "Regional & Craft Excellence",
    work: "Operation Maa",
  },
  {
    event: "DPIFF 2024 · MIFF",
    detail: "1st Runner Up & Official Selection",
    work: "75 Years of NDA · Operation Maa",
  },
];

export function StudioManifesto(_props: StudioManifestoProps) {
  void _props;
  const prefersReducedMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  const activeSlide = HERO_SLIDES[slideIdx] ?? HERO_SLIDES[0];

  return (
    <section
      id="about"
      aria-label="About Tanuj Bhatia Films"
      className="scroll-mt-20 w-full bg-[#0d0c0b] text-[#eee9e0] pb-16 md:pb-24"
    >
      {/* Full-Bleed Cinema Hero with Auto-Cycling Real On-Set Backdrops (every 3s) */}
      <div className="relative w-full min-h-[76svh] md:min-h-[82svh] flex flex-col justify-between overflow-hidden bg-[#0a0908] border-b border-[#eee9e0]/12">
        {/* Background Cross-Dissolving On-Set Stills */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSlide.src}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.9, ease: [0.4, 0, 0.2, 1] },
                scale: { duration: 3.2, ease: "linear" },
              }}
              className="absolute inset-0"
            >
              <Image
                src={activeSlide.src}
                alt={activeSlide.alt}
                fill
                priority={slideIdx === 0}
                loading="eager"
                sizes="100vw"
                className={`object-cover ${activeSlide.objectPos} grayscale-[0.42] brightness-[0.68] contrast-[1.08]`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Left-heavy editorial scrim so headline pops effortlessly while crew stays vivid on right */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(11,10,9,0.95) 0%, rgba(11,10,9,0.82) 38%, rgba(11,10,9,0.44) 68%, rgba(11,10,9,0.34) 100%)",
            }}
          />
          {/* Top & bottom seamless fades */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0d0c0b] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0d0c0b] via-[#0d0c0b]/78 to-transparent" />
          {/* Subtle warm champagne atmospheric sheen */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 46% 42% at 24% 48%, rgba(230,193,106,0.09) 0%, transparent 72%)",
            }}
          />
        </div>

        {/* Subtle gold viewfinder corner ticks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-5 md:inset-8 z-10 hidden sm:block"
        >
          <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[#e6c16a]/55" />
          <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-[#e6c16a]/55" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#e6c16a]/35" />
          <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#e6c16a]/35" />
        </div>

        {/* Hero Copy Block */}
        <div className="relative z-20 mx-auto flex flex-1 w-full max-w-[1460px] flex-col justify-center px-5 md:px-10 lg:px-14 pt-16 pb-12 md:pt-20 md:pb-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3.5 mb-5">
              <span className="h-px w-8 bg-[#e6c16a]" />
              <p className="font-mono text-[10.5px] tracking-[0.26em] text-[#e6c16a] uppercase">
                About · Est. 2020 · Mumbai &amp; Delhi
              </p>
            </div>

            <h1 className="font-sans text-[clamp(2.8rem,6.2vw,5.6rem)] font-light leading-[1.01] tracking-[-0.034em] text-[#faf7f0] drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)]">
              Stories built to outlive the{" "}
              <span className="font-serif italic font-normal text-[#f2cf7e]">
                credits.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[16px] md:text-[18px] font-light leading-[1.68] text-[#e0d9cc]">
              Tanuj Bhatia Films (TBF) is a full-spectrum film production house
              that transforms ideas into impactful audio-visual stories.{" "}
              <span className="text-[#faf7f0] font-normal">
                We don&apos;t just produce films &mdash; we cultivate them.
              </span>
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#core-philosophy"
                className="group inline-flex items-center gap-3 rounded-full bg-[#e6c16a] px-7 py-3.5 font-mono text-[10.5px] font-medium tracking-[0.2em] text-[#0b0b0a] uppercase transition-all duration-300 hover:bg-[#f2d488] hover:shadow-[0_0_28px_rgba(230,193,106,0.32)]"
              >
                <span>Our Philosophy</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <Link
                href="/team"
                className="inline-flex items-center gap-2 border-b border-[#eee9e0]/40 pb-1 font-mono text-[10.5px] tracking-[0.2em] text-[#f3efe6] uppercase transition-colors hover:border-[#f2cf7e] hover:text-[#f2cf7e]"
              >
                <span>Meet The Team</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom 35mm Celluloid Credits Strip — Cinema-Native Credentials */}
        <div className="relative z-20 w-full border-t border-[#e6c16a]/22 bg-[#080706]/90 backdrop-blur-md">
          {/* Subtle top 35mm sprocket perforations */}
          <div
            aria-hidden="true"
            className="h-2.5 w-full opacity-30"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='38' height='10' viewBox='0 0 38 10'%3E%3Crect x='11' y='1.5' width='16' height='7' rx='2' fill='%23e6c16a'/%3E%3C/svg%3E\")",
              backgroundRepeat: "repeat-x",
              backgroundSize: "38px 100%",
            }}
          />

          <div className="mx-auto grid w-full max-w-[1460px] grid-cols-2 lg:grid-cols-4 border-y border-[#eee9e0]/10">
            {CREDENTIALS.map((stat, idx) => {
              const isHighlight = idx === 1;
              return (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.5 }}
                  className={`group relative px-5 py-6 md:px-7 md:py-7 lg:px-8 transition-colors duration-300 ${
                    isHighlight
                      ? "bg-[#e6c16a]/[0.07]"
                      : "hover:bg-[#eee9e0]/[0.03]"
                  } ${
                    idx % 2 === 1 ? "border-l border-[#eee9e0]/10" : ""
                  } ${
                    idx >= 2
                      ? "border-t border-[#eee9e0]/10 lg:border-t-0 lg:border-l"
                      : ""
                  }`}
                >
                  {/* Delicate top-left frame tick */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-2.5 left-2.5 h-2 w-2 border-t border-l transition-colors duration-300 ${
                      isHighlight
                        ? "border-[#e6c16a]/75"
                        : "border-[#eee9e0]/20 group-hover:border-[#e6c16a]/60"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[8.5px] tracking-[0.22em] text-[#8f887d] uppercase tabular-nums">
                      FR.0{idx + 1}
                    </span>
                    <span className="font-mono text-[8.5px] tracking-[0.2em] text-[#e6c16a]/90 uppercase">
                      {stat.label}
                    </span>
                  </div>

                  <p
                    className={`font-serif italic font-normal text-[clamp(2rem,3.4vw,3.15rem)] leading-[0.98] tracking-[-0.02em] tabular-nums transition-colors duration-300 ${
                      isHighlight
                        ? "text-[#f2cf7e]"
                        : "text-[#f5f1e8] group-hover:text-[#f2cf7e]"
                    }`}
                  >
                    {stat.value}
                  </p>

                  <p className="mt-2.5 text-[12px] md:text-[12.5px] font-light tracking-[0.01em] text-[#9e9689]">
                    {stat.note}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Subtle bottom 35mm sprocket perforations */}
          <div
            aria-hidden="true"
            className="h-2.5 w-full opacity-30"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='38' height='10' viewBox='0 0 38 10'%3E%3Crect x='11' y='1.5' width='16' height='7' rx='2' fill='%23e6c16a'/%3E%3C/svg%3E\")",
              backgroundRepeat: "repeat-x",
              backgroundSize: "38px 100%",
            }}
          />
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14">
        {/* Director Spotlight + Studio Narrative */}
        <div className="grid grid-cols-1 gap-12 pt-20 md:pt-28 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Sticky Director Portrait */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-6 bg-[#e6c16a]" />
              <p className="font-mono text-[10px] tracking-[0.26em] text-[#e6c16a] uppercase">
                Founder &amp; Director
              </p>
            </div>

            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-2xl border border-[#eee9e0]/12 bg-[#11100e] shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
            >
              <div className="relative aspect-[4/4.7] w-full overflow-hidden bg-[#0a0908]">
                <Image
                  src="/images/team/tanuj-bhatia.png"
                  alt="Tanuj Bhatia — Founder & Director"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-[50%_18%] grayscale contrast-[1.08] brightness-[0.96] transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5"
                >
                  <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-[#e6c16a]/70" />
                  <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-[#e6c16a]/70" />
                  <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#e6c16a]/70" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#e6c16a]/70" />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807]/90 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-[9.5px] tracking-[0.22em] text-[#e6c16a] uppercase">
                    Founder &amp; Director
                  </p>
                  <p className="mt-1 font-sans text-2xl md:text-[28px] font-light tracking-[-0.025em] text-[#faf7f0]">
                    Tanuj Bhatia
                  </p>
                </div>
              </div>

              <figcaption className="p-6 space-y-5 border-t border-[#eee9e0]/10">
                <p className="text-[14px] font-light leading-[1.68] text-[#b4ada2]">
                  Writer, director, and storyteller recognised at the 72nd
                  National Film Awards, Asian Television Awards, Asian Academy
                  Creative Awards, DPIFF 2024, and MIFF.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {["Documentary", "Commercials", "OTT Series"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#eee9e0]/15 bg-[#eee9e0]/[0.03] px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-[#dcd5c9] uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-1 border-t border-[#eee9e0]/10 flex items-center justify-between">
                  <Link
                    href="/team"
                    className="group inline-flex items-center gap-2 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#e6c16a] uppercase hover:text-[#f7d889] transition-colors"
                  >
                    <span>Meet The Crew</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/#work"
                    className="pt-3 font-mono text-[9.5px] tracking-[0.18em] text-[#989186] uppercase hover:text-[#eee9e0] transition-colors"
                  >
                    Films ↗
                  </Link>
                </div>
              </figcaption>
            </motion.figure>
          </div>

          {/* Right: Editorial Narrative, 3 Craft Pillars & BTS Moment */}
          <div className="lg:col-span-7 lg:col-start-6 space-y-14">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="space-y-7 lg:pt-9"
            >
              <p className="text-[clamp(1.35rem,2.35vw,1.9rem)] font-light leading-[1.48] tracking-[-0.02em] text-[#f5f1e8]">
                Rooted in the power of cinema, we craft films that represent our
                clients not merely as brands, but as{" "}
                <span className="font-serif italic text-[#f2cf7e]">
                  identities with soul.
                </span>{" "}
                For audiences, we create immersive experiences &mdash; emotion,
                adrenaline, and impact that lingers long after the credits roll.
              </p>

              <p className="text-[16px] md:text-[17.5px] font-light leading-[1.78] text-[#b4ada2]">
                Backed by an exceptionally talented team with years of hands-on
                filmmaking expertise, TBF has delivered award-winning
                commercials, shows, and films across leading platforms including{" "}
                <span className="font-normal text-[#f5f1e8]">
                  Netflix, Amazon Prime, Zee, and JioHotstar
                </span>
                .
              </p>
            </motion.div>

            {/* 3 Craft Pillars */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 border-t border-[#eee9e0]/12 pt-10">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="group space-y-3 border-t border-[#e6c16a]/30 sm:border-t-0 pt-5 sm:pt-0"
                >
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#e6c16a] tabular-nums">
                    {pillar.num}
                  </span>
                  <h2 className="text-[18px] font-normal tracking-[-0.015em] text-[#f5f1e8]">
                    {pillar.title}
                  </h2>
                  <p className="text-[14px] font-light leading-[1.68] text-[#9e9689]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean BTS Direction & Finishing Frame */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="overflow-hidden rounded-2xl border border-[#eee9e0]/10 bg-[#12110f]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 items-center">
                <div className="relative sm:col-span-6 aspect-[16/10] w-full overflow-hidden bg-[#0a0908]">
                  <Image
                    src="/images/archive/p30.jpg"
                    alt="Director framing a shot on the camera monitor on set"
                    fill
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="object-cover object-[50%_28%] grayscale contrast-[1.08] transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-6 p-6 md:p-8 space-y-3">
                  <p className="font-mono text-[9.5px] tracking-[0.24em] text-[#e6c16a] uppercase">
                    On Set · End-to-End
                  </p>
                  <h3 className="text-[19px] font-light tracking-[-0.015em] text-[#f5f1e8]">
                    From first treatment to final DI grade.
                  </h3>
                  <p className="text-[14px] font-light leading-[1.68] text-[#a8a196]">
                    Every frame is shaped in-house — research, scouting,
                    principal photography, narrative editing, and theatrical
                    colour finishing.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-Width Atmospheric Core Philosophy Interlude */}
      <div
        id="core-philosophy"
        className="scroll-mt-24 relative mt-24 md:mt-32 w-full border-y border-[#e6c16a]/18 bg-[#0a0908] py-20 md:py-28 px-5 md:px-10 lg:px-14 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-[18%] -translate-y-1/2 h-[420px] w-[520px] bg-[radial-gradient(ellipse_at_center,rgba(230,193,106,0.08)_0%,transparent_68%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-6 left-4 md:left-12 font-serif italic text-[14rem] md:text-[20rem] leading-none text-[#e6c16a]/[0.04] select-none"
        >
          &ldquo;
        </span>

        <div className="relative z-10 mx-auto grid w-full max-w-[1460px] grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#e6c16a]" />
              <p className="font-mono text-[10.5px] tracking-[0.26em] text-[#e6c16a] uppercase">
                Core Philosophy
              </p>
            </div>
            <p className="font-serif italic text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.03] tracking-[-0.02em] text-[#f2cf7e]">
              &ldquo;Everything begins with a dream.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-6">
            <p className="text-[16.5px] md:text-[18px] font-light leading-[1.78] text-[#dcd5c9]">
              TBF was once the dream of one individual &mdash; an idea fuelled
              by belief, passion, and persistence. Today, it stands as a home
              for creative minds who collaborate freely to narrate, write, live,
              believe, and share stories through the powerful medium of film.
            </p>

            <p className="text-[15.5px] md:text-[16.5px] font-light leading-[1.78] text-[#a8a196]">
              From planting the seed to bearing fruit, we create films across
              formats and genres because meaningful stories uplift society while
              gently touching hearts and stirring emotions that remain long
              after the screen fades to black.
            </p>

            <div className="border-l-2 border-[#e6c16a]/75 pl-6 pt-1 space-y-1.5">
              <p className="text-[17px] md:text-[19px] font-light leading-relaxed text-[#faf7f0]">
                At TBF, we dare to dream big &mdash; and we do something about
                it.
              </p>
              <p className="text-[16px] md:text-[18px] font-serif italic text-[#f2cf7e]">
                Because everything begins with a dream.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14">
        {/* Honours & Festivals — Prestigious Ledger Rows */}
        <div className="mt-20 md:mt-28">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-7 bg-[#e6c16a]" />
                <p className="font-mono text-[10px] tracking-[0.26em] text-[#e6c16a] uppercase">
                  Honours &amp; Festivals
                </p>
              </div>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-light tracking-[-0.025em] text-[#f5f1e8]">
                Recognised for{" "}
                <span className="font-serif italic text-[#f2cf7e]">craft.</span>
              </h2>
            </div>
            <Link
              href="/#archive"
              className="font-mono text-[10px] tracking-[0.2em] text-[#989186] uppercase hover:text-[#e6c16a] transition-colors"
            >
              View Archive ↗
            </Link>
          </div>

          <div className="border-t border-[#eee9e0]/12">
            {RECOGNITION.map((item, idx) => (
              <motion.div
                key={item.event}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                className="group grid grid-cols-1 gap-3 border-b border-[#eee9e0]/12 py-6 md:grid-cols-12 md:items-center md:gap-6 px-2 transition-colors hover:bg-[#e6c16a]/[0.03]"
              >
                <div className="md:col-span-5 flex items-center gap-4">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#e6c16a]/85 tabular-nums w-6 shrink-0">
                    0{idx + 1}
                  </span>
                  <Award
                    strokeWidth={1.4}
                    className="h-4.5 w-4.5 shrink-0 text-[#e6c16a]/80 transition-transform duration-300 group-hover:scale-110"
                  />
                  <p className="text-[17px] md:text-[19px] font-light tracking-[-0.015em] text-[#f5f1e8]">
                    {item.event}
                  </p>
                </div>

                <p className="md:col-span-4 pl-10 md:pl-0 text-[14px] font-light text-[#a8a196]">
                  {item.detail}
                </p>

                <p className="md:col-span-3 pl-10 md:pl-0 md:text-right font-mono text-[9.5px] tracking-[0.2em] text-[#e6c16a] uppercase">
                  {item.work}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Platforms & Partners Grid */}
        <div className="mt-20 md:mt-28 pt-2">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#989186] uppercase">
              Featured on &amp; produced for
            </p>
            <p className="font-mono text-[9.5px] tracking-[0.2em] text-[#6d675e] uppercase">
              Platforms · Broadcasters · Brands
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 border-t border-l border-[#eee9e0]/10 rounded-xl overflow-hidden">
            {PLATFORMS.map((platform) => (
              <div
                key={platform.name}
                className="group flex flex-col justify-between gap-2.5 border-r border-b border-[#eee9e0]/10 bg-[#100f0d]/60 px-5 py-7 transition-colors hover:bg-[#161412]"
              >
                <span className="font-mono text-[8.5px] tracking-[0.22em] text-[#7c756b] uppercase group-hover:text-[#e6c16a] transition-colors">
                  {platform.kind}
                </span>
                <span className="text-[15px] md:text-[16.5px] font-light tracking-[-0.01em] text-[#e6e0d6] group-hover:text-[#faf7f0] transition-colors">
                  {platform.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

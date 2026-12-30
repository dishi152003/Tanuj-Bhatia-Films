"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Play,
} from "lucide-react";
import { FILM_PROJECTS, STUDIO_SERVICES } from "../data/studio";

interface ServicesSectionProps {
  onOpenInquiry: (subject?: string) => void;
}

interface VisualMeta {
  shortLabel: string;
  tagline: string;
  take: string;
  durationHint: string;
  image: string;
  alt: string;
  filmId: string;
  filmTitle: string;
  badge: string;
  cropBars?: boolean;
}

const SERVICE_VISUALS: VisualMeta[] = [
  {
    shortLabel: "Documentaries",
    tagline: "Feature docs & institutional stories built on deep access",
    take: "DEPT.01",
    durationHint: "Typical: 6–16 weeks",
    image: "/images/drive/nda.jpg",
    alt: "75 Years of NDA — Documentary still",
    filmId: "nda",
    filmTitle: "75 Years of NDA",
    badge: "72nd National Film Award",
    cropBars: true,
  },
  {
    shortLabel: "Commercials",
    tagline: "TVCs & brand films crafted from script to final cut",
    take: "DEPT.02",
    durationHint: "Typical: 2–5 weeks",
    image: "/images/work-hdfc.jpg",
    alt: "Dabbawalas, HDFC Life — Commercial film still",
    filmId: "hdfc",
    filmTitle: "Dabbawalas, HDFC Life",
    badge: "Brand Campaign",
  },
  {
    shortLabel: "OTT Series",
    tagline: "Season direction & production for leading streaming platforms",
    take: "DEPT.03",
    durationHint: "Typical: 10–24 weeks",
    image: "/images/drive/wcl.jpg",
    alt: "White Coat Legends — Series showcase still",
    filmId: "wcl",
    filmTitle: "White Coat Legends",
    badge: "Series Showcase",
  },
  {
    shortLabel: "Short Films",
    tagline: "Festival-ready original shorts & cultural fiction",
    take: "DEPT.04",
    durationHint: "Typical: 3–8 weeks",
    image: "/images/drive/puqaar.jpg",
    alt: "Puqaar — Short film still",
    filmId: "puqaar",
    filmTitle: "Puqaar",
    badge: "Original Fiction",
  },
  {
    shortLabel: "Post & DI",
    tagline: "Award-winning edit, DI colour grading & theatrical masters",
    take: "DEPT.05",
    durationHint: "Typical: 1–4 weeks",
    image: "/images/drive/operation-maa-colour.jpg",
    alt: "Operation Maa — Final DI colour-graded master",
    filmId: "operation-maa",
    filmTitle: "Operation Maa",
    badge: "DocuBay Original · DI Master",
    cropBars: true,
  },
];

const HERO_FACTS = [
  { value: "05", label: "Core disciplines", highlight: false },
  { value: "72nd NFA", label: "Silver Lotus winner", highlight: true },
  { value: "11+", label: "Showcase films", highlight: false },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Brief & Vision",
    detail: "Share your story, audience, platform, or campaign objectives.",
  },
  {
    step: "02",
    title: "Treatment & Prep",
    detail: "Research, script lock, casting, scouting, and shoot schedule.",
  },
  {
    step: "03",
    title: "Principal Shoot",
    detail: "Agile lean unit or full cinema crew across India and abroad.",
  },
  {
    step: "04",
    title: "Edit, DI & Delivery",
    detail: "Narrative cut, colour grade, sound mix, and OTT / DCP masters.",
  },
];

function findFilmHref(exampleTitle: string): string | null {
  const normalized = exampleTitle.toLowerCase().replace(/\(.*?\)/g, "").trim();
  const match = FILM_PROJECTS.find(
    (p) =>
      p.title.toLowerCase() === normalized ||
      p.title.toLowerCase().startsWith(normalized) ||
      normalized.startsWith(p.title.toLowerCase())
  );
  return match ? `/work/${match.id}` : null;
}

export function ServicesSection({ onOpenInquiry }: ServicesSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(0);

  const handleKeyNav = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % STUDIO_SERVICES.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + STUDIO_SERVICES.length) % STUDIO_SERVICES.length);
    }
  };

  return (
    <section
      id="services"
      aria-label="Production Services"
      className="relative w-full bg-[#0d0c0b] text-[#eee9e0] pt-10 md:pt-12 lg:pt-14 pb-20 md:pb-24 lg:pb-28 px-5 md:px-10 lg:px-14 border-t border-[#eee9e0]/8 overflow-x-clip"
    >
      {/* Subtle warm ambient light behind the hero header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[380px] w-[78%] bg-[radial-gradient(ellipse_at_top,rgba(230,193,106,0.08)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1460px]">
        {/* Split Editorial Hero Header — generous scale & tighter top spacing */}
        <div className="mb-10 md:mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3.5 text-[14px] md:text-[15px] font-normal tracking-[0.03em] text-[#e6c16a]">
              Production services
            </p>
            <h1 className="text-[clamp(2.9rem,6.3vw,5.75rem)] font-light leading-[1.01] tracking-[-0.035em] text-[#f5f1e8]">
              Craft from concept to
              <span className="block font-serif italic font-normal text-[#ebd08b]">
                final frame.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-3">
            <p className="max-w-md text-[16.5px] md:text-[18.5px] font-light leading-[1.6] text-[#b4ada2]">
              From research-led documentaries and brand films to OTT seasons and
              theatrical DI grading — built end-to-end under one roof in Mumbai
              and Delhi.
            </p>
          </div>
        </div>
      </div>

      {/* Full-Bleed Tilted 35mm Filmstrip Proof Banner */}
      <div className="relative z-10 -mx-5 md:-mx-10 lg:-mx-14 mb-16 md:mb-24 py-6 md:py-10 overflow-hidden">
        <div className="relative -rotate-[1.7deg] w-[108%] -ml-[4%] bg-[#050504] py-2.5 md:py-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          {/* Top rounded 35mm sprocket holes */}
          <div
            aria-hidden="true"
            className="mb-2.5 md:mb-3.5 h-3.5 md:h-5 w-full"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='20' viewBox='0 0 48 20'%3E%3Crect x='13' y='1' width='22' height='18' rx='3.5' fill='%23f4f0e7'/%3E%3C/svg%3E\")",
              backgroundRepeat: "repeat-x",
              backgroundSize: "48px 100%",
            }}
          />

          {/* 3 Celluloid Proof Frames */}
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-3 px-6 sm:grid-cols-3 md:gap-4 md:px-10">
            {HERO_FACTS.map((fact) => (
              <div
                key={fact.label}
                className={`group flex flex-col items-center justify-center px-6 py-8 md:py-11 text-center transition-transform duration-300 hover:scale-[1.015] ${
                  fact.highlight
                    ? "bg-[#ebd08b] text-[#11100e]"
                    : "bg-[#f4f0e7] text-[#11100e]"
                }`}
              >
                <p className="font-serif italic font-normal text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1] tracking-[-0.02em] tabular-nums">
                  {fact.value}
                </p>
                <p className="mt-2.5 text-[12px] md:text-[13.5px] font-normal tracking-[0.01em] text-[#2a2722]">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom rounded 35mm sprocket holes */}
          <div
            aria-hidden="true"
            className="mt-2.5 md:mt-3.5 h-3.5 md:h-5 w-full"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='20' viewBox='0 0 48 20'%3E%3Crect x='13' y='1' width='22' height='18' rx='3.5' fill='%23f4f0e7'/%3E%3C/svg%3E\")",
              backgroundRepeat: "repeat-x",
              backgroundSize: "48px 100%",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1460px]">

        {/* ——— DESKTOP (lg+): 5 Expanding Vertical Cinema Film Panels ——— */}
        <div
          role="tablist"
          aria-label="Service disciplines"
          onKeyDown={handleKeyNav}
          className="hidden lg:flex w-full h-[630px] xl:h-[670px] gap-2.5"
        >
          {STUDIO_SERVICES.map((service, idx) => {
            const isActive = idx === activeIdx;
            const visual = SERVICE_VISUALS[idx] ?? SERVICE_VISUALS[0];
            return (
              <div
                key={service.title}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                style={{ flexGrow: isActive ? 5.6 : 0.72, flexBasis: 0 }}
                className={`group relative h-full min-w-[76px] overflow-hidden rounded-2xl border bg-[#12110f] cursor-pointer transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e6c16a] ${
                  isActive
                    ? "border-[#e6c16a]/55 shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
                    : "border-[#eee9e0]/12 hover:border-[#e6c16a]/35"
                }`}
              >
                {/* Full-bleed film still backdrop */}
                <Image
                  src={visual.image}
                  alt={visual.alt}
                  fill
                  sizes="(max-width: 1460px) 70vw, 960px"
                  className={`object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    visual.cropBars ? "scale-[1.34]" : ""
                  } ${
                    isActive
                      ? "brightness-[0.72] saturate-[0.98]"
                      : "brightness-[0.34] saturate-[0.4] group-hover:brightness-[0.46] group-hover:saturate-[0.7]"
                  }`}
                />

                {/* Smooth dark scrims so typography stays razor-crisp */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-[#080706]/96 via-[#080706]/68 to-[#080706]/32 opacity-100"
                      : "bg-[#090807]/45 opacity-100"
                  }`}
                />

                {/* Subtle gold viewfinder corner ticks on active panel */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-4 z-20 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-[#e6c16a]/80" />
                  <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-[#e6c16a]/80" />
                  <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-[#e6c16a]/80" />
                  <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-[#e6c16a]/80" />
                </div>

                {/* COLLAPSED SPINE STATE */}
                <div
                  className={`absolute inset-0 z-10 flex flex-col items-center justify-between py-7 transition-opacity duration-300 ${
                    isActive
                      ? "opacity-0 pointer-events-none"
                      : "opacity-100 delay-150"
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#e6c16a] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="font-sans text-[15px] font-light tracking-[0.04em] text-[#eee9e0]/88 whitespace-nowrap group-hover:text-[#f2cf7e] transition-colors"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {visual.shortLabel}
                  </span>

                  <span className="h-5 w-px bg-[#eee9e0]/25 group-hover:bg-[#e6c16a]/80 transition-colors" />
                </div>

                {/* EXPANDED ACTIVE PANEL CONTENT */}
                <div
                  className={`absolute inset-0 z-20 flex flex-col justify-between p-9 xl:p-11 transition-all duration-400 ${
                    isActive
                      ? "opacity-100 translate-y-0 delay-200 pointer-events-auto"
                      : "opacity-0 translate-y-3 pointer-events-none"
                  }`}
                >
                  {/* Top metadata row */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full border border-[#e6c16a]/60 bg-[#0b0a09]/78 px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#f2cf7e] uppercase backdrop-blur-sm whitespace-nowrap">
                      {visual.badge}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.18em] text-[#f3efe6]/88 uppercase whitespace-nowrap drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                      <span>{visual.durationHint}</span>
                      <span className="text-[#e6c16a]/70">·</span>
                      <span>{visual.take}</span>
                    </div>
                  </div>

                  {/* Bottom rich details — larger, calmer, effortlessly readable */}
                  <div className="max-w-3xl space-y-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2.5">
                        <span className="font-mono text-[11px] tracking-[0.24em] text-[#e6c16a] tabular-nums">
                          {String(idx + 1).padStart(2, "0")} / 05
                        </span>
                        <span className="h-px w-10 bg-[#e6c16a]/65" />
                      </div>
                      <h2 className="text-[clamp(2.2rem,3.6vw,3.35rem)] font-light leading-[1.04] tracking-[-0.032em] text-[#faf7f0]">
                        {service.title}
                      </h2>
                      <p className="mt-3.5 max-w-2xl text-[16.5px] xl:text-[18px] font-light leading-[1.6] text-[#e2dcd1]">
                        {service.summary}
                      </p>
                    </div>

                    {/* Deliverables */}
                    <ul className="grid grid-cols-2 gap-x-8 gap-y-3 max-w-2xl">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-[14.5px] xl:text-[15.5px] font-light text-[#f3efe6]"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#e6c16a]/55 bg-[#e6c16a]/[0.08] text-[#e6c16a]">
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          </span>
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Related proof chips */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#b4ada2] uppercase mr-1">
                        Proof:
                      </span>
                      {service.examples.map((title) => {
                        const href = findFilmHref(title);
                        return href ? (
                          <Link
                            key={title}
                            href={href}
                            onClick={(e) => e.stopPropagation()}
                            className="rounded-full border border-[#eee9e0]/28 bg-[#0b0a09]/65 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] text-[#f3efe6] backdrop-blur-sm transition-colors hover:border-[#e6c16a] hover:text-[#e6c16a]"
                          >
                            {title} ↗
                          </Link>
                        ) : (
                          <span
                            key={title}
                            className="rounded-full border border-[#eee9e0]/16 bg-[#0b0a09]/45 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] text-[#a8a196]"
                          >
                            {title}
                          </span>
                        );
                      })}
                    </div>

                    {/* Action row */}
                    <div className="flex flex-wrap items-center gap-3.5 pt-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenInquiry(`${service.title} — New Project`);
                        }}
                        className="group/btn inline-flex items-center gap-3 rounded-full bg-[#e6c16a] px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#0b0b0a] uppercase transition-all duration-300 hover:bg-[#f2d488] hover:shadow-[0_0_26px_rgba(230,193,106,0.32)] cursor-pointer shrink-0"
                      >
                        <span>Book This Service</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </button>

                      <Link
                        href={`/work/${visual.filmId}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2.5 rounded-full border border-[#eee9e0]/40 bg-[#0b0a09]/68 px-6 py-3.5 font-mono text-[11px] tracking-[0.18em] text-[#f5f1e8] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#e6c16a] hover:text-[#e6c16a] shrink-0"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>Watch {visual.filmTitle}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet desktop keyboard & all-work footer hint */}
        <div className="hidden lg:flex mt-5 items-center justify-between px-1 font-mono text-[9px] tracking-[0.2em] text-[#7c756b] uppercase">
          <span>Hover or click any panel · Use ← → keys to browse</span>
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-[#cfc8bc] hover:text-[#e6c16a] transition-colors"
          >
            <span>All Showcase Films</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        {/* ——— MOBILE / TABLET (< lg): Inline Accordion Cards (zero awkward scrolling) ——— */}
        <div className="lg:hidden space-y-3">
          {STUDIO_SERVICES.map((service, idx) => {
            const isOpen = mobileOpenIdx === idx;
            const visual = SERVICE_VISUALS[idx] ?? SERVICE_VISUALS[0];
            return (
              <div
                key={service.title}
                className={`rounded-2xl border overflow-hidden transition-colors ${
                  isOpen
                    ? "border-[#e6c16a]/40 bg-[#12110f]"
                    : "border-[#eee9e0]/12 bg-[#0f0e0c]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`mt-1 font-mono text-[10px] tabular-nums ${
                        isOpen ? "text-[#e6c16a]" : "text-[#7c756b]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[18px] font-light tracking-[-0.02em] text-[#f5f1e8]">
                        {service.title}
                      </h2>
                      <p className="mt-1 text-[12.5px] font-light text-[#989186]">
                        {visual.tagline}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#e6c16a] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#eee9e0]/10">
                        <div className="relative aspect-[16/9] w-full bg-[#141311] overflow-hidden">
                          <Image
                            src={visual.image}
                            alt={visual.alt}
                            fill
                            sizes="100vw"
                            className={`object-cover ${
                              visual.cropBars ? "scale-[1.34]" : ""
                            }`}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12110f] via-transparent to-black/30" />
                          <span className="absolute top-3.5 left-3.5 rounded-full border border-[#e6c16a]/50 bg-[#0b0b0a]/75 px-2.5 py-1 font-mono text-[8px] tracking-[0.18em] text-[#e6c16a] uppercase">
                            {visual.badge}
                          </span>
                          <Link
                            href={`/work/${visual.filmId}`}
                            className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#e6c16a]/65 bg-[#0b0b0a]/80 px-3 py-1.5 font-mono text-[8.5px] tracking-[0.16em] text-[#f5f1e8] uppercase"
                          >
                            <Play className="h-2.5 w-2.5 fill-current" />
                            <span>Watch</span>
                          </Link>
                        </div>

                        <div className="p-5 space-y-5">
                          <p className="text-[14px] font-light leading-relaxed text-[#cfc8bc]">
                            {service.summary}
                          </p>

                          <ul className="space-y-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[13px] font-light text-[#e6e0d6]"
                              >
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#e6c16a]/45 text-[#e6c16a]">
                                  <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-2">
                            {service.examples.map((title) => {
                              const href = findFilmHref(title);
                              return href ? (
                                <Link
                                  key={title}
                                  href={href}
                                  className="rounded-full border border-[#eee9e0]/16 px-3 py-1 font-mono text-[8.5px] tracking-[0.12em] text-[#e6e0d6]"
                                >
                                  {title} ↗
                                </Link>
                              ) : (
                                <span
                                  key={title}
                                  className="rounded-full border border-[#eee9e0]/10 px-3 py-1 font-mono text-[8.5px] tracking-[0.12em] text-[#989186]"
                                >
                                  {title}
                                </span>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onOpenInquiry(`${service.title} — New Project`)
                            }
                            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#e6c16a] px-6 py-3 font-mono text-[10px] font-medium tracking-[0.18em] text-[#0b0b0a] uppercase cursor-pointer"
                          >
                            <span>Book This Service</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ——— Connected 4-Stage Production Workflow ——— */}
        <div className="mt-20 md:mt-28 border-t border-[#eee9e0]/10 pt-14 md:pt-18">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-[#e6c16a]" />
                <p className="font-mono text-[10px] tracking-[0.26em] text-[#e6c16a] uppercase">
                  How We Work
                </p>
              </div>
              <h3 className="text-[clamp(1.7rem,3.2vw,2.6rem)] font-light tracking-[-0.025em] text-[#f5f1e8]">
                From first call to{" "}
                <span className="font-serif italic text-[#f2cf7e]">
                  final master.
                </span>
              </h3>
            </div>
            <span className="font-mono text-[9.5px] tracking-[0.2em] text-[#7c756b] uppercase">
              04 Clear Stages
            </span>
          </div>

          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Subtle horizontal connecting timeline rail on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-4 left-4 right-4 h-px bg-gradient-to-r from-[#e6c16a]/45 via-[#eee9e0]/15 to-[#e6c16a]/45"
            />

            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="group relative pt-1">
                <div className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e6c16a]/55 bg-[#0d0c0b] font-mono text-[10px] text-[#e6c16a] tabular-nums transition-all duration-300 group-hover:bg-[#e6c16a] group-hover:text-[#0b0b0a]">
                  {item.step}
                </div>
                <h4 className="mt-5 text-[18px] font-light tracking-[-0.015em] text-[#f5f1e8]">
                  {item.title}
                </h4>
                <p className="mt-2 max-w-[260px] text-[13px] font-light leading-relaxed text-[#989186]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

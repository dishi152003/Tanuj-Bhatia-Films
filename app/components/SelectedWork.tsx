"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X, ArrowRight, Play } from "lucide-react";
import {
  FILM_PROJECTS,
  type FilmProject,
  type ProjectCategory,
} from "../data/studio";

interface SelectedWorkProps {
  onOpenInquiry: (subject?: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Documentary",
  "Commercial",
  "Short Film",
];

const SHOWCASE_STATS = [
  {
    value: "2020",
    label: "Year Founded",
    note: "Mumbai & Delhi",
  },
  {
    value: "72",
    sup: "nd",
    suffix: " NFA",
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

function FocusReticle({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-5 w-5 ${className}`}
    >
      <span className="absolute top-0 left-0 h-1.5 w-1.5 border-t border-l border-[#eee9e0]/50" />
      <span className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-[#eee9e0]/50" />
      <span className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b border-l border-[#eee9e0]/50" />
      <span className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-[#eee9e0]/50" />
      <span className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eee9e0]/60" />
    </div>
  );
}

interface FilmCardProps {
  project: FilmProject;
  aspectClass: string;
  isPlaying: boolean;
  onTogglePlay: (id: string) => void;
  onOpenDetails: (project: FilmProject) => void;
}

function FilmCard({
  project,
  aspectClass,
  isPlaying,
  onTogglePlay,
  onOpenDetails,
}: FilmCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [scrubX, setScrubX] = useState<number>(0.5);
  const [scrubY, setScrubY] = useState<number>(0.45);

  const isActive = isPlaying || hovered;
  const labelAlignLeft = scrubX > 0.7;

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setScrubX(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    setScrubY(Math.min(0.84, Math.max(0.16, (e.clientY - rect.top) / rect.height)));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="relative">
        {/* Outer viewfinder brackets */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-2 z-30 transition-opacity duration-200 ${
            isActive ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-[#eee9e0]/80" />
          <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-[#eee9e0]/80" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#eee9e0]/80" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#eee9e0]/80" />
        </div>

        <div
          ref={frameRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onMouseMove={handlePointerMove}
          className={`relative w-full overflow-hidden bg-[#181614] ${aspectClass}`}
        >
          {isPlaying ? (
            <>
              <iframe
                src={project.drivePreviewUrl}
                title={project.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0 bg-black"
              />
              <button
                type="button"
                onClick={() => onTogglePlay(project.id)}
                aria-label={`Close player for ${project.title}`}
                className="absolute top-3 right-3 z-40 inline-flex items-center gap-1.5 bg-[#0b0b0a]/85 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-[#f3efe6] uppercase border border-[#f3efe6]/20 hover:bg-[#eb2f59] hover:border-[#eb2f59] hover:text-[#0b0b0a] transition-colors cursor-pointer"
              >
                <X className="h-3 w-3" />
                <span>Stop</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              data-cursor="PLAY"
              onClick={() => onTogglePlay(project.id)}
              aria-label={`Play ${project.title}`}
              className="relative block h-full w-full text-left cursor-crosshair focus:outline-none"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 65vw"
                className="object-cover film-still transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle top & bottom edge gradient */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/45 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent z-10" />

              {/* Center subtle play indicator */}
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f3efe6]/55 bg-[#0b0b0a]/45 text-[#f3efe6] backdrop-blur-[2px] transition-all duration-300 group-hover:scale-110 group-hover:border-[#eb2f59] group-hover:bg-[#eb2f59]/90 group-hover:text-[#0b0b0a]">
                  <Play className="h-4 w-4 ml-0.5 fill-current" />
                </span>
              </div>

              {/* Hover vertical playhead line */}
              {hovered && (
                <div
                  aria-hidden="true"
                  style={{ left: `${scrubX * 100}%` }}
                  className="pointer-events-none absolute inset-y-0 z-20 w-[1.5px] bg-[#eb2f59] shadow-[0_0_8px_rgba(235,47,89,0.5)]"
                >
                  <span
                    style={{ top: `${scrubY * 100}%` }}
                    className={`absolute -translate-y-1/2 whitespace-nowrap font-mono text-[8px] font-medium tracking-[0.2em] uppercase text-[#f3efe6] drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)] ${
                      labelAlignLeft ? "right-2.5" : "left-2.5"
                    }`}
                  >
                    PLAY FILM
                  </span>
                </div>
              )}

              {/* Inner corner brackets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 md:inset-3 z-20"
              >
                <span
                  className={`absolute top-0 left-0 h-3 w-3 border-t border-l transition-colors duration-150 ${
                    isActive ? "border-[#eb2f59]" : "border-white/80"
                  }`}
                />
                <span
                  className={`absolute top-0 right-0 h-3 w-3 border-t border-r transition-colors duration-150 ${
                    isActive ? "border-[#eb2f59]" : "border-white/80"
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-3 w-3 border-b border-l transition-colors duration-150 ${
                    isActive ? "border-[#eb2f59]" : "border-white/80"
                  }`}
                />
                <span
                  className={`absolute bottom-0 right-0 h-3 w-3 border-b border-r transition-colors duration-150 ${
                    isActive ? "border-[#eb2f59]" : "border-white/80"
                  }`}
                />
              </div>

              {/* Top-left: • STBY / • READY */}
              <div className="pointer-events-none absolute top-4 left-4 md:top-5 md:left-5 z-30 flex items-center gap-1.5 font-mono text-[8px] md:text-[9px] tracking-[0.18em] text-white uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? "bg-[#eb2f59] animate-pulse" : "bg-[#e04632]"
                  }`}
                />
                <span>{isActive ? "PLAY" : "STBY"}</span>
              </div>

              {/* Top-right: Take number */}
              <span className="pointer-events-none absolute top-4 right-4 md:top-5 md:right-5 z-30 font-mono text-[8px] md:text-[9px] tracking-[0.18em] text-white/95 uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {project.take}
              </span>

              {/* Bottom-left: File format */}
              <span className="pointer-events-none absolute bottom-4 left-4 md:bottom-5 md:left-5 z-30 font-mono text-[8px] md:text-[9px] tracking-[0.14em] text-white/90 uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {project.fileName}
              </span>

              {/* Bottom-right: Size */}
              <span className="pointer-events-none absolute bottom-4 right-4 md:bottom-5 md:right-5 z-30 font-mono text-[8px] md:text-[9px] tracking-[0.14em] text-white/90 tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {project.fileSize}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Caption underneath — click title to open theater modal & details */}
      <div className="mt-3.5 flex items-start justify-between gap-4">
        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          className="flex items-start gap-1.5 min-w-0 text-left cursor-pointer"
        >
          <span className="mt-1 font-mono text-[8px] md:text-[9px] text-[#7c756b] tabular-nums shrink-0">
            {project.index}
          </span>
          <div className="min-w-0">
            <h3 className="text-[18px] md:text-[23px] font-medium leading-[1.18] tracking-[-0.025em] text-[#eee9e0] transition-colors group-hover:text-[#b48b70]">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-[8px] md:text-[9px] tracking-[0.16em] text-[#8f887d] uppercase">
              {project.categoryLabel}
            </p>
          </div>
        </button>

        <div className="flex flex-col items-end shrink-0 pt-0.5 font-mono text-[8px] md:text-[9px] leading-[1.45] tracking-[0.06em] text-[#8f887d] tabular-nums">
          <span>{project.year}</span>
          <span>{project.fileSize}</span>
        </div>
      </div>
    </motion.article>
  );
}

export function SelectedWork({ onOpenInquiry }: SelectedWorkProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [selectedFilm, setSelectedFilm] = useState<FilmProject | null>(null);

  const filtered =
    activeCategory === "All"
      ? FILM_PROJECTS
      : FILM_PROJECTS.filter((p) => p.category === activeCategory);

  const handleTogglePlay = (id: string) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (!selectedFilm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedFilm(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedFilm]);

  const openNextFilm = () => {
    if (!selectedFilm) return;
    const idx = FILM_PROJECTS.findIndex((p) => p.id === selectedFilm.id);
    setSelectedFilm(FILM_PROJECTS[(idx + 1) % FILM_PROJECTS.length]);
  };

  // Separate standalone films from the White Coat Legends series for clean editorial placement
  const standaloneFilms = filtered.filter(
    (p) => p.series !== "White Coat Legends"
  );
  const wclFilms = filtered.filter((p) => p.series === "White Coat Legends");
  const wclLead = wclFilms[0];
  const wclEpisodes = wclFilms.slice(1);

  // Chunk standalone films into balanced asymmetric editorial pairs
  const pairs: FilmProject[][] = [];
  for (let i = 0; i < standaloneFilms.length; i += 2) {
    pairs.push(standaloneFilms.slice(i, i + 2));
  }

  return (
    <section
      id="work"
      className="relative w-full bg-[#0d0c0b] pb-16 md:pb-24 overflow-x-clip"
    >
      {/* Monumental Cinematic Selected Work Banner */}
      <div className="relative w-full overflow-hidden border-y border-[#d8ab5b]/18 bg-[#070605]">
        {/* Atmospheric film-reel backdrop cropped from the studio's existing cinema artwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        >
          <div className="absolute -top-24 right-[-6%] h-[135%] w-[62%] opacity-[0.42]">
            <Image
              src="/images/footer-cinema-bg.jpg"
              alt=""
              fill
              sizes="65vw"
              className="object-cover object-[88%_18%] blur-[1.2px] saturate-[0.65] contrast-[1.15]"
            />
          </div>
          {/* Soft warm top-left golden lens light flare */}
          <div className="absolute -top-24 -left-16 h-80 w-96 rounded-full bg-[radial-gradient(ellipse_at_top_left,rgba(230,193,106,0.22)_0%,rgba(180,139,112,0.08)_42%,transparent_72%)] blur-2xl" />
          {/* Soft bottom warm floor sheen */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,rgba(230,193,106,0.09)_0%,transparent_72%)]" />
          {/* Seamless dark obsidian scrim keeping typography razor-sharp */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,6,5,0.92)_0%,rgba(7,6,5,0.72)_42%,rgba(7,6,5,0.62)_68%,rgba(7,6,5,0.88)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,6,5,0.35)_0%,rgba(7,6,5,0.18)_45%,rgba(7,6,5,0.92)_100%)]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14 pt-12 md:pt-14 pb-9 md:pb-11">
          {/* Top Row: Display Title + Pill-Track Filter Bar */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-3">
                <span className="h-px w-8 bg-[#e6c16a]" />
                <span className="font-mono text-[10px] tracking-[0.28em] text-[#cbbca5] uppercase tabular-nums">
                  {filtered.length} {filtered.length === 1 ? "Film" : "Films"}
                </span>
              </div>

              <h2 className="font-serif text-[clamp(2.7rem,5.4vw,4.6rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#f3efe6]">
                Selected{" "}
                <span className="italic text-[#ecc874]">Work</span>
              </h2>

              {/* Delicate sweeping champagne-gold arc underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 18"
                fill="none"
                className="mt-2 w-[230px] sm:w-[300px] md:w-[340px] h-auto opacity-85"
              >
                <defs>
                  <linearGradient id="workArc" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#e6c16a" stopOpacity="0.9" />
                    <stop offset="55%" stopColor="#d4ae60" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#e6c16a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 15 Q 150 0, 358 10"
                  stroke="url(#workArc)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Unified Pill-Track Filter Bar with Vertical Dividers */}
            <div
              role="tablist"
              aria-label="Filter films by category"
              className="inline-flex flex-wrap sm:flex-nowrap items-center self-start lg:self-auto rounded-full border border-[#eee9e0]/18 bg-[#0b0a09]/80 p-1.5 backdrop-blur-sm"
            >
              {CATEGORIES.map((cat, idx) => {
                const isActive = activeCategory === cat;
                return (
                  <div key={cat} className="flex items-center">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:block h-4 w-px bg-[#eee9e0]/16 mx-1"
                      />
                    )}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCategory(cat);
                        setPlayingId(null);
                      }}
                      className={`relative rounded-full px-4 sm:px-5 py-2 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? "text-[#f2cf7e] font-medium"
                          : "text-[#cfc8bc]/80 hover:text-[#f5f1e8]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="work-filter-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full border border-[#e6c16a] bg-[#e6c16a]/[0.08] shadow-[0_0_16px_rgba(230,193,106,0.18)]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4-Column Monumental Metallic Serif Stats Strip */}
          <div className="mt-10 md:mt-11 grid grid-cols-2 gap-y-7 gap-x-5 lg:grid-cols-4 lg:gap-0">
            {SHOWCASE_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, duration: 0.5 }}
                className={`relative flex flex-col items-center text-center px-3 md:px-5 ${
                  idx > 0 ? "lg:border-l lg:border-[#eee9e0]/18" : ""
                }`}
              >
                <div className="relative inline-flex items-baseline">
                  <span className="font-serif font-normal text-[clamp(2rem,3.4vw,3.1rem)] leading-[0.95] tracking-[-0.02em] bg-gradient-to-b from-[#f8f0e0] via-[#d7b97e] to-[#7d643d] bg-clip-text text-transparent tabular-nums">
                    {stat.value}
                  </span>
                  {stat.sup && (
                    <sup className="font-serif text-[clamp(0.85rem,1.35vw,1.2rem)] text-[#d8b878] -top-3 md:-top-4 ml-0.5">
                      {stat.sup}
                    </sup>
                  )}
                  {stat.suffix && (
                    <span className="font-serif font-normal text-[clamp(1.2rem,2vw,1.75rem)] leading-none tracking-[-0.01em] bg-gradient-to-b from-[#f8f0e0] via-[#d7b97e] to-[#7d643d] bg-clip-text text-transparent">
                      {stat.suffix}
                    </span>
                  )}
                  {/* Subtle golden horizon shimmer under each number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 inset-x-1 h-px bg-gradient-to-r from-transparent via-[#f2cf7e]/55 to-transparent"
                  />
                </div>

                <p className="mt-3 font-mono text-[8.5px] md:text-[9px] tracking-[0.22em] text-[#e6c16a] uppercase">
                  {stat.label}
                </p>
                <p className="mt-1 text-[11px] md:text-[11.5px] font-light text-[#a8a196]">
                  {stat.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Film Gallery Container */}
      <div className="mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14 pt-16 md:pt-24">
        {/* Dynamic asymmetric staggered gallery for all Drive films */}
        <div className="space-y-20 md:space-y-28 lg:space-y-32">
          {pairs.map((pair, rowIdx) => {
            const [first, second] = pair;
            const flip = rowIdx % 2 === 1;

            if (!second) {
              return (
                <div
                  key={first.id}
                  className="grid grid-cols-1 lg:grid-cols-12 items-start"
                >
                  <div className="lg:col-span-8 lg:col-start-2">
                    <FilmCard
                      project={first}
                      aspectClass="aspect-[16/9]"
                      isPlaying={playingId === first.id}
                      onTogglePlay={handleTogglePlay}
                      onOpenDetails={setSelectedFilm}
                    />
                  </div>
                  <div className="hidden lg:flex lg:col-span-2 lg:col-start-11 justify-end pt-10 pr-4">
                    <FocusReticle />
                  </div>
                </div>
              );
            }

            if (!flip) {
              return (
                <div
                  key={first.id}
                  className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-7 lg:pl-6">
                    <FilmCard
                      project={first}
                      aspectClass="aspect-[16/10]"
                      isPlaying={playingId === first.id}
                      onTogglePlay={handleTogglePlay}
                      onOpenDetails={setSelectedFilm}
                    />
                  </div>

                  <div className="lg:col-span-4 lg:col-start-9 flex flex-col">
                    <div className="hidden lg:flex justify-end pr-6 pb-20">
                      <FocusReticle />
                    </div>
                    <FilmCard
                      project={second}
                      aspectClass="aspect-[16/11]"
                      isPlaying={playingId === second.id}
                      onTogglePlay={handleTogglePlay}
                      onOpenDetails={setSelectedFilm}
                    />
                  </div>
                </div>
              );
            }

            return (
              <div
                key={first.id}
                className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8 items-start"
              >
                <div className="lg:col-span-4 lg:pt-20 flex flex-col">
                  <FilmCard
                    project={first}
                    aspectClass="aspect-[16/11]"
                    isPlaying={playingId === first.id}
                    onTogglePlay={handleTogglePlay}
                    onOpenDetails={setSelectedFilm}
                  />
                </div>

                <div className="lg:col-span-7 lg:col-start-6 flex flex-col">
                  <div className="hidden lg:flex justify-start pl-4 pb-10">
                    <FocusReticle />
                  </div>
                  <FilmCard
                    project={second}
                    aspectClass="aspect-[16/10]"
                    isPlaying={playingId === second.id}
                    onTogglePlay={handleTogglePlay}
                    onOpenDetails={setSelectedFilm}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Grouped Series Showcase: White Coat Legends (1 lead + 2×2 episodes) */}
        {wclFilms.length > 0 && (
          <div className="mt-24 md:mt-32 border-t border-[#eee9e0]/12 pt-14 md:pt-20">
            <div className="mb-12 md:mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-7 bg-[#e6c16a]" />
                  <p className="font-mono text-[10px] tracking-[0.26em] text-[#e6c16a] uppercase">
                    Series Collection
                  </p>
                </div>
                <h3 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-[1.05] tracking-[-0.03em] text-[#f3efe6]">
                  White Coat{" "}
                  <span className="font-serif italic font-normal text-[#f2cf7e]">
                    Legends
                  </span>
                </h3>
              </div>

              <span className="font-mono text-[9.5px] tracking-[0.22em] text-[#7c756b] tabular-nums uppercase shrink-0">
                {String(wclFilms.length).padStart(2, "0")} Films · 07 — 11
              </span>
            </div>

            {wclLead && (
              <div className="mb-14 md:mb-16">
                <FilmCard
                  project={wclLead}
                  aspectClass="aspect-[16/9]"
                  isPlaying={playingId === wclLead.id}
                  onTogglePlay={handleTogglePlay}
                  onOpenDetails={setSelectedFilm}
                />
              </div>
            )}

            {wclEpisodes.length > 0 && (
              <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
                {wclEpisodes.map((episode) => (
                  <FilmCard
                    key={episode.id}
                    project={episode}
                    aspectClass="aspect-[16/10]"
                    isPlaying={playingId === episode.id}
                    onTogglePlay={handleTogglePlay}
                    onOpenDetails={setSelectedFilm}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Theater modal with embedded Google Drive video player */}
      <AnimatePresence>
        {selectedFilm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFilm(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0b0a]/88 p-4 md:p-8 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedFilm.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#141311] text-[#eee9e0] border border-[#eee9e0]/10"
            >
              <div className="relative aspect-[16/9] w-full bg-black">
                <iframe
                  key={selectedFilm.driveId}
                  src={selectedFilm.drivePreviewUrl}
                  title={selectedFilm.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
                <button
                  onClick={() => setSelectedFilm(null)}
                  aria-label="Close"
                  className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#0d0c0b]/85 text-[#eee9e0] border border-[#eee9e0]/15 transition-colors hover:bg-[#eb2f59] hover:border-[#eb2f59] hover:text-[#0b0b0a] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-7 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#989186] uppercase">
                    {selectedFilm.index} · {selectedFilm.categoryLabel} ·{" "}
                    {selectedFilm.year} · {selectedFilm.fileSize}
                  </p>
                </div>

                <h3 className="mt-2.5 text-3xl md:text-4xl font-medium tracking-[-0.03em] text-[#eee9e0]">
                  {selectedFilm.title}
                </h3>

                <p className="mt-4 max-w-2xl text-[15px] font-light leading-relaxed text-[#cfc8bc]">
                  {selectedFilm.summary}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#eee9e0]/12 pt-6 sm:grid-cols-4">
                  {selectedFilm.credits.map((credit) => (
                    <div key={credit.label}>
                      <p className="font-mono text-[9px] tracking-[0.18em] text-[#7c756b] uppercase">
                        {credit.label}
                      </p>
                      <p className="mt-1 text-sm text-[#eee9e0]">
                        {credit.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#eee9e0]/12 pt-6">
                  <button
                    onClick={() => {
                      const title = selectedFilm.title;
                      setSelectedFilm(null);
                      onOpenInquiry(`Inquiry regarding ${title}`);
                    }}
                    className="text-sm text-[#eee9e0] border-b border-[#b48b70] pb-0.5 transition-colors hover:text-[#b48b70] cursor-pointer"
                  >
                    Ask about a similar project
                  </button>

                  <button
                    onClick={openNextFilm}
                    className="inline-flex items-center gap-2 text-sm text-[#eee9e0]/75 transition-colors hover:text-[#eee9e0] cursor-pointer"
                  >
                    <span>Next film</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Star,
  Clapperboard,
  Play,
} from "lucide-react";
import { ARCHIVE_PHOTOS, type ArchivePhoto } from "../data/archive";

function FilmReelIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="6.6" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17.4" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="6.6" cy="12" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="17.4" cy="12" r="1.45" fill="currentColor" stroke="none" />
    </svg>
  );
}

type TimelineKey = "all" | "2024" | "2025" | "2026" | "archive";

interface TimelineStep {
  key: TimelineKey;
  heading: string;
  subtitle: string;
  summary: string;
  icon: "trophy" | "star" | "clapperboard" | "reel" | "play";
  match: (p: ArchivePhoto) => boolean;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    key: "all",
    heading: "2020 — 2026",
    subtitle: "ALL",
    summary:
      "Complete visual chronicle of awards, 75 Years of NDA, campaigns & behind-the-scenes frames.",
    icon: "trophy",
    match: () => true,
  },
  {
    key: "2024",
    heading: "2024",
    subtitle: "National Award & NDA",
    summary:
      "72nd National Film Awards Silver Lotus (Best Editing), DPIFF 2024 Trophy & Sudan Block production.",
    icon: "star",
    match: (p) => p.year === "2024",
  },
  {
    key: "2025",
    heading: "2025",
    subtitle: "Keynotes & Honours",
    summary:
      "Leadership Talk Series keynote (“A Middle Class Dream”), university honours & stage felicitations.",
    icon: "clapperboard",
    match: (p) => p.year === "2025",
  },
  {
    key: "2026",
    heading: "2026",
    subtitle: "MIFF & Festival Run",
    summary:
      "19th Mumbai International Film Festival National Competition & Mumba IFF 2026 Official Selection.",
    icon: "reel",
    match: (p) => p.year === "2026",
  },
  {
    key: "archive",
    heading: "ON-SET",
    subtitle: "Sets, Press & Shows",
    summary:
      "Shoot days with Anil Kumble & Indian Army units, festival wins, campaign slates & series posters.",
    icon: "play",
    match: (p) => !p.year,
  },
];

function MilestoneIcon({
  icon,
  active,
}: {
  icon: TimelineStep["icon"];
  active: boolean;
}) {
  const cls = `h-4 w-4 md:h-[19px] md:w-[19px] transition-transform duration-300 ${
    active ? "scale-105" : ""
  }`;
  switch (icon) {
    case "trophy":
      return <Trophy className={cls} strokeWidth={1.7} fill={active ? "currentColor" : "none"} />;
    case "star":
      return <Star className={cls} strokeWidth={1.65} />;
    case "clapperboard":
      return <Clapperboard className={cls} strokeWidth={1.65} />;
    case "reel":
      return <FilmReelIcon className={cls} />;
    case "play":
      return <Play className={`${cls} ml-0.5`} strokeWidth={1.65} />;
  }
}

export function AchievementsArchive() {
  const [activeKey, setActiveKey] = useState<TimelineKey>("all");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const activeStep =
    TIMELINE_STEPS.find((s) => s.key === activeKey) ?? TIMELINE_STEPS[0];

  const filteredPhotos = useMemo(
    () => ARCHIVE_PHOTOS.filter(activeStep.match),
    [activeStep]
  );

  // Split evenly across 2 opposite-direction motion rows
  const { rowOne, rowTwo, orderedPhotos } = useMemo(() => {
    const r1: ArchivePhoto[] = [];
    const r2: ArchivePhoto[] = [];
    filteredPhotos.forEach((photo, i) => {
      if (i % 2 === 0) r1.push(photo);
      else r2.push(photo);
    });
    return { rowOne: r1, rowTwo: r2, orderedPhotos: [...r1, ...r2] };
  }, [filteredPhotos]);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight")
        setActiveIdx((i) =>
          i === null ? null : (i + 1) % orderedPhotos.length
        );
      if (e.key === "ArrowLeft")
        setActiveIdx((i) =>
          i === null
            ? null
            : (i - 1 + orderedPhotos.length) % orderedPhotos.length
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIdx, orderedPhotos.length]);

  const activePhoto: ArchivePhoto | null =
    activeIdx !== null ? orderedPhotos[activeIdx] ?? null : null;

  const rowOneDuration = `${Math.max(26, rowOne.length * 5.2)}s`;
  const rowTwoDuration = `${Math.max(28, rowTwo.length * 5.5)}s`;

  const renderTile = (
    photo: ArchivePhoto,
    keyPrefix: string,
    lightboxIndex: number
  ) => (
    <button
      key={`${keyPrefix}-${photo.id}`}
      type="button"
      data-cursor="INSPECT"
      onClick={() => setActiveIdx(lightboxIndex)}
      className="group relative h-[210px] sm:h-[245px] md:h-[275px] w-[300px] sm:w-[355px] md:w-[400px] shrink-0 overflow-hidden bg-[#161513] border border-[#eee9e0]/10 text-left cursor-pointer focus:outline-none"
    >
      <Image
        src={photo.src}
        alt={photo.title}
        fill
        sizes="400px"
        className={`object-cover ${
          photo.objectPos ?? "object-center"
        } film-still transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 flex flex-col gap-1">
        <span className="font-mono text-[8px] tracking-[0.22em] text-[#e6c16a] uppercase">
          {photo.tag}
          {photo.year ? ` · ${photo.year}` : ""}
        </span>
        <span className="text-[13px] font-light text-[#f3efe6] truncate">
          {photo.title}
        </span>
      </div>
    </button>
  );

  // Repeat small rows enough times so the infinite track stays full edge-to-edge
  const repeatForTrack = (items: ArchivePhoto[]) => {
    if (items.length === 0) return [];
    const copies = items.length < 4 ? Math.ceil(6 / items.length) : 1;
    const base: ArchivePhoto[] = [];
    for (let c = 0; c < copies; c++) {
      base.push(...items);
    }
    return base;
  };

  const trackOneBase = repeatForTrack(rowOne);
  const trackTwoBase = repeatForTrack(rowTwo);

  return (
    <section
      id="archive"
      aria-label="Milestones and Archive Timeline"
      className="relative w-full bg-[#0b0a09] text-[#eee9e0] pb-20 md:pb-28 border-t border-[#d8ab5b]/15 overflow-x-clip"
    >
      {/* Atmospheric Cinema Lens & Filmstrip Header Area */}
      <div className="relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] md:h-[490px] select-none overflow-hidden"
        >
          <Image
            src="/images/milestones-lens-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[100%_42%] opacity-92"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0a09_0%,#0b0a09_26%,rgba(11,10,9,0.68)_46%,rgba(11,10,9,0.16)_72%,rgba(11,10,9,0.35)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,10,9,0.28)_0%,rgba(11,10,9,0.08)_46%,#0b0a09_96%)]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14 pt-16 md:pt-24 pb-8">
          {/* Editorial Title Lockup */}
          <div className="max-w-2xl pb-12 md:pb-14">
            <div className="flex items-center gap-3.5">
              <span className="h-px w-8 bg-[#e6c16a]" />
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#e6c16a] uppercase">
                Milestones &amp; Archive
              </p>
            </div>
            <h2 className="mt-4 font-sans text-[clamp(2.3rem,5vw,4.35rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#f5f1e8]">
              Awards, NDA &amp;
              <span className="block mt-1">
                <span className="font-serif italic font-normal bg-gradient-to-r from-[#f7dda0] via-[#e5b864] to-[#c99545] bg-clip-text text-transparent pr-2">
                  Behind
                </span>{" "}
                <span className="font-serif font-normal text-[#f5f1e8]">
                  the Lens
                </span>
              </span>
            </h2>
            <p className="mt-4 text-[14.5px] md:text-[16px] font-light leading-relaxed text-[#c5bdb0]">
              A journey of recognition, creativity and unforgettable moments.
            </p>
          </div>

          {/* Horizontal Gold-Line Milestone Timeline with Circular Icon Nodes & Cards */}
          <div className="relative pt-1">
            {/* Continuous horizontal golden hairline running through the center of all 5 icons */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-[26px] inset-x-0 h-px bg-gradient-to-r from-transparent via-[#e6c16a]/65 to-transparent"
            />

            <div
              role="tablist"
              aria-label="Filter archive by milestone"
              className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5 items-stretch"
            >
              {TIMELINE_STEPS.map((step) => {
                const count = ARCHIVE_PHOTOS.filter(step.match).length;
                const isActive = step.key === activeKey;
                return (
                  <button
                    key={step.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveKey(step.key);
                      setActiveIdx(null);
                    }}
                    className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
                  >
                    {/* Floating Circular Icon Badge overlapping the card top border */}
                    <span
                      className={`relative z-20 flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 -mb-6 ${
                        isActive
                          ? "border-[#f2cf7e] bg-[radial-gradient(circle,rgba(230,193,106,0.34)_0%,rgba(19,15,10,0.98)_76%)] text-[#fae5ad] shadow-[0_0_24px_rgba(230,193,106,0.45)] scale-105"
                          : "border-[#d8ab5b]/48 bg-[#0e0c0a] text-[#d8ab5b] group-hover:border-[#e6c16a] group-hover:text-[#f5d890] group-hover:shadow-[0_0_16px_rgba(230,193,106,0.22)]"
                      }`}
                    >
                      <MilestoneIcon icon={step.icon} active={isActive} />
                    </span>

                    {/* Rounded Milestone Card */}
                    <div
                      className={`relative flex w-full flex-1 flex-col items-center justify-center rounded-xl border px-4 pt-10 pb-5 text-center transition-all duration-300 min-h-[126px] ${
                        isActive
                          ? "border-[#e6c16a] bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,193,106,0.16)_0%,rgba(21,17,12,0.95)_62%,rgba(12,11,9,0.98)_100%)] shadow-[0_0_28px_rgba(230,193,106,0.22),inset_0_0_22px_rgba(230,193,106,0.06)]"
                          : "border-[#eee9e0]/12 bg-[#12110f]/86 backdrop-blur-[2px] group-hover:border-[#d8ab5b]/45 group-hover:bg-[#171512]/94"
                      }`}
                    >
                      {/* Subtle frame count corner badge */}
                      <span
                        className={`absolute top-2.5 right-3 font-mono text-[8.5px] tracking-[0.12em] tabular-nums transition-colors ${
                          isActive
                            ? "text-[#e6c16a]/90"
                            : "text-[#6d675e] group-hover:text-[#a8a196]"
                        }`}
                      >
                        {count}
                      </span>

                      <span
                        className={`font-sans text-[18px] md:text-[19.5px] font-semibold tracking-[-0.015em] tabular-nums transition-colors ${
                          isActive
                            ? "text-[#f8f3e8]"
                            : "text-[#e8e2d8] group-hover:text-[#f8f3e8]"
                        }`}
                      >
                        {step.heading}
                      </span>

                      <span
                        className={`mt-1.5 text-[11.5px] md:text-[12px] leading-snug transition-colors ${
                          isActive
                            ? "font-mono text-[10px] tracking-[0.18em] text-[#e6c16a] uppercase"
                            : "font-light text-[#a8a196] group-hover:text-[#d5cdc0]"
                        }`}
                      >
                        {step.subtitle}
                      </span>

                      {/* Subtle gold underline pill inside bottom of each card */}
                      <span
                        aria-hidden="true"
                        className={`mt-4 h-[1.5px] rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-8 bg-[#f2cf7e] shadow-[0_0_8px_rgba(230,193,106,0.65)]"
                            : "w-6 bg-[#d8ab5b]/50 group-hover:w-8 group-hover:bg-[#e6c16a]"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active milestone caption bar */}
          <div className="mt-9 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.key}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="flex items-start sm:items-center gap-3.5 max-w-3xl"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 sm:mt-0 h-4 w-[2px] shrink-0 bg-[#e6c16a]"
                />
                <p className="text-[13px] md:text-[14px] font-light leading-relaxed text-[#c5bdb0]">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#e6c16a] tabular-nums mr-3">
                    {activeStep.heading}
                  </span>
                  {activeStep.summary}
                </p>
              </motion.div>
            </AnimatePresence>

            <span className="font-mono text-[9px] tracking-[0.2em] text-[#7c756b] uppercase tabular-nums shrink-0 pl-4 sm:pl-0">
              {filteredPhotos.length} / {ARCHIVE_PHOTOS.length} Frames
            </span>
          </div>
        </div>
      </div>

      {/* All 45 photos flowing directly in the 2-row opposite-direction motion wall */}
      <div
        key={activeKey}
        className="relative mt-6 space-y-5 overflow-hidden"
      >
        {/* Edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 md:w-24 bg-gradient-to-r from-[#0d0c0b] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 md:w-24 bg-gradient-to-l from-[#0d0c0b] to-transparent"
        />

        {/* Row 1 glides left */}
        {trackOneBase.length > 0 && (
          <div className="archive-marquee-row overflow-hidden">
            <div
              className="archive-track-left flex w-max gap-5"
              style={{ animationDuration: rowOneDuration }}
            >
              {trackOneBase.map((photo, idx) =>
                renderTile(photo, `r1a-${idx}`, idx % rowOne.length)
              )}
              {trackOneBase.map((photo, idx) =>
                renderTile(photo, `r1b-${idx}`, idx % rowOne.length)
              )}
            </div>
          </div>
        )}

        {/* Row 2 glides right */}
        {trackTwoBase.length > 0 && (
          <div className="archive-marquee-row overflow-hidden">
            <div
              className="archive-track-right flex w-max gap-5"
              style={{ animationDuration: rowTwoDuration }}
            >
              {trackTwoBase.map((photo, idx) =>
                renderTile(
                  photo,
                  `r2a-${idx}`,
                  rowOne.length + (idx % rowTwo.length)
                )
              )}
              {trackTwoBase.map((photo, idx) =>
                renderTile(
                  photo,
                  `r2b-${idx}`,
                  rowOne.length + (idx % rowTwo.length)
                )
              )}
            </div>
          </div>
        )}
      </div>

      <p className="mt-7 text-center font-mono text-[9px] tracking-[0.2em] text-[#6d675e] uppercase">
        Hover any row to pause · Click any frame to inspect
      </p>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#070606]/95 p-5 md:p-10 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#b48b70] uppercase tabular-nums">
                {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(orderedPhotos.length).padStart(2, "0")} ·{" "}
                {activePhoto.tag}
                {activePhoto.year ? ` · ${activePhoto.year}` : ""}
              </span>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center text-[#ece7df]/80 hover:text-[#ece7df] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center min-h-0"
            >
              <div className="relative h-full w-full min-h-[55vh] max-h-[76vh]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveIdx(
                    (activeIdx - 1 + orderedPhotos.length) % orderedPhotos.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0c0b0a]/80 text-[#ece7df] border border-[#ece7df]/20 hover:bg-[#0c0b0a] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIdx((activeIdx + 1) % orderedPhotos.length)
                }
                aria-label="Next photo"
                className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0c0b0a]/80 text-[#ece7df] border border-[#ece7df]/20 hover:bg-[#0c0b0a] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium text-[#f3efe6]">
                {activePhoto.title}
              </p>
              <p className="mt-1 text-xs font-light text-[#a8a196]">
                {activePhoto.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

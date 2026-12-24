"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ARCHIVE_PHOTOS, type ArchivePhoto } from "../data/archive";

type TimelineKey = "all" | "2024" | "2025" | "2026" | "archive";

interface TimelineStep {
  key: TimelineKey;
  label: string;
  title: string;
  summary: string;
  match: (p: ArchivePhoto) => boolean;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    key: "all",
    label: "All",
    title: "2020 — 2026",
    summary: "Complete visual chronicle of awards, 75 Years of NDA, campaigns & behind-the-scenes frames.",
    match: () => true,
  },
  {
    key: "2024",
    label: "2024",
    title: "National Award & NDA",
    summary: "72nd National Film Awards Silver Lotus (Best Editing), DPIFF 2024 Trophy & Sudan Block production.",
    match: (p) => p.year === "2024",
  },
  {
    key: "2025",
    label: "2025",
    title: "Keynotes & Honours",
    summary: "Leadership Talk Series keynote (“A Middle Class Dream”), university honours & stage felicitations.",
    match: (p) => p.year === "2025",
  },
  {
    key: "2026",
    label: "2026",
    title: "MIFF & Festival Run",
    summary: "19th Mumbai International Film Festival National Competition & Mumba IFF 2026 Official Selection.",
    match: (p) => p.year === "2026",
  },
  {
    key: "archive",
    label: "On Set",
    title: "Sets, Press & Shows",
    summary: "Shoot days with Anil Kumble & Indian Army units, festival wins, campaign slates & series posters.",
    match: (p) => !p.year,
  },
];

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
      className="relative w-full bg-[#0d0c0b] text-[#eee9e0] py-20 md:py-28 border-t border-[#eee9e0]/8 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14">
        {/* Top editorial row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between pb-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#b48b70] uppercase">
              Milestones &amp; Archive
            </p>
            <h2 className="mt-3 font-sans text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#f3efe6]">
              Awards, NDA &amp; Behind the Lens
            </h2>
          </div>

          <p className="font-mono text-[10px] tracking-[0.2em] text-[#989186] uppercase tabular-nums shrink-0">
            {filteredPhotos.length} / {ARCHIVE_PHOTOS.length} Frames
          </p>
        </div>

        {/* Interactive Horizontal Timeline */}
        <div className="relative pt-4 pb-8 border-t border-[#eee9e0]/10">
          {/* Connecting baseline rail on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[24px] inset-x-0 h-[1px] bg-[#eee9e0]/12"
          />

          <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {TIMELINE_STEPS.map((step) => {
              const count = ARCHIVE_PHOTOS.filter(step.match).length;
              const isActive = step.key === activeKey;
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => {
                    setActiveKey(step.key);
                    setActiveIdx(null);
                  }}
                  className="group flex flex-col items-start text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-2.5 md:mb-3.5">
                    <span
                      className={`relative z-10 h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-[#e6c16a] bg-[#e6c16a] scale-125 shadow-[0_0_12px_rgba(230,193,106,0.55)]"
                          : "border-[#eee9e0]/35 bg-[#0d0c0b] group-hover:border-[#b48b70]"
                      }`}
                    />
                    <span
                      className={`font-mono text-[11px] tracking-[0.2em] uppercase transition-colors ${
                        isActive
                          ? "text-[#e6c16a]"
                          : "text-[#989186] group-hover:text-[#f3efe6]"
                      }`}
                    >
                      {step.label}
                    </span>
                    <span className="font-mono text-[9px] text-[#6d675e] tabular-nums">
                      ({count})
                    </span>
                  </div>

                  <span
                    className={`mt-1.5 md:mt-0 text-[13px] font-medium transition-colors ${
                      isActive
                        ? "text-[#f3efe6]"
                        : "text-[#a8a196] group-hover:text-[#eee9e0]"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active timeline era description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={activeStep.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mt-6 border-t border-[#eee9e0]/8 pt-5 max-w-2xl text-[13px] md:text-[14px] font-light leading-relaxed text-[#a8a196]"
            >
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#b48b70] uppercase mr-2.5">
                {activeStep.title}
              </span>
              {activeStep.summary}
            </motion.p>
          </AnimatePresence>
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
        All {filteredPhotos.length} frames streaming · Hover any row to pause ·
        Click any frame to inspect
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

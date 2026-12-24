"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
} from "lucide-react";

function LaurelBranch({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 28 60"
      aria-hidden="true"
      className={`h-14 w-7 shrink-0 text-[#b48b70]/75 transition-colors duration-300 group-hover:text-[#e6c16a] ${
        flip ? "-scale-x-100" : ""
      }`}
      fill="none"
    >
      <path
        d="M23 55C10 47 7 25 18 5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse cx="14.5" cy="48" rx="4.5" ry="2" transform="rotate(-35 14.5 48)" fill="currentColor" />
      <ellipse cx="9.5" cy="40" rx="4.8" ry="2" transform="rotate(-18 9.5 40)" fill="currentColor" />
      <ellipse cx="7.5" cy="31" rx="4.8" ry="2" transform="rotate(-2 7.5 31)" fill="currentColor" />
      <ellipse cx="8.5" cy="22" rx="4.6" ry="2" transform="rotate(14 8.5 22)" fill="currentColor" />
      <ellipse cx="12" cy="13.5" rx="4.2" ry="1.8" transform="rotate(30 12 13.5)" fill="currentColor" />
      <ellipse cx="18" cy="48" rx="3.4" ry="1.5" transform="rotate(28 18 48)" fill="currentColor" opacity="0.7" />
      <ellipse cx="15" cy="38" rx="3.4" ry="1.5" transform="rotate(40 15 38)" fill="currentColor" opacity="0.7" />
      <ellipse cx="14" cy="28" rx="3.2" ry="1.4" transform="rotate(52 14 28)" fill="currentColor" opacity="0.7" />
      <ellipse cx="15.5" cy="18.5" rx="3" ry="1.4" transform="rotate(64 15.5 18.5)" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

interface ScreeningPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  widthClass: string;
  objectPos?: string;
}

const SCREENING_FOLDER_URL =
  "https://drive.google.com/drive/folders/1dknMuSDj2oLmjdGf-WmvH9vXKhac4J_B";

const SCREENING_AWARDS = [
  {
    event: "Asian Television Awards",
    title: "Best Documentary (One-Off or Special)",
  },
  {
    event: "Asian Academy Creative Awards",
    title: "National Winner · Best Direction (Non Fiction)",
  },
  {
    event: "Mumbai International Film Festival",
    title: "Best Documentary 2025",
  },
];

const SCREENING_PHOTOS: ScreeningPhoto[] = [
  {
    id: "qa-stage",
    src: "/images/screening/qa-stage.jpg",
    alt: "Director Tanuj Bhatia on stage during the Operation Maa Q&A session",
    caption: "Director Tanuj Bhatia on stage for the live post-screening Q&A",
    tag: "01 · LIVE Q&A",
    widthClass: "w-[82vw] sm:w-[520px] md:w-[600px]",
    objectPos: "object-top",
  },
  {
    id: "poster",
    src: "/images/screening/poster.jpg",
    alt: "Illuminated Operation Maa screening poster at PVR Dynamix Mall Juhu",
    caption: "Lobby marquee poster — PVR Dynamix Mall, Juhu",
    tag: "02 · MARQUEE",
    widthClass: "w-[68vw] sm:w-[290px] md:w-[320px]",
    objectPos: "object-center",
  },
  {
    id: "audience-wide",
    src: "/images/screening/audience-wide.jpg",
    alt: "Packed audience watching Operation Maa inside PVR Audi 5",
    caption: "Full house inside Audi 5, PVR Dynamix Mall",
    tag: "03 · FULL HOUSE",
    widthClass: "w-[82vw] sm:w-[500px] md:w-[570px]",
    objectPos: "object-center",
  },
  {
    id: "audience-glow",
    src: "/images/screening/audience-glow.jpg",
    alt: "Viewers absorbed in Operation Maa under the glow of the cinema screen",
    caption: "Audi 5 bathed in the glow of the big screen",
    tag: "04 · SCREENING",
    widthClass: "w-[82vw] sm:w-[500px] md:w-[570px]",
    objectPos: "object-center",
  },
  {
    id: "applause",
    src: "/images/screening/applause.jpg",
    alt: "Audience applauding after the screening of Operation Maa",
    caption: "Applause following the screening and panel conversation",
    tag: "05 · APPLAUSE",
    widthClass: "w-[82vw] sm:w-[500px] md:w-[570px]",
    objectPos: "object-center",
  },
  {
    id: "audience-qa",
    src: "/images/screening/audience-qa.jpg",
    alt: "Audience member holding microphone during Q&A discussion",
    caption: "Interactive Q&A with viewers inside the auditorium",
    tag: "06 · DISCUSSION",
    widthClass: "w-[82vw] sm:w-[500px] md:w-[570px]",
    objectPos: "object-top",
  },
  {
    id: "team-board",
    src: "/images/screening/team-board.jpg",
    alt: "Director Tanuj Bhatia and team holding the Operation Maa DocuBay Screening Room board",
    caption: "Tanuj Bhatia and team on the red carpet with the film board",
    tag: "07 · RED CARPET",
    widthClass: "w-[82vw] sm:w-[500px] md:w-[570px]",
    objectPos: "object-top",
  },
  {
    id: "group-selfie",
    src: "/images/screening/group-selfie.jpg",
    alt: "Candid group selfie with Director Tanuj Bhatia after the screening",
    caption: "After the credits — team and guests celebrating together",
    tag: "08 · AFTER SHOW",
    widthClass: "w-[82vw] sm:w-[500px] md:w-[570px]",
    objectPos: "object-top",
  },
];

// Duplicate once so the filmstrip wraps smoothly into an infinite loop
const LOOP_PHOTOS = [
  ...SCREENING_PHOTOS.map((p, i) => ({ ...p, originalIndex: i, key: `a-${p.id}` })),
  ...SCREENING_PHOTOS.map((p, i) => ({ ...p, originalIndex: i, key: `b-${p.id}` })),
];

const AUTO_SCROLL_PX_PER_SEC = 48;

export function ScreeningHighlight() {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0, moved: false });

  const [isPlaying, setIsPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Sync pausedRef with user intent and lightbox state
  useEffect(() => {
    pausedRef.current =
      !isPlaying || hovered || activeIdx !== null || Boolean(prefersReducedMotion);
  }, [isPlaying, hovered, activeIdx, prefersReducedMotion]);

  // Smooth infinite rAF auto-scroll
  useEffect(() => {
    const el = trackRef.current;
    if (!el || prefersReducedMotion) return;

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      if (!pausedRef.current && !draggingRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += AUTO_SCROLL_PX_PER_SEC * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  // Update active indicator (01–08) cleanly while scrolling manually or automatically
  const handleTrackScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;
    const wrapped = ((el.scrollLeft % halfWidth) + halfWidth) % halfWidth;
    const idx = Math.floor((wrapped / halfWidth) * SCREENING_PHOTOS.length);
    setCurrentSlide(Math.min(SCREENING_PHOTOS.length - 1, Math.max(0, idx)));
  }, []);

  // Scroll smoothly to a specific slide index
  const scrollToSlide = (targetIdx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-carousel-card='true']");
    const card = cards[targetIdx];
    if (!card) return;
    const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const targetLeft = Math.max(0, card.offsetLeft - padLeft);
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
    setCurrentSlide(targetIdx % SCREENING_PHOTOS.length);
  };

  const stepCarousel = (dir: 1 | -1) => {
    const next =
      (currentSlide + dir + SCREENING_PHOTOS.length) % SCREENING_PHOTOS.length;
    scrollToSlide(next);
  };

  // Drag-to-scroll on desktop mouse
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || e.pointerType === "touch") return;
    draggingRef.current = true;
    dragStartRef.current = {
      x: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!draggingRef.current || !el) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 6) dragStartRef.current.moved = true;
    el.scrollLeft = dragStartRef.current.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  // Keyboard controls for fullscreen lightbox
  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight")
        setActiveIdx((i) =>
          i === null ? null : (i + 1) % SCREENING_PHOTOS.length
        );
      if (e.key === "ArrowLeft")
        setActiveIdx((i) =>
          i === null
            ? null
            : (i - 1 + SCREENING_PHOTOS.length) % SCREENING_PHOTOS.length
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIdx]);

  const activePhoto = activeIdx !== null ? SCREENING_PHOTOS[activeIdx] : null;

  return (
    <section
      id="screening"
      aria-label="Recent Film Screening"
      className="relative w-full bg-[#0b0b0a] text-[#eee9e0] py-20 md:py-28 border-t border-[#eee9e0]/8 overflow-x-clip"
    >
      {/* Header & Awards stay cleanly inside page container */}
      <div className="mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14">
        {/* Top premiere status bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#eee9e0]/10 font-mono text-[9px] md:text-[10px] tracking-[0.22em] uppercase">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#eb2f59]/40 bg-[#eb2f59]/10 px-3 py-1 text-[#ff6b8a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#eb2f59] animate-pulse" />
              <span>Premiere · 15 Dec 2026</span>
            </span>
            <span className="hidden sm:inline text-[#989186]">
              The DocuBay Screening Room × PVR INOX
            </span>
          </div>
          <span className="text-[#7c756b]">Juhu · Audi 05</span>
        </div>

        {/* Centerpiece: Monumental Title + Handwritten Note */}
        <div className="mt-12 md:mt-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#b48b70] uppercase">
              DocuBay Original · Special Theatrical Screening
            </p>
            <h2 className="mt-3 font-sans font-bold uppercase leading-[0.88] tracking-[-0.045em] text-[#f3efe6] text-[clamp(2.8rem,6.4vw,5.4rem)]">
              Operation Maa
            </h2>
            <p className="mt-2 ml-1 sm:ml-6 -rotate-2 inline-block font-marker font-medium text-[clamp(1.75rem,3.4vw,2.9rem)] leading-none text-[#e6c16a]">
              Live on Stage
            </p>
            <p className="mt-6 max-w-xl text-[14px] md:text-[16px] font-light leading-relaxed text-[#a8a196]">
              A packed theatrical evening at PVR Dynamix Mall featuring a live
              introduction and post-screening Q&amp;A with Director Tanuj
              Bhatia.
            </p>
          </motion.div>

          <a
            href={SCREENING_FOLDER_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex self-start md:self-end items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#eee9e0]/75 uppercase border-b border-[#eee9e0]/25 pb-1.5 transition-colors hover:text-[#e6c16a] hover:border-[#e6c16a] shrink-0"
          >
            <span>Full Screening Gallery</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Bespoke Cinema Festival Laurel Wreaths */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-y border-[#eee9e0]/10 py-8 md:grid-cols-3 md:gap-4">
          {SCREENING_AWARDS.map((award, idx) => (
            <div
              key={award.event}
              className={`group flex items-center justify-center gap-3 px-4 py-2 text-center transition-transform duration-300 hover:scale-[1.03] ${
                idx > 0 ? "md:border-l md:border-[#eee9e0]/8" : ""
              }`}
            >
              <LaurelBranch />
              <div className="max-w-[210px]">
                <p className="font-mono text-[8px] tracking-[0.2em] text-[#b48b70] uppercase leading-snug group-hover:text-[#e6c16a] transition-colors">
                  {award.event}
                </p>
                <p className="mt-1.5 text-[12px] md:text-[13px] font-medium leading-snug text-[#f3efe6]">
                  {award.title}
                </p>
              </div>
              <LaurelBranch flip />
            </div>
          ))}
        </div>

        {/* Carousel Control Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full border border-[#eee9e0]/20 px-3.5 py-1.5 font-mono text-[9px] tracking-[0.18em] text-[#eee9e0]/85 uppercase transition-colors hover:border-[#b48b70] hover:text-[#b48b70] cursor-pointer"
              aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3" />
                  <span>Auto-Scroll</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" />
                  <span>Paused</span>
                </>
              )}
            </button>

            <span className="font-mono text-[10px] tracking-[0.18em] text-[#989186] tabular-nums">
              {String(currentSlide + 1).padStart(2, "0")} /{" "}
              {String(SCREENING_PHOTOS.length).padStart(2, "0")}
            </span>

            <span className="hidden md:inline font-mono text-[9px] tracking-[0.18em] text-[#6d675e] uppercase">
              Hover to pause · Drag or scroll · Click to expand
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              aria-label="Previous screening photo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eee9e0]/20 text-[#eee9e0]/80 transition-colors hover:border-[#b48b70] hover:text-[#b48b70] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepCarousel(1)}
              aria-label="Next screening photo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eee9e0]/20 text-[#eee9e0]/80 transition-colors hover:border-[#b48b70] hover:text-[#b48b70] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-bleed Smooth Motion Filmstrip Carousel */}
      <div
        className="relative mt-6 w-full"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          draggingRef.current = false;
        }}
      >
        {/* Subtle edge fade masks so slides glide cleanly in/out */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 md:w-20 bg-gradient-to-r from-[#0b0b0a] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 md:w-20 bg-gradient-to-l from-[#0b0b0a] to-transparent"
        />

        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative flex gap-5 md:gap-7 overflow-x-auto px-5 md:px-10 lg:px-14 pb-2 select-none cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LOOP_PHOTOS.map((photo) => (
            <button
              key={photo.key}
              type="button"
              data-cursor="INSPECT"
              data-carousel-card="true"
              onClick={() => {
                if (dragStartRef.current.moved) return;
                setActiveIdx(photo.originalIndex);
              }}
              className={`group shrink-0 text-left focus:outline-none ${photo.widthClass}`}
            >
              <div className="relative h-[280px] sm:h-[340px] md:h-[400px] w-full overflow-hidden bg-[#161513] border border-[#eee9e0]/8">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 85vw, 600px"
                  className={`object-cover ${
                    photo.objectPos ?? "object-center"
                  } film-still transition-transform duration-700 ease-out group-hover:scale-[1.04] pointer-events-none`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="pointer-events-none absolute bottom-3.5 left-4 font-mono text-[9px] tracking-[0.2em] text-[#f3efe6]/92 uppercase">
                  {photo.tag}
                </span>
              </div>
              <p className="mt-3 text-[12px] md:text-[13px] font-light text-[#a8a196] group-hover:text-[#eee9e0] transition-colors truncate">
                {photo.caption}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Clickable moment progress indicators */}
      <div className="mx-auto mt-7 w-full max-w-[1460px] px-5 md:px-10 lg:px-14">
        <div className="flex items-center gap-2">
          {SCREENING_PHOTOS.map((photo, idx) => {
            const active = idx === currentSlide;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to ${photo.tag}`}
                title={photo.caption}
                className={`h-[2px] transition-all duration-300 cursor-pointer ${
                  active
                    ? "w-10 bg-[#b48b70]"
                    : "w-5 bg-[#eee9e0]/18 hover:bg-[#eee9e0]/45"
                }`}
              />
            );
          })}
        </div>
      </div>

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
            aria-label={activePhoto.caption}
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#070606]/95 p-5 md:p-10 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#b48b70] uppercase tabular-nums">
                {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(SCREENING_PHOTOS.length).padStart(2, "0")} ·{" "}
                {activePhoto.tag.replace(/^\d+\s*·\s*/, "")}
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
                  alt={activePhoto.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveIdx(
                    (activeIdx - 1 + SCREENING_PHOTOS.length) %
                      SCREENING_PHOTOS.length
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
                  setActiveIdx((activeIdx + 1) % SCREENING_PHOTOS.length)
                }
                aria-label="Next photo"
                className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0c0b0a]/80 text-[#ece7df] border border-[#ece7df]/20 hover:bg-[#0c0b0a] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <p className="mx-auto max-w-2xl text-center text-sm font-light text-[#cfc8bc]">
              {activePhoto.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

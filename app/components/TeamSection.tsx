"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";

interface TeamMember {
  id: string;
  index: string;
  name: string;
  role?: string;
  photo: string;
  objectPos: string;
  /** Slightly tone down brighter studio backdrops so all portraits sit cohesively */
  brightnessClass?: string;
  vignetteStrong?: boolean;
  isFounder?: boolean;
  bio?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tanuj-bhatia",
    index: "01",
    name: "Tanuj Bhatia",
    role: "Founder & Director",
    photo: "/images/team/tanuj-bhatia.png",
    objectPos: "object-[50%_18%]",
    isFounder: true,
    bio: "Founded Tanuj Bhatia Films in 2020 — directing National Award-winning documentaries, commercials, OTT series, and short films across Mumbai and Delhi.",
  },
  {
    id: "tanuka-laghate",
    index: "02",
    name: "Tanuka Laghate",
    role: "Director & Writer",
    photo: "/images/team/tanuka-laghate.png",
    objectPos: "object-[50%_22%]",
  },
  {
    id: "sudipto-acharyya",
    index: "03",
    name: "Sudipto Acharyya",
    photo: "/images/team/sudipto-acharyya.png",
    objectPos: "object-[50%_30%]",
  },
  {
    id: "shanu-singh-rajput",
    index: "04",
    name: "Shanu Singh Rajput",
    role: "Director of Photography",
    photo: "/images/team/shanu-singh-rajput.png",
    objectPos: "object-[50%_22%]",
  },
  {
    id: "jay-bhansali",
    index: "05",
    name: "Jay Bhansali",
    photo: "/images/team/jay-bhansali.png",
    objectPos: "object-[50%_20%]",
    brightnessClass: "brightness-[0.82] contrast-[1.12]",
    vignetteStrong: true,
  },
  {
    id: "manvir-singh-jasrotia",
    index: "06",
    name: "Manvir Singh Jasrotia",
    role: "Editor · 72nd National Film Award",
    photo: "/images/team/manvir-singh-jasrotia.jpeg",
    objectPos: "object-[50%_22%]",
  },
  {
    id: "hrushika-wankar",
    index: "07",
    name: "Hrushika Wankar",
    photo: "/images/team/hrushika-wankar.png",
    objectPos: "object-[50%_15%]",
  },
  {
    id: "vedashree-adige",
    index: "08",
    name: "Vedashree Adige",
    photo: "/images/team/vedashree-adige.png",
    objectPos: "object-[50%_18%]",
  },
];

function ViewfinderBrackets({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-3 z-20 transition-opacity duration-300 ${className}`}
    >
      <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-[#e6c16a]" />
      <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-[#e6c16a]" />
      <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-[#e6c16a]" />
      <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-[#e6c16a]" />
    </div>
  );
}

export function TeamSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const founder = TEAM_MEMBERS[0];
  const crew = TEAM_MEMBERS.slice(1);
  const selected = selectedIdx !== null ? TEAM_MEMBERS[selectedIdx] : null;

  const stepModal = useCallback((dir: 1 | -1) => {
    setSelectedIdx((prev) =>
      prev === null ? null : (prev + dir + TEAM_MEMBERS.length) % TEAM_MEMBERS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      else if (e.key === "ArrowRight") stepModal(1);
      else if (e.key === "ArrowLeft") stepModal(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedIdx, stepModal]);

  return (
    <>
      <section
        id="team"
        aria-label="The Team"
        className="relative w-full bg-[#0a0a09] text-[#eee9e0] pt-24 md:pt-32 pb-24 md:pb-32 border-t border-[#eee9e0]/8"
      >
        <div className="mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14">
          {/* Editorial Section Header */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between pb-10 md:pb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-7 bg-[#e6c16a]" />
                <p className="font-mono text-[10px] tracking-[0.26em] text-[#b8aa96] uppercase">
                  The Team
                </p>
              </div>
              <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-light leading-[1.03] tracking-[-0.03em] text-[#f3efe6]">
                The people behind the{" "}
                <span className="font-serif italic font-normal text-[#f2cf7e]">
                  frame.
                </span>
              </h2>
            </div>

            <span className="font-mono text-[9.5px] tracking-[0.22em] text-[#7c756b] tabular-nums uppercase shrink-0">
              {String(TEAM_MEMBERS.length).padStart(2, "0")} Members · Mumbai
              &amp; Delhi
            </span>
          </div>

          {/* 01 — Founder & Director Spotlight */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center border-y border-[#eee9e0]/12 py-12 md:py-16"
          >
            {/* Large Director Portrait */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setSelectedIdx(0)}
                aria-label={`View portrait of ${founder.name}`}
                className="group relative block w-full max-w-[440px] aspect-[4/4.7] overflow-hidden bg-[#11100e] border border-[#eee9e0]/12 transition-colors duration-300 hover:border-[#d8ab5b]/65 cursor-pointer text-left focus:outline-none"
              >
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className={`object-cover ${founder.objectPos} grayscale contrast-[1.08] brightness-[0.95] transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a09]/75 via-transparent to-[#0a0a09]/20" />
                <ViewfinderBrackets className="opacity-0 group-hover:opacity-100" />
                <span className="pointer-events-none absolute top-4 left-4 z-20 font-mono text-[9px] tracking-[0.22em] text-[#f2cf7e] tabular-nums drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                  {founder.index}
                </span>
              </button>
            </div>

            {/* Director Details */}
            <div className="lg:col-span-7 lg:pl-6 max-w-xl">
              <p className="font-mono text-[10px] tracking-[0.26em] text-[#e6c16a] uppercase">
                {founder.index} / {String(TEAM_MEMBERS.length).padStart(2, "0")}{" "}
                — {founder.role}
              </p>

              <h3 className="mt-4 text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em] text-[#f3efe6]">
                {founder.name}
              </h3>

              {founder.bio && (
                <p className="mt-5 text-[15px] md:text-[16px] font-light leading-[1.7] text-[#cfc8bc]">
                  {founder.bio}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#eee9e0]/12 pt-6 font-mono text-[9.5px] tracking-[0.2em] text-[#8f887d] uppercase">
                <span>Est. 2020</span>
                <span className="h-1 w-1 rounded-full bg-[#e6c16a]/70" />
                <span>72nd NFA Winner</span>
                <span className="h-1 w-1 rounded-full bg-[#e6c16a]/70" />
                <span>Direction &amp; Production</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIdx(0)}
                className="group mt-8 inline-flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-[#f3efe6] uppercase transition-colors hover:text-[#e6c16a] cursor-pointer"
              >
                <span>View Portrait</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* 02–08 — Balanced Core Crew Contact Sheet */}
          <div className="mt-14 md:mt-20">
            <div className="mb-10 flex items-baseline justify-between gap-4">
              <p className="font-mono text-[10px] tracking-[0.26em] text-[#989186] uppercase">
                Core Crew
              </p>
              <span className="font-mono text-[9.5px] tracking-[0.2em] text-[#6d675e] tabular-nums uppercase">
                02 — {String(TEAM_MEMBERS.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-7 gap-y-12">
              {crew.map((member, offset) => {
                const fullIdx = offset + 1;
                return (
                  <motion.article
                    key={member.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.6,
                      delay: (offset % 4) * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group w-full sm:w-[calc(50%-14px)] lg:w-[calc(25%-21px)]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIdx(fullIdx)}
                      aria-label={`View portrait of ${member.name}`}
                      className="block w-full text-left cursor-pointer focus:outline-none"
                    >
                      <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#11100e] border border-[#eee9e0]/10 transition-colors duration-300 group-hover:border-[#d8ab5b]/60">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                          className={`object-cover ${member.objectPos} grayscale ${
                            member.brightnessClass ??
                            "contrast-[1.08] brightness-[0.94]"
                          } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                        />

                        {/* Subtle tonal vignette — slightly deeper on lighter studio backdrops */}
                        {member.vignetteStrong ? (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_36%,rgba(10,10,9,0.72)_100%)]"
                          />
                        ) : null}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a09]/80 via-transparent to-[#0a0a09]/18"
                        />

                        <ViewfinderBrackets className="opacity-0 group-hover:opacity-100" />

                        <span className="pointer-events-none absolute top-4 left-4 z-20 font-mono text-[9px] tracking-[0.22em] text-[#eee9e0]/70 tabular-nums transition-colors duration-300 group-hover:text-[#f2cf7e] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                          {member.index}
                        </span>
                      </div>

                      {/* Clean editorial caption */}
                      <div className="mt-4 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="font-sans text-[13.5px] md:text-[14.5px] font-medium tracking-[0.18em] text-[#f3efe6] uppercase transition-colors duration-300 group-hover:text-[#f2cf7e]">
                            {member.name}
                          </h3>
                          <p className="mt-1.5 font-mono text-[9px] tracking-[0.2em] text-[#b48b70] uppercase">
                            {member.role || "Tanuj Bhatia Films"}
                          </p>
                        </div>

                        <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6d675e] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#e6c16a]" />
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Monochrome Portrait Lightbox Modal */}
      <AnimatePresence>
        {selected && selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#070606]/95 p-5 md:p-10 backdrop-blur-sm"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0 font-mono text-[10px] tracking-[0.22em] uppercase">
                <span className="text-[#e6c16a] tabular-nums">
                  {selected.index} /{" "}
                  {String(TEAM_MEMBERS.length).padStart(2, "0")}
                </span>
                <span className="text-[#eee9e0]/85 truncate">
                  {selected.name}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close portrait"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eee9e0]/15 text-[#eee9e0]/80 hover:border-[#e6c16a] hover:text-[#e6c16a] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Portrait + Prev/Next */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto my-6 flex w-full max-w-4xl flex-1 min-h-0 items-center justify-center"
            >
              <button
                type="button"
                onClick={() => stepModal(-1)}
                aria-label="Previous team member"
                className="absolute left-0 sm:left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#eee9e0]/20 bg-[#0b0a09]/75 text-[#eee9e0] hover:border-[#e6c16a] hover:text-[#e6c16a] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <motion.div
                key={selected.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative h-full w-full max-h-[70vh] max-w-[540px]"
              >
                <Image
                  src={selected.photo}
                  alt={selected.name}
                  fill
                  sizes="(max-width: 768px) 92vw, 540px"
                  className="object-contain grayscale contrast-[1.08]"
                />
              </motion.div>

              <button
                type="button"
                onClick={() => stepModal(1)}
                aria-label="Next team member"
                className="absolute right-0 sm:right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#eee9e0]/20 bg-[#0b0a09]/75 text-[#eee9e0] hover:border-[#e6c16a] hover:text-[#e6c16a] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div className="text-center">
              <p className="font-sans text-[14px] md:text-[16px] font-medium tracking-[0.26em] text-[#f3efe6] uppercase">
                {selected.name}
              </p>
              <p className="mt-1.5 font-mono text-[9.5px] tracking-[0.22em] text-[#e6c16a] uppercase">
                {selected.role || "Tanuj Bhatia Films"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

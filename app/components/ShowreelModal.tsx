"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { FILM_PROJECTS } from "../data/studio";

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  const [chapter, setChapter] = useState(0);
  const current = FILM_PROJECTS[chapter];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setChapter((c) => (c + 1) % FILM_PROJECTS.length);
      if (e.key === "ArrowLeft")
        setChapter((c) => (c - 1 + FILM_PROJECTS.length) % FILM_PROJECTS.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#070606]/96 p-5 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Tanuj Bhatia Films Showreel"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#b48b70] tabular-nums">
                {current.index}/{String(FILM_PROJECTS.length).padStart(2, "0")}
              </span>
              <span className="text-sm text-[#ece7df]/85 truncate">
                {current.title}
              </span>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <a
                href={current.driveViewUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] text-[#9a9389] uppercase hover:text-[#ece7df] transition-colors"
              >
                <span>Drive</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <button
                onClick={onClose}
                aria-label="Close showreel"
                className="flex h-9 w-9 items-center justify-center text-[#ece7df]/75 hover:text-[#ece7df] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="relative mx-auto my-6 w-full max-w-6xl aspect-video bg-black overflow-hidden border border-[#ece7df]/10">
            <iframe
              key={current.driveId}
              src={current.drivePreviewUrl}
              title={current.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />

            <button
              onClick={() =>
                setChapter(
                  (c) => (c - 1 + FILM_PROJECTS.length) % FILM_PROJECTS.length
                )
              }
              aria-label="Previous film"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0c0b0a]/75 text-[#ece7df] border border-[#ece7df]/15 hover:bg-[#0c0b0a] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() =>
                setChapter((c) => (c + 1) % FILM_PROJECTS.length)
              }
              aria-label="Next film"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0c0b0a]/75 text-[#ece7df] border border-[#ece7df]/15 hover:bg-[#0c0b0a] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[9px] tracking-[0.18em] text-[#9a9389] uppercase">
              {current.category} · {current.fileName} · {current.fileSize}
            </span>

            <div className="flex items-center gap-1.5 flex-wrap">
              {FILM_PROJECTS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setChapter(idx)}
                  aria-label={item.title}
                  title={item.title}
                  className={`h-[3px] w-6 transition-colors cursor-pointer ${
                    idx === chapter ? "bg-[#b0876e]" : "bg-[#ece7df]/20 hover:bg-[#ece7df]/45"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

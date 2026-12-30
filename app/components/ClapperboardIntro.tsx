"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const INTRO_STORAGE_KEY = "tbf-intro-played";
let introHasPlayed = false;

export function markIntroPlayed() {
  introHasPlayed = true;
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

function shouldSkipIntro(): boolean {
  if (introHasPlayed) return true;
  if (typeof window === "undefined") return false;
  if (window.location.hash) return true;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function ClapperboardIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [skipAnimation, setSkipAnimation] = useState(false);
  const [visible, setVisible] = useState(() => !introHasPlayed);

  useEffect(() => {
    if (prefersReducedMotion || shouldSkipIntro()) {
      markIntroPlayed();
      setSkipAnimation(true);
      setVisible(false);
      return;
    }

    markIntroPlayed();
    const exitTimer = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(exitTimer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  if (skipAnimation) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="tbf-loader"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.98 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setVisible(false)}
          role="presentation"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#090908] text-[#f3efe6] px-6 cursor-pointer select-none overflow-hidden"
        >
          {/* Warm gold/bronze radial glow so the thin monogram pops clearly */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(230,193,106,0.22)_0%,rgba(180,139,112,0.08)_45%,transparent_72%)] blur-xl"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Official TBF Monogram — brightened so dark-bronze strokes read clearly */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-24 w-28 sm:h-28 sm:w-32"
            >
              <Image
                src="/images/tbf-logo.png"
                alt="Tanuj Bhatia Films"
                fill
                priority
                className="object-contain brightness-[1.75] contrast-125 drop-shadow-[0_0_24px_rgba(230,193,106,0.4)]"
              />
            </motion.div>

            {/* Wordmark */}
            <motion.h2
              initial={{ opacity: 0, letterSpacing: "0.42em", y: 8 }}
              animate={{ opacity: 1, letterSpacing: "0.28em", y: 0 }}
              transition={{
                delay: 0.15,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 font-mono text-xs sm:text-sm font-medium text-[#f3efe6] uppercase"
            >
              Tanuj Bhatia Films
            </motion.h2>

            {/* Subtle Base & Year */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-2 font-mono text-[9px] tracking-[0.24em] text-[#e6c16a] uppercase"
            >
              Mumbai · Delhi · Est. 2020
            </motion.p>

            {/* Thin gold loader progress bar */}
            <div className="mt-8 h-[1.5px] w-44 sm:w-52 bg-[#eee9e0]/15 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.1,
                  duration: 1.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full bg-gradient-to-r from-[#b48b70] to-[#e6c16a]"
              />
            </div>
          </div>

          <p className="absolute bottom-8 font-mono text-[8px] tracking-[0.24em] text-[#6d675e] uppercase">
            Click anywhere to skip
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CinemaPolish() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.3 });
  const smoothY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.3 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let scrollTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest<HTMLElement>("[data-cursor]");
      if (labelEl?.dataset.cursor) {
        setCursorLabel(labelEl.dataset.cursor);
        setIsInteractive(true);
      } else {
        setCursorLabel(null);
        setIsInteractive(
          Boolean(target.closest("a, button, [role='button'], [role='slider']"))
        );
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => setIsScrolling(false), 160);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleLeave);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, [enabled, mouseX, mouseY]);

  const active = isInteractive || isScrolling || Boolean(cursorLabel);
  const boxWidth = cursorLabel ? 68 : isPressed ? 20 : active ? 34 : 24;
  const boxHeight = cursorLabel ? 40 : isPressed ? 20 : active ? 34 : 24;
  const bracketColor =
    cursorLabel || isPressed
      ? "#e6c16a"
      : active
      ? "rgba(243, 239, 230, 0.9)"
      : "rgba(243, 239, 230, 0.55)";

  return (
    <>
      {/* Subtle 35mm SVG film grain texture across viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] opacity-[0.032] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* 4-corner viewfinder reticle cursor */}
      {enabled && visible && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
          className="pointer-events-none fixed top-0 left-0 z-[120] -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={{
              width: boxWidth,
              height: boxHeight,
              scale: isPressed ? 0.88 : 1,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="relative flex items-center justify-center"
          >
            {/* 4 Corner Brackets */}
            <span
              style={{ borderColor: bracketColor }}
              className="absolute top-0 left-0 h-2 w-2 border-t-[1.5px] border-l-[1.5px] transition-colors duration-150"
            />
            <span
              style={{ borderColor: bracketColor }}
              className="absolute top-0 right-0 h-2 w-2 border-t-[1.5px] border-r-[1.5px] transition-colors duration-150"
            />
            <span
              style={{ borderColor: bracketColor }}
              className="absolute bottom-0 left-0 h-2 w-2 border-b-[1.5px] border-l-[1.5px] transition-colors duration-150"
            />
            <span
              style={{ borderColor: bracketColor }}
              className="absolute bottom-0 right-0 h-2 w-2 border-b-[1.5px] border-r-[1.5px] transition-colors duration-150"
            />

            {/* Center Dot or Contextual Label */}
            {cursorLabel ? (
              <span className="font-mono text-[8px] font-medium tracking-[0.2em] text-[#e6c16a] uppercase">
                {cursorLabel}
              </span>
            ) : (
              <span
                style={{ backgroundColor: bracketColor }}
                className={`h-1 w-1 rounded-full transition-transform duration-150 ${
                  isPressed ? "scale-150" : "scale-100"
                }`}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </>
  );
}

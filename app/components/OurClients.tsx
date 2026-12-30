"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ClientPartner {
  id: string;
  name: string;
  sublabel?: string;
  category: string;
  accent: string;
  collaboration?: string;
  renderLogo: () => React.ReactNode;
}

const CLIENTS: ClientPartner[] = [
  {
    id: "nda",
    name: "National Defence Academy",
    sublabel: "Khadakwasla",
    category: "Institution",
    accent: "#e6c16a",
    collaboration: "75 Years of NDA — Feature Documentary (72nd National Film Award)",
    renderLogo: () => (
      <svg viewBox="0 0 64 48" className="h-11 w-14" fill="none" aria-hidden="true">
        <path
          d="M16 36 L48 12 M48 36 L16 12"
          stroke="#e6c16a"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M32 8 C37 8 41 12 41 18 C41 26 32 34 32 34 C32 34 23 26 23 18 C23 12 27 8 32 8 Z"
          stroke="#e6c16a"
          strokeWidth="1.6"
          fill="#8f2536"
          fillOpacity="0.85"
        />
        <circle cx="32" cy="18" r="3.2" fill="#e6c16a" />
        <path d="M18 41 H46" stroke="#e6c16a" strokeWidth="1.3" strokeOpacity="0.7" />
      </svg>
    ),
  },
  {
    id: "indian-army",
    name: "Indian Army",
    sublabel: "Armed Forces",
    category: "Defence",
    accent: "#c8a951",
    collaboration: "Non-fiction storytelling & Regiment Diaries field productions",
    renderLogo: () => (
      <svg viewBox="0 0 64 48" className="h-11 w-14" fill="none" aria-hidden="true">
        <path
          d="M14 38 L50 10 M50 38 L14 10"
          stroke="#c8a951"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M12 36 L18 40 M52 36 L46 40"
          stroke="#5f7d4e"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="13" r="4.5" stroke="#c8a951" strokeWidth="1.6" fill="#4e6b44" fillOpacity="0.6" />
        <path d="M26 21 H38" stroke="#c8a951" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "mankind",
    name: "Mankind",
    sublabel: "Serving Life",
    category: "Healthcare",
    accent: "#e11d48",
    collaboration: "White Coat Legends — Presented with Docflix",
    renderLogo: () => (
      <svg viewBox="0 0 80 44" className="h-11 w-16" fill="none" aria-hidden="true">
        <circle cx="24" cy="22" r="10.5" stroke="#e11d48" strokeWidth="1.8" fill="#e11d48" fillOpacity="0.14" />
        <path
          d="M19 25 V19 L24 23 L29 19 V25"
          stroke="#f3efe6"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M39 22 H66" stroke="#e11d48" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M61 18 L66 22 L61 26" stroke="#e11d48" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "hdfc-life",
    name: "HDFC Life",
    sublabel: "Sar Utha Ke Jiyo",
    category: "Brand Film",
    accent: "#ef4444",
    collaboration: "HDFC Life Dabbawala & #SadaSurakshitRahe Campaign Films",
    renderLogo: () => (
      <svg viewBox="0 0 56 52" className="h-11 w-12" fill="none" aria-hidden="true">
        <path
          d="M28 6 C40 6 48 14 48 25 C48 36 37 42 26 47 L27 39 C16 38 8 33 8 25 C8 14 16 6 28 6 Z"
          stroke="#f3efe6"
          strokeWidth="1.5"
          fill="#1e3a8a"
          fillOpacity="0.75"
        />
        <rect x="20" y="16" width="16" height="16" stroke="#ef4444" strokeWidth="2.2" fill="#ef4444" fillOpacity="0.2" />
        <rect x="25.5" y="21.5" width="5" height="5" fill="#f3efe6" />
      </svg>
    ),
  },
  {
    id: "epic-tv",
    name: "EPIC TV",
    sublabel: "Television Network",
    category: "Broadcast",
    accent: "#f97316",
    collaboration: "Regiment Diaries Season 2 — Parachute Special Forces",
    renderLogo: () => (
      <svg viewBox="0 0 96 40" className="h-10 w-20" fill="none" aria-hidden="true">
        <text
          x="48"
          y="27"
          textAnchor="middle"
          fill="#f3efe6"
          fontSize="24"
          fontWeight="700"
          letterSpacing="-1.2"
          fontFamily="var(--font-sans), sans-serif"
        >
          epic
        </text>
        <circle cx="62" cy="9" r="3" fill="#f97316" />
      </svg>
    ),
  },
  {
    id: "pune-police",
    name: "Pune Police",
    sublabel: "पुणे पोलीस",
    category: "Civic",
    accent: "#3b82f6",
    collaboration: "Police Campaign Film — Direction & Production",
    renderLogo: () => (
      <svg viewBox="0 0 56 56" className="h-11 w-12" fill="none" aria-hidden="true">
        <path
          d="M14 12 H42 V28 C42 38 28 46 28 46 C28 46 14 38 14 28 V12 Z"
          stroke="#facc15"
          strokeWidth="1.6"
          fill="#1d4ed8"
          fillOpacity="0.55"
        />
        <polygon
          points="28,18 30.8,24 37,24.8 32.3,29 33.6,35.2 28,32 22.4,35.2 23.7,29 19,24.8 25.2,24"
          stroke="#facc15"
          strokeWidth="1.4"
          fill="#ef4444"
          fillOpacity="0.7"
        />
      </svg>
    ),
  },
  {
    id: "punit-balan",
    name: "Punit Balan Group",
    sublabel: "Production Partner",
    category: "Production",
    accent: "#e6c16a",
    collaboration: "Co-production partner on 75 Years of NDA",
    renderLogo: () => (
      <svg viewBox="0 0 56 56" className="h-11 w-12" fill="none" aria-hidden="true">
        <rect
          x="10"
          y="10"
          width="36"
          height="36"
          rx="10"
          stroke="#e6c16a"
          strokeWidth="1.8"
          fill="#e6c16a"
          fillOpacity="0.14"
        />
        <text
          x="28"
          y="33"
          textAnchor="middle"
          fill="#f3efe6"
          fontSize="13"
          fontWeight="700"
          letterSpacing="0.8"
          fontFamily="var(--font-sans), sans-serif"
        >
          PBG
        </text>
      </svg>
    ),
  },
  {
    id: "triumph",
    name: "Triumph Motorcycles",
    sublabel: "Himalayan Escape",
    category: "Automotive",
    accent: "#ef4444",
    collaboration: "Himalayan Escape — Brand Film Production",
    renderLogo: () => (
      <svg viewBox="0 0 60 52" className="h-11 w-14" fill="none" aria-hidden="true">
        <path
          d="M10 12 H50 L30 44 Z"
          stroke="#f3efe6"
          strokeWidth="1.6"
          strokeLinejoin="round"
          fill="#dc2626"
          fillOpacity="0.25"
        />
        <path d="M18 18 H42 M30 18 V35" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function OurClients() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + CLIENTS.length) % CLIENTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CLIENTS.length);
  };

  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className="scroll-mt-20 relative w-full bg-[#090807] text-[#eee9e0] py-20 md:py-28 border-t border-[#d8ab5b]/15 overflow-hidden"
    >
      {/* Atmospheric cinema camera, glowing studio spotlight & curved filmstrip backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <Image
          src="/images/clients-studio-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,8,7,0.92)_0%,rgba(9,8,7,0.62)_45%,rgba(9,8,7,0.38)_75%,rgba(9,8,7,0.72)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,8,7,0.45)_0%,rgba(9,8,7,0.12)_42%,rgba(9,8,7,0.88)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1460px] px-5 md:px-10 lg:px-14">
        {/* Editorial Heading */}
        <div className="max-w-2xl mb-12 md:mb-14">
          <div className="flex items-center gap-3.5">
            <span className="h-px w-8 bg-[#e6c16a]" />
            <p className="font-mono text-[10px] tracking-[0.28em] text-[#e6c16a] uppercase">
              The Partners
            </p>
          </div>

          <h2 className="mt-3.5 text-[clamp(2.6rem,5.4vw,4.6rem)] font-light leading-[1.02] tracking-[-0.03em] text-[#f5f1e8]">
            Our{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#f7dda0] via-[#e5b864] to-[#c99545] bg-clip-text text-transparent pr-2">
              Clients
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] md:text-[16px] font-light leading-relaxed text-[#cfc7ba]">
            Trusted by leading organizations, institutions and brands.
          </p>

          <span
            aria-hidden="true"
            className="mt-5 block h-px w-16 bg-gradient-to-r from-[#e6c16a]/85 to-transparent"
          />
        </div>

        {/* 4×2 Rounded Glass Client Cards with Side Circular Arrow Controls */}
        <div className="relative lg:px-16">
          {/* Left Prev Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Highlight previous client"
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-[#d8ab5b]/60 bg-[#0b0a09]/80 text-[#f3efe6] backdrop-blur-sm transition-all duration-300 hover:border-[#f2cf7e] hover:bg-[#f2cf7e] hover:text-[#0b0a09] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          {/* Right Next Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Highlight next client"
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-[#d8ab5b]/60 bg-[#0b0a09]/80 text-[#f3efe6] backdrop-blur-sm transition-all duration-300 hover:border-[#f2cf7e] hover:bg-[#f2cf7e] hover:text-[#0b0a09] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {CLIENTS.map((client, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={client.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 16 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    delay: idx * 0.045,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  title={client.collaboration}
                  className={`group relative flex min-h-[156px] md:min-h-[168px] flex-col items-center justify-center overflow-hidden rounded-xl border px-4 py-6 text-center backdrop-blur-[4px] transition-all duration-300 cursor-pointer focus:outline-none ${
                    isActive
                      ? "border-[#e6c16a] bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,193,106,0.16)_0%,rgba(20,17,12,0.92)_62%,rgba(13,12,10,0.96)_100%)] shadow-[0_0_28px_rgba(230,193,106,0.28),inset_0_0_22px_rgba(230,193,106,0.08)]"
                      : "border-[#eee9e0]/12 bg-[#141210]/82 hover:border-[#d8ab5b]/55 hover:bg-[#1a1713]/90"
                  }`}
                >
                  {/* Top subtle champagne edge shimmer when active */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-4 h-px bg-gradient-to-r from-transparent via-[#fae6b0] to-transparent"
                    />
                  )}

                  <div
                    className={`relative z-10 flex h-12 items-center justify-center transition-transform duration-300 ${
                      isActive ? "scale-105" : "group-hover:scale-105"
                    }`}
                  >
                    {client.renderLogo()}
                  </div>

                  <span
                    className={`relative z-10 mt-3.5 text-[13px] md:text-[14px] font-medium leading-tight transition-colors ${
                      isActive
                        ? "text-[#f8f3e8]"
                        : "text-[#ebe5da] group-hover:text-[#f8f3e8]"
                    }`}
                  >
                    {client.name}
                  </span>

                  <span
                    className={`relative z-10 mt-1.5 font-mono text-[8px] md:text-[8.5px] tracking-[0.22em] uppercase transition-colors ${
                      isActive
                        ? "text-[#e6c16a]"
                        : "text-[#928a7e] group-hover:text-[#c7bfb2]"
                    }`}
                  >
                    {client.category}
                  </span>

                  {/* Bottom golden dash accent pill */}
                  <span
                    aria-hidden="true"
                    className={`relative z-10 mt-4 h-[1.5px] rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-[#f2cf7e] shadow-[0_0_8px_rgba(230,193,106,0.65)]"
                        : "w-6 bg-[#d8ab5b]/45 group-hover:w-8 group-hover:bg-[#e6c16a]"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bottom Hairline Footer Rule */}
        <div className="mt-14 md:mt-16 flex items-center gap-5 md:gap-7">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d8ab5b]/40 to-[#d8ab5b]/45"
          />
          <p className="font-mono text-[9px] md:text-[9.5px] tracking-[0.28em] text-[#cbbca5] uppercase whitespace-nowrap">
            Trusted by Industry Leaders
          </p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d8ab5b]/40 to-[#d8ab5b]/45"
          />
        </div>
      </div>
    </section>
  );
}

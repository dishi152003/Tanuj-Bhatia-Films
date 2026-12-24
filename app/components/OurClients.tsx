"use client";

import { motion, useReducedMotion } from "framer-motion";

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

  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className="relative w-full bg-[#0a0a09] text-[#eee9e0] py-24 md:py-32 px-5 md:px-10 lg:px-14 border-t border-[#eee9e0]/8 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="mb-14 md:mb-16">
          <p className="font-mono text-[9px] md:text-[10px] tracking-[0.26em] text-[#b48b70] uppercase">
            The Partners
          </p>
          <h2 className="mt-2.5 font-sans text-[clamp(2rem,4vw,3.1rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#f3efe6]">
            Our Clients
          </h2>
        </div>

        {/* Staggered 3D Entrance + Gentle Ambient Float Grid */}
        <div
          className="mx-auto grid w-full max-w-[960px] grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6"
          style={{ perspective: "1000px" }}
        >
          {CLIENTS.map((client, idx) => (
            <motion.div
              key={client.id}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 26, rotateX: 18, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: idx * 0.06,
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -5, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 4.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.45,
                      }
                }
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -8, scale: 1.03, transition: { duration: 0.25 } }
                }
                className="group relative flex aspect-[5/4] flex-col items-center justify-center overflow-hidden border border-[#eee9e0]/10 bg-[#11100e] px-4 py-5 text-center transition-colors duration-300 hover:border-[#eee9e0]/25 hover:bg-[#161411]"
              >
                {/* Brand-colored top accent bar */}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: client.accent }}
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] opacity-35 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Soft brand-colored ambient radial glow on hover */}
                <span
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle at 50% 42%, ${client.accent}24 0%, transparent 70%)`,
                  }}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
                  {client.renderLogo()}
                </div>

                <span className="relative z-10 mt-3 text-[12px] font-medium leading-tight text-[#f3efe6]">
                  {client.name}
                </span>

                <span className="relative z-10 mt-1 font-mono text-[8px] tracking-[0.18em] text-[#8f887d] uppercase">
                  {client.category}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center font-mono text-[8px] md:text-[9px] tracking-[0.28em] text-[#6d675e] uppercase">
          And many more stories to tell
        </p>
      </div>
    </section>
  );
}

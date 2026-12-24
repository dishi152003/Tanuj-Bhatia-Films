"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PLATFORMS, FILM_PROJECTS } from "../data/studio";

const CREDENTIALS = [
  {
    value: "2020",
    label: "Year Founded",
    note: "Mumbai & Delhi",
  },
  {
    value: "72nd NFA",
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

export function StudioManifesto() {
  return (
    <section
      id="about"
      className="scroll-mt-16 md:scroll-mt-[72px] w-full bg-[#131210] py-20 md:py-28 px-5 md:px-10 lg:px-14 border-t border-[#eee9e0]/8"
    >
      <div className="mx-auto w-full max-w-[1460px]">
        {/* Clear About Section Header (removes duplicate intro strip) */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between pb-10 md:pb-12">
          <div>
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#b48b70] uppercase">
              About · Est. 2020
            </p>
            <h2 className="mt-3 font-sans text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#f3efe6]">
              The Studio &amp; Philosophy
            </h2>
          </div>

          <a
            href="#core-philosophy"
            className="group inline-flex self-start md:self-end items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#eee9e0]/75 uppercase transition-colors hover:text-[#e6c16a] shrink-0"
          >
            <span>Director &amp; Story</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* 4-figure credential strip */}
        <div className="grid grid-cols-2 gap-6 border-y border-[#eee9e0]/10 py-8 lg:grid-cols-4 lg:gap-8">
          {CREDENTIALS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.06, duration: 0.5 }}
              className="space-y-1.5"
            >
              <p className="font-sans text-2xl sm:text-3xl md:text-4xl font-light tracking-[-0.03em] text-[#f3efe6] tabular-nums">
                {stat.value}
              </p>
              <p className="font-mono text-[9px] tracking-[0.22em] text-[#b48b70] uppercase">
                {stat.label}
              </p>
              <p className="text-[12px] font-light text-[#8f887d]">
                {stat.note}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Full About, Director Spotlight & Core Philosophy */}
        <div
          id="core-philosophy"
          className="scroll-mt-24 grid grid-cols-1 gap-12 pt-14 md:pt-20 md:grid-cols-12"
        >
          {/* Left column: Director Spotlight Card */}
          <div className="md:col-span-5 lg:col-span-4">
            <h2 className="font-mono text-[10px] tracking-[0.26em] text-[#989186] uppercase">
              Director Spotlight
            </h2>

            <motion.figure
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 overflow-hidden border border-[#eee9e0]/12 bg-[#0f0e0c]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0908]">
                <Image
                  src="/images/archive/p30.jpg"
                  alt="Director Tanuj Bhatia framing a shot on the camera monitor"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-center grayscale contrast-[1.08] transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[9px] tracking-[0.22em] text-[#e6c16a] uppercase">
                    Founder &amp; Director
                  </p>
                  <p className="mt-1 font-sans text-xl md:text-2xl font-medium tracking-[-0.02em] text-[#f3efe6]">
                    Tanuj Bhatia
                  </p>
                </div>
              </div>
              <figcaption className="p-5 space-y-3 border-t border-[#eee9e0]/10">
                <p className="text-[13px] font-light leading-relaxed text-[#a8a196]">
                  Writer, director, and storyteller recognised at the 72nd
                  National Film Awards, Asian Television Awards, Asian Academy
                  Creative Awards, DPIFF 2024, and MIFF.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Documentary", "Commercials", "OTT Series"].map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[8px] tracking-[0.18em] text-[#cfc8bc]/80 uppercase border border-[#eee9e0]/15 px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          </div>

          {/* Right column: About & Core Philosophy */}
          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6 max-w-2xl space-y-12">
            {/* About Narrative */}
            <div className="space-y-5 md:pt-9">
              <p className="text-[15px] md:text-[17px] font-light leading-[1.7] text-[#cfc8bc]">
                Rooted in the power of cinema, we craft films that represent our
                clients not merely as brands, but as identities with soul. For
                audiences, we create immersive experiences &mdash; a
                rollercoaster of emotion, adrenaline, and impact that lingers
                long after the credits roll.
              </p>
              <p className="text-[15px] md:text-base font-light leading-[1.7] text-[#a8a196]">
                Backed by an exceptionally talented team with years of hands-on
                filmmaking expertise, TBF has delivered award-winning
                commercials, shows, and films across leading platforms including{" "}
                <span className="font-normal text-[#eee9e0]">
                  Netflix, Amazon Prime, Zee, and Jio Hotstar
                </span>
                .
              </p>
            </div>

            {/* Core Philosophy */}
            <div className="border-t border-[#eee9e0]/10 pt-10 space-y-5">
              <h3 className="font-mono text-[10px] tracking-[0.26em] text-[#b48b70] uppercase">
                Core Philosophy
              </h3>

              <p className="text-2xl md:text-3xl font-light leading-[1.3] tracking-[-0.025em] text-[#eee9e0]">
                Everything begins with a dream.
              </p>

              <p className="text-[15px] md:text-base font-light leading-[1.7] text-[#a8a196]">
                TBF was once the dream of one individual &mdash; an idea fuelled
                by belief, passion, and persistence. Today, it stands as a home
                for creative minds who collaborate freely to narrate, write,
                live, believe, and share stories through the powerful medium of
                film.
              </p>

              <p className="text-[15px] md:text-base font-light leading-[1.7] text-[#a8a196]">
                From planting the seed to bearing fruit, we create films across
                formats and genres because meaningful stories uplift society
                while gently touching hearts and stirring emotions that remain
                long after the screen fades to black.
              </p>

              <div className="pt-2 space-y-1.5 border-l border-[#b48b70]/50 pl-5">
                <p className="text-[15px] md:text-[17px] font-light leading-relaxed text-[#eee9e0]">
                  At TBF, we dare to dream big &mdash; and we do something about
                  it.
                </p>
                <p className="text-[15px] md:text-[17px] font-light italic text-[#cfc8bc]">
                  Because everything begins with a dream.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Upgraded Monochrome Platforms & Clients Wall */}
        <div className="mt-20 border-t border-[#eee9e0]/10 pt-10">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[9px] tracking-[0.24em] text-[#7c756b] uppercase">
              Featured on &amp; produced for
            </p>
            <p className="font-mono text-[9px] tracking-[0.2em] text-[#5e5850] uppercase">
              Platforms · Broadcasters · Brands
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 border-t border-l border-[#eee9e0]/10">
            {PLATFORMS.map((platform) => (
              <div
                key={platform.name}
                className="group flex flex-col justify-between gap-2 border-r border-b border-[#eee9e0]/10 px-5 py-6 transition-colors hover:bg-[#191714]"
              >
                <span className="font-mono text-[8px] tracking-[0.22em] text-[#6d675e] uppercase group-hover:text-[#b48b70] transition-colors">
                  {platform.kind}
                </span>
                <span className="text-sm md:text-[15px] font-light tracking-[-0.01em] text-[#eee9e0]/80 group-hover:text-[#f3efe6] transition-colors">
                  {platform.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { STUDIO_SERVICES } from "../data/studio";

interface ServicesSectionProps {
  onOpenInquiry: (subject?: string) => void;
}

export function ServicesSection({ onOpenInquiry }: ServicesSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="services"
      className="w-full bg-[#0d0c0b] py-24 md:py-32 px-5 md:px-10 lg:px-14 border-t border-[#eee9e0]/8"
    >
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-mono text-[10px] tracking-[0.26em] text-[#989186] uppercase">
              Services
            </h2>
            <p className="max-w-xs text-[14px] font-light leading-relaxed text-[#8f887d]">
              From concept and field access to final DI grade. Select a
              discipline to view deliverables and related films.
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="border-t border-[#eee9e0]/12">
              {STUDIO_SERVICES.map((service, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={service.title}
                    className="border-b border-[#eee9e0]/12 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="group w-full py-7 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`font-mono text-[10px] tabular-nums transition-colors ${
                            isOpen
                              ? "text-[#e6c16a]"
                              : "text-[#7c756b] group-hover:text-[#b48b70]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <h3
                          className={`text-xl md:text-2xl font-light tracking-[-0.02em] transition-colors ${
                            isOpen
                              ? "text-[#f3efe6]"
                              : "text-[#eee9e0]/85 group-hover:text-[#f3efe6]"
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-[#e6c16a]/60 text-[#e6c16a]"
                            : "border-[#eee9e0]/18 text-[#989186] group-hover:border-[#eee9e0]/45 group-hover:text-[#f3efe6]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8 pl-8 md:pl-9 grid grid-cols-1 gap-7 sm:grid-cols-12">
                            <div className="sm:col-span-7 space-y-5">
                              <p className="text-[14px] md:text-[15px] font-light leading-relaxed text-[#cfc8bc]">
                                {service.summary}
                              </p>

                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                                {service.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-center gap-2 text-[12px] font-light text-[#a8a196]"
                                  >
                                    <span className="h-1 w-1 rounded-full bg-[#b48b70] shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="sm:col-span-5 flex flex-col justify-between gap-5 sm:border-l sm:border-[#eee9e0]/10 sm:pl-6">
                              <div>
                                <p className="font-mono text-[9px] tracking-[0.2em] text-[#7c756b] uppercase">
                                  Related Work
                                </p>
                                <div className="mt-2.5 flex flex-wrap gap-2">
                                  {service.examples.map((title) => (
                                    <span
                                      key={title}
                                      className="font-mono text-[9px] tracking-[0.12em] text-[#eee9e0]/80 border border-[#eee9e0]/15 px-2.5 py-1"
                                    >
                                      {title}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  onOpenInquiry(
                                    `${service.title} — New Project`
                                  )
                                }
                                className="group/cta inline-flex self-start items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#e6c16a] uppercase border-b border-[#e6c16a]/50 pb-1 transition-colors hover:text-[#f3efe6] hover:border-[#f3efe6] cursor-pointer"
                              >
                                <span>Book This Service</span>
                                <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover/cta:translate-x-1" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

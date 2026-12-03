"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { services } from "@/data/studio";
import { SplitLineText } from "@/components/motion/SplitLineText";

export function ServicesSection() {
  const [openId, setOpenId] = useState<string>(services[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activePreview =
    services.find((s) => s.id === (hoveredId ?? openId)) ?? services[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F5F1EA] py-24 text-[#1A1A1A] md:py-36"
    >
      <div className="studio-container">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#1A1A1A]/12 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
              03 — Disciplines & Scope
            </span>
            <SplitLineText
              id="services-heading"
              as="h2"
              lines={["Studio Services"]}
              className="mt-3 font-serif text-[clamp(2.4rem,4.5vw,4.5rem)] font-light leading-[1.0] tracking-[-0.025em] text-[#1A1A1A]"
            />
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#5E584F]">
            From architectural shell reconfigurations to bespoke stone furniture and
            physically accurate daylight studies—delivered under a single studio roof.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Interactive Accordion List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#1A1A1A]/12 border-b border-[#1A1A1A]/12">
              {services.map((service) => {
                const isOpen = openId === service.id;

                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setHoveredId(service.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="group py-6 md:py-7"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? "" : service.id)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                      data-cursor="pointer"
                    >
                      <div className="flex items-baseline gap-5 md:gap-8">
                        <span className="font-sans text-xs tracking-[0.2em] text-[#B08D57]">
                          {service.index}
                        </span>
                        <h3 className="font-serif text-2xl font-light tracking-[-0.015em] text-[#1A1A1A] transition-transform duration-300 group-hover:translate-x-2 md:text-4xl">
                          {service.title}
                        </h3>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F1EA]"
                            : "border-[#1A1A1A]/20 text-[#1A1A1A] group-hover:border-[#B08D57]"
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
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pl-9 pt-5 md:pl-14">
                            <p className="font-serif text-lg italic text-[#1A1A1A]/90 md:text-xl">
                              {service.tagline}
                            </p>
                            <p className="mt-3 max-w-xl font-sans text-sm leading-[1.75] text-[#5E584F]">
                              {service.description}
                            </p>
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="rounded-full border border-[#8A9A8B]/40 bg-[#EBE4D8]/60 px-3.5 py-1.5 font-sans text-[11px] tracking-[0.06em] text-[#1A1A1A]"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>

                            {/* Mobile inline preview */}
                            <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden lg:hidden">
                              <Image
                                src={service.image.url}
                                alt={service.image.alt}
                                fill
                                sizes="100vw"
                                className="warm-grade object-cover"
                              />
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

          {/* Desktop Hover/Active Image Reveal Stage */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EBE4D8] shadow-[0_28px_55px_-25px_rgba(26,26,26,0.22)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreview.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.05 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activePreview.image.url}
                      alt={activePreview.image.alt}
                      fill
                      sizes="40vw"
                      className="warm-grade object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-[#F5F1EA]">
                      <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
                        Discipline {activePreview.index}
                      </span>
                      <p className="mt-1 font-serif text-2xl font-light">
                        {activePreview.title}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

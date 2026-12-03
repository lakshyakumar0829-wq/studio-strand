"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { processSteps } from "@/data/studio";
import { SplitLineText } from "@/components/motion/SplitLineText";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, index) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const currentStep = processSteps[activeIndex] ?? processSteps[0];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-[#1A1A1A] py-24 text-[#F5F1EA] md:py-36"
    >
      <div className="studio-container">
        <div className="mb-14 flex items-center justify-between border-b border-[#F5F1EA]/12 pb-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
            04 — Architectural Methodology
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#A79F93]">
            Five Deliberate Stages
          </span>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Stage */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SplitLineText
                id="process-heading"
                as="h2"
                lines={["From First Light", "to Final Handover"]}
                className="font-serif text-[clamp(2.3rem,4.2vw,4rem)] font-light leading-[1.02] tracking-[-0.025em] text-[#F5F1EA]"
              />

              {/* Progress Pills */}
              <div className="mt-8 flex items-center gap-2">
                {processSteps.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    aria-label={`Stage ${s.step}: ${s.title}`}
                    onClick={() => {
                      setActiveIndex(idx);
                      stepRefs.current[idx]?.scrollIntoView({
                        behavior: prefersReducedMotion ? "auto" : "smooth",
                        block: "center",
                      });
                    }}
                    className={`h-1 transition-all duration-500 ${
                      idx === activeIndex
                        ? "w-10 bg-[#B08D57]"
                        : "w-4 bg-[#F5F1EA]/20 hover:bg-[#F5F1EA]/40"
                    }`}
                  />
                ))}
                <span className="ml-3 font-sans text-[11px] tabular-nums uppercase tracking-[0.2em] text-[#A79F93]">
                  0{activeIndex + 1} / 0{processSteps.length}
                </span>
              </div>

              {/* Sticky Preview Visual */}
              <div className="relative mt-8 hidden aspect-[4/3] w-full overflow-hidden bg-[#22201E] lg:block">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.step}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={currentStep.image.url}
                      alt={currentStep.image.alt}
                      fill
                      sizes="40vw"
                      className="warm-grade object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                      <div>
                        <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                          {currentStep.duration}
                        </span>
                        <p className="font-serif text-2xl text-[#F5F1EA]">
                          {currentStep.title}
                        </p>
                      </div>
                      <span className="font-serif text-4xl font-light text-[#F5F1EA]/30">
                        {currentStep.step}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Scroll Timeline Steps */}
          <div className="lg:col-span-7">
            <div className="relative border-l border-[#F5F1EA]/15 pl-7 md:pl-12">
              {processSteps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={step.step}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative pb-16 last:pb-4 transition-opacity duration-500 md:pb-24 ${
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                    }`}
                  >
                    {/* Timeline Node */}
                    <span
                      className={`absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full border transition-all duration-500 md:-left-[53px] ${
                        isActive
                          ? "scale-125 border-[#B08D57] bg-[#B08D57] shadow-[0_0_0_6px_rgba(176,141,87,0.18)]"
                          : "border-[#F5F1EA]/35 bg-[#1A1A1A]"
                      }`}
                    />

                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-sans text-xs tracking-[0.22em] text-[#B08D57]">
                        Phase {step.step}
                      </span>
                      <span className="h-[1px] w-6 bg-[#F5F1EA]/20" />
                      <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#A79F93]">
                        {step.duration}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-3xl font-light tracking-[-0.015em] text-[#F5F1EA] md:text-5xl">
                      {step.title}
                    </h3>

                    <p className="mt-4 max-w-xl font-sans text-[15px] leading-[1.75] text-[#D8D2C8]">
                      {step.description}
                    </p>

                    <p className="mt-4 font-sans text-xs tracking-[0.06em] text-[#8A9A8B]">
                      Focus: {step.focus}
                    </p>

                    {/* Mobile step image */}
                    <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden lg:hidden">
                      <Image
                        src={step.image.url}
                        alt={step.image.alt}
                        fill
                        sizes="100vw"
                        className="warm-grade object-cover"
                      />
                    </div>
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

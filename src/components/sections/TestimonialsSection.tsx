"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/data/studio";
import { MagneticButton } from "@/components/core/MagneticButton";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6800);
    return () => clearInterval(timer);
  }, [paused, prefersReducedMotion]);

  const current = testimonials[index];

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <section
      aria-label="Client Reflections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-[#22201E] py-24 text-[#F5F1EA] md:py-36"
    >
      <div className="studio-container">
        <div className="mb-14 flex items-center justify-between border-b border-[#F5F1EA]/12 pb-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
            06 — Client Perspectives
          </span>
          <span className="font-sans text-[11px] tabular-nums tracking-[0.22em] text-[#A79F93]">
            0{index + 1} / 0{testimonials.length}
          </span>
        </div>

        <div className="mx-auto max-w-4xl py-4">
          <div className="min-h-[240px] md:min-h-[210px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  aria-hidden="true"
                  className="mb-4 block font-serif text-6xl leading-none text-[#B08D57]/60"
                >
                  “
                </span>
                <p className="font-serif text-[clamp(1.65rem,3vw,2.75rem)] font-light leading-[1.28] tracking-[-0.015em] text-[#F5F1EA]">
                  {current.quote}
                </p>
                <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F1EA]/12 pt-6">
                  <div>
                    <cite className="block font-sans text-sm font-medium not-italic tracking-[0.04em] text-[#F5F1EA]">
                      {current.author}
                    </cite>
                    <span className="mt-1 block font-sans text-xs text-[#A79F93]">
                      {current.role} —{" "}
                      <span className="text-[#B08D57]">{current.project}</span>
                    </span>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`View testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-[#B08D57]" : "w-2 bg-[#F5F1EA]/25"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <MagneticButton
                onClick={prevSlide}
                ariaLabel="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1EA]/20 text-[#F5F1EA] transition-colors hover:border-[#B08D57] hover:text-[#B08D57]"
              >
                <ArrowLeft className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                onClick={nextSlide}
                ariaLabel="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1EA]/20 text-[#F5F1EA] transition-colors hover:border-[#B08D57] hover:text-[#B08D57]"
              >
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

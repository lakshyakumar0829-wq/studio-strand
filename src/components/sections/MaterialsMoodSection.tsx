"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { materialsMood } from "@/data/studio";
import { SplitLineText } from "@/components/motion/SplitLineText";

gsap.registerPlugin(ScrollTrigger);

export function MaterialsMoodSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const speed = materialsMood[i]?.speed ?? 0;
        gsap.fromTo(
          card,
          { y: -speed },
          {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="materials"
      ref={sectionRef}
      aria-labelledby="materials-heading"
      className="overflow-x-clip bg-[#F5F1EA] py-24 text-[#1A1A1A] md:py-36"
    >
      <div className="studio-container">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#1A1A1A]/12 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
              05 — Materiality & Tactile Mood
            </span>
            <SplitLineText
              id="materials-heading"
              as="h2"
              lines={["Living Surfaces", "That Age with Grace"]}
              className="mt-3 font-serif text-[clamp(2.35rem,4.5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.025em] text-[#1A1A1A]"
            />
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#5E584F]">
            We specify unsealed travertine, raw Belgian flax, soap-washed European oak, and
            living bronze—materials chosen for patina rather than perfection.
          </p>
        </div>

        {/* Asymmetric Parallax Image Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {materialsMood.map((mat, idx) => {
            const layoutClasses = [
              "md:col-span-5 md:mt-0",
              "md:col-span-7 md:mt-16",
              "md:col-span-4 md:mt-4",
              "md:col-span-4 md:mt-20",
              "md:col-span-4 md:mt-8",
            ][idx];

            const aspectClasses = [
              "aspect-[4/5]",
              "aspect-[16/10]",
              "aspect-[4/5]",
              "aspect-square",
              "aspect-[4/5]",
            ][idx];

            return (
              <div
                key={mat.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`group ${layoutClasses}`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#EBE4D8] shadow-[0_24px_50px_-22px_rgba(26,26,26,0.18)] ${aspectClasses}`}
                >
                  <Image
                    src={mat.image.url}
                    alt={mat.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="warm-grade object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-[#F5F1EA]/90 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.18em] text-[#1A1A1A] backdrop-blur-sm">
                    {mat.origin}
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-light text-[#1A1A1A]">
                    {mat.name}
                  </h3>
                  <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#8A9A8B]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#5E584F]">
                  {mat.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

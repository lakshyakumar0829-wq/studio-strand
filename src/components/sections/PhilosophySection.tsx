"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { studioStats } from "@/data/studio";
import { SplitLineText } from "@/components/motion/SplitLineText";
import { MaskRevealImage } from "@/components/motion/MaskRevealImage";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxWrapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !parallaxWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallaxWrapRef.current,
        { y: 40 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="relative bg-[#F5F1EA] py-24 text-[#1A1A1A] md:py-36"
    >
      <div className="studio-container">
        <div className="mb-12 flex items-center justify-between border-b border-[#1A1A1A]/12 pb-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
            01 — Studio Philosophy
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#5E584F]">
            Restraint & Permanence
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Parallax Editorial Image */}
          <div className="lg:col-span-5">
            <div ref={parallaxWrapRef} className="relative">
              <MaskRevealImage
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
                alt="Minimalist reading alcove with linen seating, oak side table, and soft daylight"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-[4/5] w-full shadow-[0_30px_60px_-25px_rgba(26,26,26,0.18)]"
              />
              <div className="mt-4 flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.18em] text-[#5E584F]">
                <span>Fig. 01 — Material Restraint</span>
                <span className="text-[#8A9A8B]">Milan Archive</span>
              </div>
            </div>
          </div>

          {/* Large Editorial Statement & Counters */}
          <div className="lg:col-span-7 lg:pl-6">
            <SplitLineText
              id="philosophy-heading"
              as="h2"
              lines={[
                "Luxury is not excess.",
                "It is the precision of",
                "light, silence, and stone.",
              ]}
              className="font-serif text-[clamp(2.35rem,4.6vw,4.5rem)] font-light leading-[1.04] tracking-[-0.025em] text-[#1A1A1A]"
            />

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <p className="font-sans text-[15px] leading-[1.75] text-[#5E584F]">
                Founded between Zurich and Milan, Studio Strand approaches interior
                architecture as slow sculpture. We strip away visual noise until only
                honest structure, tactile surfaces, and calm proportions remain.
              </p>
              <p className="font-sans text-[15px] leading-[1.75] text-[#5E584F]">
                Each commission is authored from first spatial sketch to bespoke bronze
                door pull—resulting in spaces that feel quieter, warmer, and more enduring
                with every passing decade.
              </p>
            </div>

            {/* Animated Counters */}
            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#1A1A1A]/12 pt-10 sm:grid-cols-3">
              {studioStats.map((stat) => (
                <div key={stat.label} className="border-l border-[#B08D57]/45 pl-5">
                  <div className="font-serif text-4xl font-light tracking-[-0.02em] text-[#1A1A1A] md:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#5E584F]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { SplitLineText } from "@/components/motion/SplitLineText";
import { MagneticButton } from "@/components/core/MagneticButton";
import { useSmoothScroll } from "@/components/core/SmoothScrollProvider";
import { usePreloaderReady } from "@/components/core/Preloader";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const ready = usePreloaderReady();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio Strand Hero"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#1A1A1A] pb-10 pt-28 text-[#F5F1EA] md:pb-16"
    >
      {/* Full-bleed Ken Burns Background */}
      <div ref={bgRef} className="absolute -inset-y-12 inset-x-0 z-0">
        <div className="relative h-full w-full animate-ken-burns">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85"
            alt="Sunlit architectural living space with limestone, sculpted boucle sofa, and warm oak beams"
            fill
            priority
            sizes="100vw"
            className="warm-grade object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/35 to-[#1A1A1A]/45" />
      </div>

      {/* Editorial Foreground */}
      <div className="studio-container relative z-10 flex flex-col justify-end">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-wrap items-center gap-4 font-sans text-[11px] uppercase tracking-[0.26em] text-[#B08D57]"
        >
          <span>Zurich · Milan</span>
          <span className="h-[1px] w-8 bg-[#B08D57]/60" />
          <span>Interior Architecture & Spatial Objects</span>
        </motion.div>

        <SplitLineText
          as="h1"
          immediate
          ready={ready}
          delay={0.3}
          lines={["Quiet Architecture", "Crafted for Stillness"]}
          className="max-w-6xl font-serif text-[clamp(3.15rem,8.4vw,8.75rem)] font-light leading-[0.94] tracking-[-0.03em] text-[#F5F1EA]"
        />

        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-[#F5F1EA]/15 pt-8 md:mt-14 md:grid-cols-12">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md font-sans text-sm leading-relaxed text-[#F5F1EA]/80 md:col-span-5 md:text-base"
          >
            We shape private residences, ateliers, and serene commercial sanctuaries
            rooted in raw limestone, smoked European oak, and calibrated daylight.
          </motion.p>

          <div className="flex items-center justify-between md:col-span-7 md:justify-end md:gap-10">
            <MagneticButton
              onClick={() => scrollTo("#projects")}
              className="group inline-flex items-center gap-3 rounded-full border border-[#F5F1EA]/30 bg-[#1A1A1A]/45 px-6 py-3.5 font-sans text-[11px] uppercase tracking-[0.22em] text-[#F5F1EA] backdrop-blur-sm transition-colors hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-[#1A1A1A]"
            >
              <span>Explore Works</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            {/* Subtle Scroll Indicator */}
            <button
              type="button"
              onClick={() => scrollTo("#philosophy")}
              aria-label="Scroll to Philosophy"
              className="group flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.24em] text-[#A79F93] transition-colors hover:text-[#F5F1EA]"
            >
              <span className="hidden sm:inline">Scroll</span>
              <span className="relative flex h-11 w-[1px] overflow-hidden bg-[#F5F1EA]/20">
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: ["-100%", "100%"] }
                  }
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-1/2 w-full bg-[#B08D57]"
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

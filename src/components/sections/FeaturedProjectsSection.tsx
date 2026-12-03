"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SplitLineText } from "@/components/motion/SplitLineText";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !trackRef.current || !pinContainerRef.current) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const pinEl = pinContainerRef.current;
      if (!track || !pinEl) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          end: () => `+=${getDistance()}`,
          onUpdate: (self) => {
            setScrollProgress(Math.round(self.progress * 100));
          },
        },
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative overflow-x-clip bg-[#1A1A1A] text-[#F5F1EA]"
    >
      <div
        ref={pinContainerRef}
        className="flex flex-col justify-center py-20 lg:h-[100svh] lg:py-12 lg:pt-20"
      >
        <div className="studio-container mb-8 flex flex-col justify-between gap-6 border-b border-[#F5F1EA]/12 pb-5 md:flex-row md:items-end">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
              02 — Selected Portfolio
            </span>
            <SplitLineText
              id="projects-heading"
              as="h2"
              lines={["Architectural Works"]}
              className="mt-3 font-serif text-[clamp(2.4rem,4.5vw,4.5rem)] font-light leading-[1.0] tracking-[-0.025em] text-[#F5F1EA]"
            />
          </div>

          <div className="flex items-center gap-6">
            <p className="max-w-xs font-sans text-xs leading-relaxed text-[#A79F93]">
              Select any monograph to inspect pre-intervention plans, before/after studies,
              and full spatial galleries.
            </p>
            <div className="hidden items-center gap-3 lg:flex">
              <div className="h-[1px] w-24 bg-[#F5F1EA]/15">
                <div
                  className="h-full bg-[#B08D57] transition-all duration-150"
                  style={{ width: `${Math.max(12, scrollProgress)}%` }}
                />
              </div>
              <span className="font-sans text-[11px] tabular-nums tracking-[0.18em] text-[#A79F93]">
                {String(scrollProgress).padStart(2, "0")}%
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal track on desktop, clean editorial stack on mobile/tablet */}
        <div
          ref={trackRef}
          className="flex flex-col gap-12 px-5 sm:px-8 lg:w-max lg:flex-row lg:items-stretch lg:gap-12 lg:px-[clamp(1.25rem,4vw,4.5rem)]"
        >
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group relative flex w-full flex-col lg:w-[58vw] lg:max-w-[760px] lg:shrink-0"
            >
              <Link
                href={`/projects/${project.slug}`}
                data-cursor="view"
                className="block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#22201E]">
                  <Image
                    src={project.heroImage.url}
                    alt={project.heroImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="warm-grade object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-45" />

                  <div className="absolute left-5 top-5 flex items-center gap-3">
                    <span className="rounded-full border border-[#F5F1EA]/25 bg-[#1A1A1A]/55 px-3.5 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F5F1EA] backdrop-blur-sm">
                      {project.index} / {project.category}
                    </span>
                  </div>

                  <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1EA]/30 bg-[#1A1A1A]/50 text-[#F5F1EA] backdrop-blur-sm transition-all duration-300 group-hover:border-[#B08D57] group-hover:bg-[#B08D57] group-hover:text-[#1A1A1A]">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-5 flex flex-col justify-between gap-2 border-b border-[#F5F1EA]/12 pb-5 sm:flex-row sm:items-end">
                  <div>
                    <div className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#B08D57]">
                      {project.location} · {project.year} · {project.area}
                    </div>
                    <h3 className="mt-1.5 font-serif text-3xl font-light tracking-[-0.015em] text-[#F5F1EA] transition-colors group-hover:text-[#B08D57] md:text-4xl">
                      {project.title}
                    </h3>
                  </div>
                  <p className="max-w-sm font-sans text-xs leading-relaxed text-[#A79F93] sm:text-right">
                    {project.subtitle}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

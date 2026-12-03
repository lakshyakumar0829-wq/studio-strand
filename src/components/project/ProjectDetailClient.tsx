"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { SplitLineText } from "@/components/motion/SplitLineText";
import { MaskRevealImage } from "@/components/motion/MaskRevealImage";
import { MagneticButton } from "@/components/core/MagneticButton";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { FooterSection } from "@/components/sections/FooterSection";

interface ProjectDetailClientProps {
  project: Project;
  nextProject: Project;
}

export function ProjectDetailClient({
  project,
  nextProject,
}: ProjectDetailClientProps) {
  const [lightboxItem, setLightboxItem] = useState<
    Project["masonryGallery"][number] | null
  >(null);

  return (
    <main>
      {/* Hero Banner (Dark) */}
      <section className="relative flex min-h-[82svh] flex-col justify-end overflow-hidden bg-[#1A1A1A] pb-14 pt-32 text-[#F5F1EA]">
        <div className="absolute inset-0">
          <Image
            src={project.heroImage.url}
            alt={project.heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="warm-grade object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/45 to-[#1A1A1A]/50" />
        </div>

        <div className="studio-container relative z-10">
          <Link
            href="/#projects"
            className="mb-8 inline-flex items-center gap-2.5 font-sans text-[11px] uppercase tracking-[0.22em] text-[#B08D57] transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Works</span>
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-4 font-sans text-[11px] uppercase tracking-[0.22em] text-[#A79F93]">
            <span>{project.index}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.location}</span>
          </div>

          <SplitLineText
            as="h1"
            immediate
            lines={[project.title]}
            className="font-serif text-[clamp(3rem,7.5vw,7.5rem)] font-light leading-[0.94] tracking-[-0.03em] text-[#F5F1EA]"
          />

          <p className="mt-6 max-w-2xl font-serif text-xl font-light italic text-[#F5F1EA]/85 md:text-2xl">
            {project.subtitle}
          </p>
        </div>
      </section>

      {/* Architectural Dossier & Specs (Ivory) */}
      <section className="bg-[#F5F1EA] py-20 text-[#1A1A1A] md:py-28">
        <div className="studio-container">
          <div className="grid grid-cols-2 gap-6 border-y border-[#1A1A1A]/12 py-8 md:grid-cols-4">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                Location
              </span>
              <p className="mt-2 font-serif text-xl text-[#1A1A1A]">
                {project.location}
              </p>
            </div>
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                Completion
              </span>
              <p className="mt-2 font-serif text-xl text-[#1A1A1A]">
                {project.year}
              </p>
            </div>
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                Floor Area
              </span>
              <p className="mt-2 font-serif text-xl text-[#1A1A1A]">
                {project.area}
              </p>
            </div>
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                Duration
              </span>
              <p className="mt-2 font-serif text-xl text-[#1A1A1A]">
                {project.duration}
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
                Architectural Narrative
              </span>
              <p className="mt-4 font-serif text-2xl font-light leading-[1.35] text-[#1A1A1A] md:text-3xl">
                {project.summary}
              </p>
              <div className="mt-8 space-y-5 font-sans text-[15px] leading-[1.8] text-[#5E584F]">
                {project.narrative.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-8">
              <div className="border border-[#1A1A1A]/12 bg-[#EBE4D8]/50 p-7 md:p-9">
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
                  Material Specification
                </span>
                <ul className="mt-6 divide-y divide-[#1A1A1A]/10">
                  {project.materials.map((mat, i) => (
                    <li
                      key={mat}
                      className="flex items-center justify-between py-3.5 font-sans text-sm text-[#1A1A1A]"
                    >
                      <span>{mat}</span>
                      <span className="font-sans text-[11px] text-[#8A9A8B]">
                        0{i + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before / After Slider (Dark) */}
      <section className="bg-[#1A1A1A] py-20 text-[#F5F1EA] md:py-28">
        <div className="studio-container">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#F5F1EA]/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
                Spatial Transformation
              </span>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#F5F1EA] md:text-5xl">
                Before & After Study
              </h2>
            </div>
            <p className="font-sans text-xs text-[#A79F93]">
              Drag the bronze divider or use arrow keys to compare pre- and post-intervention state.
            </p>
          </div>

          <BeforeAfterSlider
            beforeUrl={project.beforeImage.url}
            beforeAlt={project.beforeImage.alt}
            beforeLabel={project.beforeImage.label}
            afterUrl={project.afterImage.url}
            afterAlt={project.afterImage.alt}
            afterLabel={project.afterImage.label}
          />
        </div>
      </section>

      {/* Masonry Gallery (Ivory) */}
      <section className="bg-[#F5F1EA] py-20 text-[#1A1A1A] md:py-28">
        <div className="studio-container">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#1A1A1A]/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
                Photographic Monograph
              </span>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#1A1A1A] md:text-5xl">
                Spatial Gallery
              </h2>
            </div>
            <span className="font-sans text-xs text-[#5E584F]">
              Click any plate to inspect full-frame
            </span>
          </div>

          <div className="columns-1 gap-8 space-y-8 md:columns-2">
            {project.masonryGallery.map((item, idx) => {
              const aspectClass =
                item.aspect === "tall"
                  ? "aspect-[3/4]"
                  : item.aspect === "square"
                    ? "aspect-square"
                    : "aspect-[16/10]";

              return (
                <div key={`${item.url}-${idx}`} className="break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    data-cursor="view"
                    className="group block w-full text-left"
                  >
                    <MaskRevealImage
                      src={item.url}
                      alt={item.alt}
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className={`w-full bg-[#EBE4D8] ${aspectClass}`}
                      imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="mt-3 flex items-center justify-between font-sans text-xs text-[#5E584F]">
                      <span>{item.caption}</span>
                      <span className="text-[#B08D57]">Plate 0{idx + 1}</span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Next Project CTA (Dark) */}
      <section className="border-t border-[#F5F1EA]/10 bg-[#22201E] py-20 text-[#F5F1EA] md:py-28">
        <div className="studio-container flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
              Next Monograph — {nextProject.index}
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light tracking-[-0.02em] md:text-6xl">
              {nextProject.title}
            </h2>
            <p className="mt-2 font-sans text-sm text-[#A79F93]">
              {nextProject.location} · {nextProject.category}
            </p>
          </div>

          <MagneticButton
            href={`/projects/${nextProject.slug}`}
            dataCursor="view"
            className="inline-flex items-center gap-3 rounded-full border border-[#F5F1EA]/30 px-7 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[#F5F1EA] transition-colors hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-[#1A1A1A]"
          >
            <span>Open Monograph</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>

      <FooterSection />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-[#141414]/95 p-6 backdrop-blur-sm md:p-12"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.caption}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1EA]/25 text-[#F5F1EA] transition-colors hover:border-[#B08D57] hover:text-[#B08D57]"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[82vh] w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1A1A]">
                <Image
                  src={lightboxItem.url}
                  alt={lightboxItem.alt}
                  fill
                  sizes="90vw"
                  className="warm-grade object-contain"
                />
              </div>
              <p className="mt-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-[#A79F93]">
                {lightboxItem.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

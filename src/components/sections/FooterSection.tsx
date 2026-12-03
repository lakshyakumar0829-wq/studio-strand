"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { studioContact } from "@/data/studio";
import { MagneticButton } from "@/components/core/MagneticButton";
import { useSmoothScroll } from "@/components/core/SmoothScrollProvider";

export function FooterSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="overflow-hidden border-t border-[#F5F1EA]/10 bg-[#141414] pb-10 pt-20 text-[#F5F1EA]">
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F5F1EA]/12 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
              Studio Strand
            </p>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-[#A79F93]">
              An architectural interior practice dedicated to quiet permanence, honest
              stone and timber, and deeply human domestic light.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#A79F93]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 font-sans text-sm text-[#F5F1EA]/85">
              <li>
                <Link href="/#philosophy" className="transition-colors hover:text-[#B08D57]">
                  Philosophy
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="transition-colors hover:text-[#B08D57]">
                  Selected Works
                </Link>
              </li>
              <li>
                <Link href="/#services" className="transition-colors hover:text-[#B08D57]">
                  Disciplines
                </Link>
              </li>
              <li>
                <Link href="/#process" className="transition-colors hover:text-[#B08D57]">
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition-colors hover:text-[#B08D57]">
                  Commission Inquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between md:col-span-4 md:items-end">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#A79F93] md:text-right">
                Connect
              </p>
              <div className="mt-4 flex flex-wrap gap-3 md:justify-end">
                {studioContact.socials.map((s) => (
                  <MagneticButton
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#F5F1EA]/20 px-4 py-2 font-sans text-xs uppercase tracking-[0.16em] text-[#F5F1EA] transition-colors hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-[#1A1A1A]"
                  >
                    {s.label}
                  </MagneticButton>
                ))}
              </div>
            </div>

            <MagneticButton
              onClick={() => scrollTo(0)}
              ariaLabel="Scroll back to top"
              className="mt-8 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#B08D57]/50 text-[#B08D57] transition-colors hover:bg-[#B08D57] hover:text-[#1A1A1A]"
            >
              <ArrowUp className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="py-10 md:py-12">
          <div
            aria-hidden="true"
            className="select-none text-center font-serif text-[11.2vw] font-light leading-[0.86] tracking-[-0.04em] text-[#F5F1EA]/92 sm:text-[11.5vw] lg:text-[11vw]"
          >
            STUDIO STRAND
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F5F1EA]/10 pt-6 font-sans text-[11px] uppercase tracking-[0.18em] text-[#A79F93] sm:flex-row">
          <span>© {new Date().getFullYear()} Studio Strand AG. All Rights Reserved.</span>
          <span>Zurich · Milan</span>
        </div>
      </div>
    </footer>
  );
}

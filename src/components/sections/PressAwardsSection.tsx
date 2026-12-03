"use client";

import { pressAwards } from "@/data/studio";

export function PressAwardsSection() {
  const rowItems = [...pressAwards, ...pressAwards];

  return (
    <section
      aria-label="Press and Awards"
      className="marquee-wrap overflow-hidden border-y border-[#1A1A1A]/10 bg-[#F5F1EA] py-20 text-[#1A1A1A] md:py-24"
    >
      <div className="studio-container mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
          07 — Press & Recognition
        </span>
        <span className="font-sans text-xs text-[#5E584F]">
          Selected monographs, jury citations & international honors
        </span>
      </div>

      {/* Row 1 */}
      <div className="relative flex overflow-hidden py-4">
        <div className="animate-marquee flex w-max shrink-0 items-center gap-14 pr-14 md:gap-24 md:pr-24">
          {rowItems.map((item, idx) => (
            <div
              key={`${item.name}-1-${idx}`}
              className="group flex shrink-0 items-baseline gap-4 opacity-75 transition-opacity duration-300 hover:opacity-100"
            >
              <span className="h-2 w-2 rounded-full bg-[#B08D57]/60" />
              <span className="font-serif text-3xl font-light tracking-[-0.01em] text-[#1A1A1A] md:text-5xl">
                {item.name}
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A9A8B]">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 Reverse */}
      <div className="relative mt-4 flex overflow-hidden border-t border-[#1A1A1A]/10 pt-6">
        <div className="animate-marquee-reverse flex w-max shrink-0 items-center gap-14 pr-14 md:gap-24 md:pr-24">
          {[...rowItems].reverse().map((item, idx) => (
            <div
              key={`${item.name}-2-${idx}`}
              className="flex shrink-0 items-baseline gap-4 opacity-60 transition-opacity duration-300 hover:opacity-100"
            >
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                {item.detail}
              </span>
              <span className="font-serif text-2xl italic text-[#1A1A1A] md:text-4xl">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

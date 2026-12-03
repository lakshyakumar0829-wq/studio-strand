"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeUrl: string;
  beforeAlt: string;
  beforeLabel: string;
  afterUrl: string;
  afterAlt: string;
  afterLabel: string;
}

export function BeforeAfterSlider({
  beforeUrl,
  beforeAlt,
  beforeLabel,
  afterUrl,
  afterAlt,
  afterLabel,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(54);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after architectural comparison slider"
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      data-cursor="drag"
      className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden bg-[#22201E] touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
    >
      {/* After Image (Base Layer) */}
      <Image
        src={afterUrl}
        alt={afterAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 85vw"
        className="warm-grade pointer-events-none object-cover"
      />

      {/* Before Image (Clipped Layer) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeUrl}
          alt={beforeAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 85vw"
          className="pointer-events-none object-cover grayscale contrast-95"
        />
      </div>

      {/* Labels */}
      <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#1A1A1A]/75 px-3.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F5F1EA] backdrop-blur-sm md:left-6 md:top-6">
        {beforeLabel}
      </div>
      <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#B08D57]/90 px-3.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A] backdrop-blur-sm md:right-6 md:top-6">
        {afterLabel}
      </div>

      {/* Divider Line & Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-[1px] bg-[#B08D57]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#B08D57] bg-[#1A1A1A]/90 text-[#F5F1EA] shadow-xl backdrop-blur-sm">
          <MoveHorizontal className="h-4 w-4 text-[#B08D57]" />
        </div>
      </div>
    </div>
  );
}

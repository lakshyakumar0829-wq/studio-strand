"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

type CursorMode = "default" | "view" | "drag" | "pointer";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const modeRef = useRef<CursorMode>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.4 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, input, textarea, select, [role='button']");

      let nextMode: CursorMode = "default";
      if (cursorZone) {
        const attr = cursorZone.getAttribute("data-cursor");
        if (attr === "view" || attr === "drag" || attr === "pointer") {
          nextMode = attr;
        }
      } else if (interactive) {
        nextMode = "pointer";
      }

      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled) return null;

  const isPill = mode === "view" || mode === "drag";
  const isPointer = mode === "pointer";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
      style={{
        x: cursorX,
        y: cursorY,
        opacity: visible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          width: isPill ? 86 : isPointer ? 40 : 14,
          height: isPill ? 86 : isPointer ? 40 : 14,
          backgroundColor: isPill
            ? "#B08D57"
            : isPointer
              ? "rgba(176, 141, 87, 0.16)"
              : "#B08D57",
          borderColor: isPointer ? "rgba(176, 141, 87, 0.85)" : "rgba(176, 141, 87, 0)",
          borderWidth: isPointer ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="flex items-center justify-center rounded-full shadow-lg"
      >
        {isPill && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]"
          >
            {mode === "view" ? "View" : "Drag"}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}

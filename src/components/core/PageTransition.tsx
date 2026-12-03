"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const isFirstRender = useRef(true);
  const [curtainVisible, setCurtainVisible] = useState(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (prefersReducedMotion) return;

    setCurtainVisible(true);
    const timer = setTimeout(() => setCurtainVisible(false), 550);
    return () => clearTimeout(timer);
  }, [pathname, prefersReducedMotion]);

  return (
    <>
      <AnimatePresence>
        {curtainVisible && (
          <motion.div
            key={`curtain-${pathname}`}
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none fixed inset-0 z-[85] flex items-center justify-center bg-[#1A1A1A]"
          >
            <span className="font-serif text-2xl tracking-[0.12em] text-[#B08D57] uppercase">
              Studio Strand
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={pathname}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}

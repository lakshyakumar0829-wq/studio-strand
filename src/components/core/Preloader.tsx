"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

let hasPlayedThisLoad = false;

const PreloaderContext = createContext(false);

export function usePreloaderReady() {
  return useContext(PreloaderContext);
}

export function PreloaderProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!hasPlayedThisLoad);
  const [ready, setReady] = useState(hasPlayedThisLoad || Boolean(prefersReducedMotion));
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (hasPlayedThisLoad || prefersReducedMotion) {
      hasPlayedThisLoad = true;
      setVisible(false);
      setReady(true);
      return;
    }

    const start = performance.now();
    const duration = 1200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        hasPlayedThisLoad = true;
        setTimeout(() => {
          setVisible(false);
          setReady(true);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  return (
    <PreloaderContext.Provider value={ready}>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="studio-preloader"
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{
              clipPath: "inset(0% 0% 100% 0%)",
              transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#1A1A1A] px-6 py-8 text-[#F5F1EA] md:px-14 md:py-12"
            aria-label="Loading Studio Strand"
          >
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#A79F93]">
              <span>Zurich — Milan</span>
              <span>Interior Architecture</span>
            </div>

            <div className="flex flex-col items-center justify-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4"
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#B08D57]"
                >
                  <rect x="2" y="2" width="32" height="32" stroke="currentColor" strokeWidth="1" />
                  <path d="M12 28V8H24" stroke="currentColor" strokeWidth="1" />
                  <line x1="8" y1="18" x2="28" y2="18" stroke="currentColor" strokeWidth="1" />
                </svg>
                <span className="font-serif text-4xl font-light tracking-[-0.02em] text-[#F5F1EA] md:text-6xl">
                  Studio Strand
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="mt-4 font-sans text-[11px] uppercase tracking-[0.28em] text-[#B08D57]"
              >
                Architecture of Quiet Permanence
              </motion.p>
            </div>

            <div className="mx-auto w-full max-w-md">
              <div className="mb-3 flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.22em] text-[#A79F93]">
                <span>Curating Spatial Archive</span>
                <span className="tabular-nums text-[#F5F1EA]">{progress}%</span>
              </div>
              <div className="h-[1px] w-full bg-[#F5F1EA]/15">
                <motion.div
                  className="h-full bg-[#B08D57]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </PreloaderContext.Provider>
  );
}

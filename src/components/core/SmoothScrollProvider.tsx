"use client";

import { createContext, useContext } from "react";
import { useReducedMotion } from "framer-motion";

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (target: string | number | HTMLElement) => {
    const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

    if (typeof target === "string") {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior });
    } else {
      target.scrollIntoView({ behavior });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

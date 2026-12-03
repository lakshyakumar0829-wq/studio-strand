"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SplitLineTextProps {
  lines: string[];
  id?: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
  ready?: boolean;
  as?: "h1" | "h2" | "h3" | "p";
}

export function SplitLineText({
  lines,
  id,
  className = "",
  lineClassName = "",
  delay = 0,
  immediate = false,
  ready = true,
  as = "h2",
}: SplitLineTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="block overflow-hidden">
          <motion.span
            className={`block ${lineClassName}`}
            initial={prefersReducedMotion ? false : { y: "108%", opacity: 0 }}
            {...(immediate
              ? { animate: ready ? { y: "0%", opacity: 1 } : { y: "108%", opacity: 0 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: { once: true, amount: 0.2 },
                })}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.9,
              delay: prefersReducedMotion ? 0 : delay + i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

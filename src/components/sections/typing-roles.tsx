"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

export function TypingRoles({ roles }: { roles: string[] }) {
  const [index, setIndex] = React.useState(0);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  React.useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [roles.length, reducedMotion]);

  if (reducedMotion) {
    return (
      <span className="font-mono text-accent">{roles[0]}</span>
    );
  }

  return (
    <span
      className="relative inline-flex h-[1.4em] items-center overflow-hidden align-bottom"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center font-mono text-accent"
        >
          {roles[index]}
          <span className="ml-1 inline-block h-[0.9em] w-[2px] animate-pulse bg-accent" aria-hidden />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

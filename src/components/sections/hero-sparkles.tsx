"use client";

import { motion } from "framer-motion";

type Sparkle = {
  top: string;
  left: string;
  size: number;
  delay: number;
  duration: number;
  tone?: "accent" | "signal";
};

const sparkles: Sparkle[] = [
  { top: "6%", left: "-6%", size: 8, delay: 0, duration: 5.5, tone: "accent" },
  { top: "18%", left: "104%", size: 6, delay: 0.8, duration: 6.5, tone: "signal" },
  { top: "68%", left: "-10%", size: 5, delay: 1.6, duration: 6 },
  { top: "82%", left: "100%", size: 7, delay: 0.4, duration: 7, tone: "signal" },
  { top: "42%", left: "108%", size: 4, delay: 1.1, duration: 5 },
];

/**
 * A handful of softly drifting, glinting accent dots around the hero
 * portrait — a light, feminine finishing touch. Purely decorative
 * (aria-hidden) and respects prefers-reduced-motion via CSS.
 */
export function HeroSparkles() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {sparkles.map((s, i) => (
        <motion.span
          key={i}
          className={
            "absolute rounded-full motion-reduce:hidden " +
            (s.tone === "signal" ? "bg-signal" : "bg-accent")
          }
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            boxShadow: `0 0 ${s.size * 2}px currentColor`,
            color: s.tone === "signal" ? "var(--signal)" : "var(--accent)",
          }}
          initial={{ opacity: 0, y: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.85, 0], y: [-6, -22, -6], scale: [0.6, 1, 0.6] }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

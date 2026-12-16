"use client";

import { motion, useReducedMotion } from "framer-motion";

const locations = [
  { name: "GIKI", x: 205, y: 140 },
  { name: "Topi", x: 135, y: 92 },
  { name: "Swabi", x: 288, y: 80 },
  { name: "Attock", x: 78, y: 205 },
  { name: "Wah Cantt", x: 293, y: 220 },
];

export function MapPreview() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, scale: 0.94, x: 8 }}
      whileInView={{ opacity: 1, scale: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden border-b border-border bg-[#10100F]"
    >
      <div className="absolute inset-0 opacity-30" aria-hidden>
        <svg viewBox="0 0 360 280" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="map-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="#C9A84C" strokeOpacity="0.17" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="360" height="280" fill="url(#map-grid)" />
          <g fill="none" stroke="#C9A84C" strokeOpacity="0.2" strokeWidth="1.2">
            <path d="M-20 240C65 202 68 156 120 153s70 45 102 7 64-66 159-78" />
            <path d="M5-20c55 62 70 82 112 102s46 68 72 105 53 53 105 115" />
            <path d="M-10 89c48 21 86 13 119-8s76-21 110 7 82 24 150 1" />
            <path d="M52 300c33-63 40-105 49-157s20-83 58-153" />
            <path d="M-10 180c74-14 112-8 159 14s82 27 226 13" />
          </g>
          <path d="M90 128C132 104 154 164 203 139s55 18 98 18" fill="none" stroke="#C9A84C" strokeOpacity="0.55" strokeDasharray="3 5" />
        </svg>
      </div>

      <div className="relative flex h-56 items-center justify-center sm:h-64">
        <div className="absolute left-4 top-4 rounded-md border border-border bg-background/85 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          GIKI · places & dining
        </div>
        <svg viewBox="0 0 360 280" className="h-full w-full" aria-label="Animated map pins for GIKI, Topi, Swabi, Attock, and Wah Cantt">
          {locations.map((location, index) => (
            <motion.g
              key={location.name}
              initial={reducedMotion ? false : { opacity: 0, y: -22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: reducedMotion ? 0 : index * 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {!reducedMotion && (
                <motion.circle
                  cx={location.x}
                  cy={location.y}
                  r="8"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1"
                  animate={{ scale: [0.55, 1.7], opacity: [0.5, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.16, ease: "easeOut" }}
                  style={{ transformOrigin: `${location.x}px ${location.y}px` }}
                />
              )}
              <circle cx={location.x} cy={location.y} r="4.3" fill="#E2C779" />
              <circle cx={location.x} cy={location.y} r="8" fill="none" stroke="#C9A84C" strokeOpacity="0.45" />
              <text
                x={location.x + 10}
                y={location.y + 3}
                fill="#F5F2EB"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="0.4"
              >
                {location.name}
              </text>
            </motion.g>
          ))}
        </svg>
        <div className="absolute bottom-3 right-4 font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
          Discovery map · illustrative
        </div>
      </div>
    </motion.div>
  );
}

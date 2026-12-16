"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function AIGlobe() {
  const reducedMotion = useReducedMotion();
  const [dragging, setDragging] = React.useState(false);
  const lastPointer = React.useRef({ x: 0, y: 0 });
  const rotateXValue = useMotionValue(-8);
  const rotateYValue = useMotionValue(0);
  const rotateX = useSpring(rotateXValue, { stiffness: 120, damping: 22 });
  const rotateY = useSpring(rotateYValue, { stiffness: 120, damping: 22 });

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    setDragging(true);
    lastPointer.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    const dx = event.clientX - lastPointer.current.x;
    const dy = event.clientY - lastPointer.current.y;
    rotateYValue.set(rotateYValue.get() + dx * 0.45);
    rotateXValue.set(Math.max(-35, Math.min(35, rotateXValue.get() - dy * 0.45)));
    lastPointer.current = { x: event.clientX, y: event.clientY };
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      rotateYValue.set(rotateYValue.get() + (event.key === "ArrowLeft" ? -12 : 12));
      event.preventDefault();
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      rotateXValue.set(
        Math.max(-35, Math.min(35, rotateXValue.get() + (event.key === "ArrowUp" ? -12 : 12)))
      );
      event.preventDefault();
    }
  }

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[390px]">
      <div className="absolute inset-[12%] rounded-full bg-accent/[0.04] blur-3xl" aria-hidden />
      <motion.div
        role="application"
        aria-label="Interactive AI coordinate globe. Drag or use the arrow keys to rotate."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onKeyDown={onKeyDown}
        style={{ rotateX, rotateY, transformPerspective: 900, touchAction: "none" }}
        className="absolute inset-0 cursor-grab outline-none active:cursor-grabbing focus-visible:ring-1 focus-visible:ring-accent"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id="globe-core">
              <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="152" fill="url(#globe-core)" />
          <circle cx="200" cy="200" r="112" fill="#0A0A0A" fillOpacity="0.24" stroke="#C9A84C" strokeOpacity="0.66" />
          <g fill="none" stroke="#C9A84C" strokeOpacity="0.4" strokeWidth="0.8">
            <ellipse cx="200" cy="200" rx="37" ry="112" />
            <ellipse cx="200" cy="200" rx="70" ry="112" />
            <ellipse cx="200" cy="200" rx="96" ry="112" />
            <ellipse cx="200" cy="200" rx="112" ry="34" />
            <ellipse cx="200" cy="200" rx="112" ry="72" />
            <path d="M88 200h224M104 146h192M104 254h192" />
          </g>
          <g fill="#C9A84C" fillOpacity="0.78">
            <circle cx="150" cy="133" r="2" />
            <circle cx="244" cy="156" r="2.4" />
            <circle cx="173" cy="224" r="2" />
            <circle cx="225" cy="267" r="1.8" />
            <circle cx="276" cy="205" r="1.7" />
          </g>
          <motion.g
            style={{ transformOrigin: "center" }}
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={reducedMotion ? undefined : { duration: 36, repeat: Infinity, ease: "linear" }}
            fill="none"
            stroke="#C9A84C"
            strokeOpacity="0.5"
          >
            <ellipse cx="200" cy="200" rx="148" ry="40" strokeWidth="0.8" />
            <circle cx="348" cy="200" r="4" fill="#E2C779" stroke="none" />
          </motion.g>
          <circle cx="200" cy="200" r="148" fill="none" stroke="#C9A84C" strokeOpacity="0.12" strokeDasharray="1 9" />
        </svg>
      </motion.div>
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-border bg-surface/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        Neural coordinate field
      </div>
    </div>
  );
}

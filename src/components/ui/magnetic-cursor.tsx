"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function MagneticCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const x = useMotionValue(-40);
  const y = useMotionValue(-40);
  const springX = useSpring(x, { stiffness: 450, damping: 35, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 450, damping: 35, mass: 0.35 });

  React.useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    setEnabled(finePointer.matches);
    if (!finePointer.matches) return;

    document.body.classList.add("custom-cursor-active");
    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element
        ? event.target.closest("a, button, [data-magnetic]")
        : null;
      let nextX = event.clientX;
      let nextY = event.clientY;
      if (target) {
        const bounds = target.getBoundingClientRect();
        nextX += (bounds.left + bounds.width / 2 - event.clientX) * 0.12;
        nextY += (bounds.top + bounds.height / 2 - event.clientY) * 0.12;
      }
      x.set(nextX - 12);
      y.set(nextY - 12);
      setHovering(Boolean(target));
    };
    const onLeave = () => setEnabled(false);
    const onEnter = () => setEnabled(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);
    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
    };
  }, [reducedMotion, x, y]);

  if (!enabled || reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-6 w-6 rounded-full border border-accent/70 bg-accent/[0.04] md:block"
      animate={{ scale: hovering ? 1.65 : 1, opacity: hovering ? 0.9 : 0.65 }}
      transition={{ duration: 0.18 }}
      style={{ x: springX, y: springY }}
    >
      <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
    </motion.div>
  );
}

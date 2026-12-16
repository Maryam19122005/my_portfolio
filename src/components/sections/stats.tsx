"use client";

import * as React from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Blobs } from "@/components/ui/blobs";
import { stats } from "@/data/content";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1400, bounce: 0 });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
    } else {
      motionValue.set(value);
    }
  }, [inView, value, motionValue]);

  React.useEffect(() => {
    const unsub = spring.on("change", (v) => setDisplay(Math.round(v)));
    return () => unsub();
  }, [spring]);

  return (
    <span ref={ref} className="font-feature-tabular">
      {display}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <Section className="relative overflow-hidden border-b border-border">
      <Blobs variant="b" />
      <div className="relative">
        <Reveal>
          <Eyebrow>by the numbers</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
            A quick snapshot
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-border bg-surface p-6 text-center"
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-accent md:text-4xl">
                {s.prefix}
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-[13px] leading-snug text-muted">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

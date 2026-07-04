"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { timeline } from "@/data/content";

export function Journey() {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const lineHeight = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section id="journey" className="border-b border-border">
      <Reveal>
        <Eyebrow>journey</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
          How I got here
        </h2>
      </Reveal>

      <div ref={trackRef} className="relative mt-14 max-w-2xl">
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px bg-border"
          aria-hidden="true"
        />
        <motion.div
          className="absolute left-[7px] top-2 w-px origin-top bg-accent"
          style={{ scaleY: lineHeight, height: "calc(100% - 1rem)" }}
          aria-hidden="true"
        />
        <ol className="space-y-10">
          {timeline.map((item, i) => (
            <Reveal key={item.key} delay={Math.min(i * 0.03, 0.3)} as="li">
              <div className="relative pl-8">
                <span
                  className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-accent bg-background"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <p className="font-mono text-[12px] text-subtle">{item.date}</p>
                <p className="mt-1 font-display text-[16px] font-semibold tracking-tight">
                  {item.title}
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

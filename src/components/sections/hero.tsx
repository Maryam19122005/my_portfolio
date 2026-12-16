"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, ArrowRight, FileDown, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AIGlobe } from "@/components/sections/ai-globe";
import { DevTerminal } from "@/components/sections/dev-terminal";
import { HeroParticles } from "@/components/sections/hero-particles";
import { TypingRoles } from "@/components/sections/typing-roles";
import { siteConfig } from "@/data/site";

const headline = "I turn complex data into systems that think, scale, and save lives.";
const headlineWords = headline.split(" ");
const rotatingRoles = [
  "Deep Learning Architectures",
  "Autonomous Agentic AI Workflows",
  "Real-Time ICU Surveillance Pipelines",
  "From-Scratch Systems Engineering",
];

export function Hero() {
  const [terminalOpen, setTerminalOpen] = React.useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-border pt-36 pb-20 md:pt-44 md:pb-28"
    >
      <HeroParticles />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-[1.18fr_0.82fr] md:items-center md:gap-8 md:px-10">
        <div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/75 px-3.5 py-2 font-mono text-[10px] tracking-[0.12em] text-accent sm:text-[11px]"
          >
            <span className="text-signal" aria-hidden>●</span>
            AVAILABLE FOR ML, DEEP LEARNING &amp; AI SYSTEMS ROLES
          </motion.div>

          <motion.h1
            className="mt-7 max-w-3xl text-balance font-display text-[11vw] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl md:text-[3.5rem] xl:text-6xl"
          >
            <span className="sr-only">{headline}</span>
            {headlineWords.map((word, wordIndex) => {
              const priorCharacterCount = headlineWords
                .slice(0, wordIndex)
                .reduce((count, item) => count + item.length, wordIndex);
              return (
                <React.Fragment key={`${word}-${wordIndex}`}>
                  <span className="inline-block whitespace-nowrap" aria-hidden="true">
                    {Array.from(word).map((character, characterIndex) => {
                      const index = priorCharacterCount + characterIndex;
                      return (
                        <motion.span
                          key={`${character}-${index}`}
                          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.45,
                            delay: reducedMotion ? 0 : 0.08 + index * 0.014,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="hero-headline-char"
                        >
                          {character}
                        </motion.span>
                      );
                    })}
                  </span>
                  {wordIndex < headlineWords.length - 1 ? " " : null}
                </React.Fragment>
              );
            })}
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 text-[15px] leading-relaxed text-foreground sm:text-lg"
          >
            {siteConfig.name} — AI Engineer · Deep Learning Practitioner · Systems Builder
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-relaxed text-muted md:text-[15px]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">Currently building</span>
            <TypingRoles roles={rotatingRoles} />
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-balance text-[14px] leading-[1.8] text-muted md:text-[15px]"
          >
            Undergraduate AI Engineer at GIKI with a strong foundation in end-to-end machine learning, now advancing deep into Deep Learning architectures and next-generation Agentic AI systems. Obsessed with first-principles engineering—building scalable models and full-stack software from the ground up, without shortcuts.
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticAction>
              <Button asChild size="lg" className="magnetic-action">
                <Link href="#projects" data-magnetic>
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </MagneticAction>
            <MagneticAction>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="magnetic-action"
                onClick={() => setTerminalOpen(true)}
                data-magnetic
              >
                Launch Dev Terminal
                <Terminal className="h-4 w-4" />
              </Button>
            </MagneticAction>
            <MagneticAction>
              <Button asChild variant="ghost" size="lg" className="magnetic-action">
                <a href={siteConfig.resumeUrl} target="_blank" rel="noreferrer" data-magnetic>
                  Resume
                  <FileDown className="h-4 w-4" />
                </a>
              </Button>
            </MagneticAction>
          </motion.div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[360px] md:max-w-none"
        >
          <div className="animate-float">
            <AIGlobe />
          </div>
          <div className="absolute left-2 top-[18%] rounded-lg border border-border bg-surface/90 px-3 py-2 font-mono text-[10px] leading-relaxed text-muted backdrop-blur">
            <span className="text-accent">SYS / 01</span><br />
            Adaptive intelligence
          </div>
          <div className="absolute bottom-[18%] right-0 rounded-lg border border-border bg-surface/90 px-3 py-2 font-mono text-[10px] leading-relaxed text-muted backdrop-blur">
            <span className="text-accent">STATUS</span><br />
            Systems online
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="relative mx-auto mt-16 flex w-full max-w-6xl justify-center px-6 md:px-10"
      >
        <Link
          href="#projects"
          className="flex flex-col items-center gap-2 font-mono text-[12px] text-subtle transition-colors hover:text-accent"
          aria-label="Scroll down to explore projects"
        >
          Explore the work
          <motion.span
            animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={reducedMotion ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
          </motion.span>
        </Link>
      </motion.div>
      <DevTerminal open={terminalOpen} onOpenChange={setTerminalOpen} />
    </section>
  );
}

function MagneticAction({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 18 });
  const springY = useSpring(y, { stiffness: 240, damping: 18 });

  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.18);
  }

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}

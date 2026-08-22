"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, FileDown, Mail, MessageCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Eyebrow, Tag } from "@/components/ui/primitives";
import { PipelineMotif } from "@/components/sections/pipeline-motif";
import { HeroSparkles } from "@/components/sections/hero-sparkles";
import { TypingRoles } from "@/components/sections/typing-roles";
import { siteConfig } from "@/data/site";

export function Hero() {
  const [parallaxEnabled, setParallaxEnabled] = React.useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const springX = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const springY = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });
  const imgX = useTransform(springX, (v) => v * 14);
  const imgY = useTransform(springY, (v) => v * 14);
  const motifX = useTransform(springX, (v) => v * -8);
  const motifY = useTransform(springY, (v) => v * -8);

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setParallaxEnabled(!reduced && !coarse);
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (!parallaxEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    py.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  }

  function handlePointerLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-border pt-36 pb-20 md:pt-44 md:pb-28"
    >
      <motion.div
        style={parallaxEnabled ? { x: motifX, y: motifY } : undefined}
        className="pointer-events-none absolute inset-x-0 top-0 h-full text-foreground opacity-70"
      >
        <PipelineMotif className="absolute right-[-14%] top-[4%] h-[340px] w-[820px] max-w-none opacity-[0.45] md:right-[-6%]" />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-14 px-6 md:grid-cols-[1.3fr_0.7fr] md:items-center md:px-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Eyebrow>{siteConfig.name}</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-balance font-display text-[12vw] font-semibold leading-[1.03] tracking-tight sm:text-5xl md:text-6xl"
          >
            I build AI systems that <span className="text-gradient">ship</span> — not
            stay in notebooks.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-lg text-muted md:text-xl"
          >
            <span>{siteConfig.name} —</span>
            <TypingRoles roles={siteConfig.roles} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-balance text-[15px] leading-relaxed text-muted md:text-base"
          >
            {siteConfig.degree} candidate at {siteConfig.university} ({siteConfig.year}).
            Most recently built VitalWatch — a production-grade MLOps pipeline for ICU
            sepsis detection — end to end: data, model, API, container, tests, and
            CI/CD.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg">
              <a href={siteConfig.resumeUrl} target="_blank" rel="noreferrer">
                Download résumé
                <FileDown className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.socials.github} target="_blank" rel="noreferrer">
                <GithubIcon className="h-4 w-4" />
                View GitHub
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 flex flex-wrap items-center gap-3"
          >
            <Button asChild variant="ghost" size="sm">
              <Link href="#contact">
                <MessageCircle className="h-3.5 w-3.5" />
                Contact me
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a href={`mailto:${siteConfig.email}`}>
                <Mail className="h-3.5 w-3.5" />
                Email me
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-2.5"
          >
            <Tag tone="accent">AI / ML Pipelines</Tag>
            <Tag tone="signal">MLOps</Tag>
            <Tag>Python · C++ · FastAPI</Tag>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={parallaxEnabled ? { x: imgX, y: imgY } : undefined}
          className="relative mx-auto w-full max-w-[280px] md:max-w-none"
        >
          <HeroSparkles />
          <div className="animate-float">
            <div className="glow-ring relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-surface-2 shadow-2xl shadow-accent/10">
              <Image
                src="/images/profile.jpg"
                alt="Maryam Sajjad — Artificial Intelligence undergraduate at GIKI."
                fill
                priority
                className="object-cover"
                sizes="(min-width: 768px) 320px, 280px"
              />
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-surface px-4 py-3 font-mono text-[12px] text-muted shadow-lg backdrop-blur-md">
            <span className="text-signal">●</span> Open to internships
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="relative mx-auto mt-16 flex w-full max-w-6xl justify-center px-6 md:px-10"
      >
        <Link
          href="#featured-project"
          className="flex flex-col items-center gap-2 font-mono text-[12px] text-subtle transition-colors hover:text-accent"
          aria-label="Scroll down to see featured project"
        >
          Scroll to explore
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
          </motion.span>
        </Link>
      </motion.div>
    </section>
  );
}

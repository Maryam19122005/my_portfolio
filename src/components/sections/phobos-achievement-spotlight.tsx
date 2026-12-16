"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Map,
  Trophy,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Tag } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/ui/icons";

const stars = [
  { x: "7%", y: "20%", layer: "far" },
  { x: "16%", y: "76%", layer: "near" },
  { x: "23%", y: "12%", layer: "mid" },
  { x: "34%", y: "88%", layer: "far" },
  { x: "42%", y: "28%", layer: "near" },
  { x: "50%", y: "70%", layer: "mid" },
  { x: "62%", y: "16%", layer: "far" },
  { x: "71%", y: "82%", layer: "near" },
  { x: "81%", y: "31%", layer: "mid" },
  { x: "91%", y: "68%", layer: "far" },
  { x: "96%", y: "16%", layer: "near" },
  { x: "29%", y: "56%", layer: "far" },
  { x: "57%", y: "46%", layer: "near" },
  { x: "74%", y: "56%", layer: "far" },
];

export function PhobosAchievementSpotlight() {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 24 });
  const farX = useTransform(springX, (value) => value * 2);
  const farY = useTransform(springY, (value) => value * 2);
  const midX = useTransform(springX, (value) => value * 5);
  const midY = useTransform(springY, (value) => value * 5);
  const nearX = useTransform(springX, (value) => value * 8);
  const nearY = useTransform(springY, (value) => value * 8);

  function onPointerMove(event: React.PointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  }

  function onPointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.article
      id="achievement-phobos-phantoms"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="award-shimmer relative isolate mt-8 scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {stars.map((star, index) => {
          const x = star.layer === "far" ? farX : star.layer === "near" ? nearX : midX;
          const y = star.layer === "far" ? farY : star.layer === "near" ? nearY : midY;
          return (
            <motion.span
              key={index}
              className="absolute h-[2px] w-[2px] rounded-full bg-[#F5F2EB]"
              style={{ left: star.x, top: star.y, x, y, opacity: index % 3 === 0 ? 0.3 : 0.16 }}
            />
          );
        })}
      </div>

      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true }}
        transition={{ duration: 1.15, delay: reducedMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 z-[1] rounded-3xl border border-accent/65"
      />

      <div className="relative z-10 grid gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            <Trophy className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            Competition achievement
          </div>

          <div className="mt-6 flex items-center gap-3">
            <Laurel />
            <div className="relative">
              <motion.svg
                viewBox="0 0 240 54"
                className="pointer-events-none absolute -inset-x-5 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+40px)]"
                aria-hidden="true"
              >
                <motion.g
                  style={{ transformOrigin: "center" }}
                  animate={reducedMotion ? undefined : { rotate: 360 }}
                  transition={reducedMotion ? undefined : { duration: 32, repeat: Infinity, ease: "linear" }}
                  fill="none"
                >
                  <ellipse cx="120" cy="27" rx="116" ry="22" stroke="#C9A84C" strokeOpacity="0.28" strokeWidth="0.8" />
                  <circle cx="236" cy="27" r="2.6" fill="#E2C779" stroke="none" />
                  <circle cx="236" cy="27" r="5.2" fill="#C9A84C" fillOpacity="0.16" stroke="none" />
                </motion.g>
              </motion.svg>
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, scale: 0.78, y: 8 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-[1] inline-flex items-center gap-2 rounded-full border border-accent/45 bg-[#161616] px-4 py-2.5 font-mono text-xs font-medium text-signal shadow-[0_0_20px_rgba(201,168,76,0.08)] sm:text-sm"
              >
                🥈 2nd Regional Position
              </motion.span>
            </div>
          </div>

          <motion.h3
            initial={reducedMotion ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: reducedMotion ? 0 : 0.3 }}
            className="mt-7 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            NASA Space Apps Challenge 2026
          </motion.h3>
          <p className="mt-2 font-mono text-xs tracking-wide text-accent">
            Team Phobos Phantoms OG 7.66
          </p>
          <p className="mt-1 text-sm text-muted">
            Project: <span className="text-foreground">Phobos Phantoms</span>
          </p>
          <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Collaborated with Team Phobos Phantoms OG 7.66 to engineer a technical solution for an official NASA Space Apps Challenge 2026 problem statement—securing 2nd Regional Position.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://github.com/mahyda07/phobos-phantoms"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
              Repository
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://phobos-display.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Map className="h-4 w-4" aria-hidden="true" />
              Live web map
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="#project-phobos-phantoms"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[13px] font-medium text-accent-foreground transition-colors hover:bg-signal"
            >
              View project card
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="self-center rounded-2xl border border-border bg-background/70 p-5 sm:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
            Official problem
          </p>
          <p className="mt-2 font-display text-lg font-medium leading-snug text-foreground">
            Interplanetary Survival Guide: Martian Map
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">
            NASA terrain at Jezero Crater becomes a walk-planning map. A least-cost route uses an AI hazard estimate, reaches science stops, and is checked against Perseverance’s real path.
          </p>

          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
            Solution &amp; stack
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            A 2D/3D web map and a Meta Quest 3 mixed-reality hologram share the route and terrain data. The README documents a from-scratch U-Net hazard model and a least-cost planner.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Python", "PyTorch", "FastAPI", "Leaflet", "Three.js", "WebXR"].map((item) => (
              <Tag key={item} tone="signal" className="text-[10px]">
                {item}
              </Tag>
            ))}
          </div>
          <a
            href="https://phantom-phobos.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-accent"
          >
            Meta Quest 3 headset app
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function Laurel() {
  return (
    <svg viewBox="0 0 64 54" className="h-10 w-12 shrink-0 text-accent/70 sm:h-12 sm:w-14" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25 47C16 38 12 25 13 9" />
        <path d="M39 47C48 38 52 25 51 9" />
        <path d="M21 39C15 39 11 35 10 30C16 30 20 33 21 39Z" />
        <path d="M17 29C11 27 8 22 9 17C15 19 17 23 17 29Z" />
        <path d="M14 18C10 15 9 10 11 6C15 10 15 14 14 18Z" />
        <path d="M43 39C49 39 53 35 54 30C48 30 44 33 43 39Z" />
        <path d="M47 29C53 27 56 22 55 17C49 19 47 23 47 29Z" />
        <path d="M50 18C54 15 55 10 53 6C49 10 49 14 50 18Z" />
      </g>
    </svg>
  );
}

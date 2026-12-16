"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, Trophy } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Tag } from "@/components/ui/primitives";
import { ImageCarousel } from "@/components/ui/image-carousel";
import { TiltCard } from "@/components/ui/tilt-card";
import { MapPreview } from "@/components/sections/map-preview";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const hasImages = Boolean(project.images && project.images.length > 0);

  return (
    <TiltCard className="group h-full">
      <motion.article
        id={`project-${project.slug}`}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={`gradient-border flex h-full scroll-mt-24 flex-col overflow-hidden rounded-3xl border border-border bg-surface ${project.award ? "award-shimmer" : ""}`}
      >
        {project.award && (
          <div className="relative z-[2] border-b border-border bg-surface-2/90 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1.5 font-mono text-[10px] font-medium text-signal sm:text-[11px]">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                {project.award.badge}
              </span>
              <Link
                href={`#${project.award.achievementId}`}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-muted transition-colors hover:text-accent"
              >
                Award details
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-2 font-mono text-[10px] text-muted">
              Team: {project.award.team}
            </p>
          </div>
        )}
        {hasImages && (
          <div className="relative">
            <ImageCarousel images={project.images!} className="rounded-none border-0 border-b border-border" />
            <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2">
              <span className="rounded-full border border-border-strong bg-surface/80 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur-md">
                {project.index}
              </span>
              <StatusPill status={project.status} />
            </div>
          </div>
        )}
        {project.visual === "map" && <MapPreview />}

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold tracking-tight">
              {project.name}
            </h3>
            <span className="shrink-0 font-mono text-[12px] text-subtle">{project.year}</span>
          </div>

          {!hasImages && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-subtle">{project.index}</span>
              <StatusPill status={project.status} label={project.statusLabel} />
              {project.category && <Tag className="text-[10px]">{project.category}</Tag>}
            </div>
          )}

          <p className="mt-2 text-[14px] leading-relaxed text-muted">{project.tagline}</p>

          <ul className="mt-4 space-y-1.5">
            {project.achievements.slice(0, 2).map((a) => (
              <li key={a} className="flex gap-2 text-[13px] leading-relaxed text-muted">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Tag key={s} className="text-[11px] transition-colors duration-200 hover:border-accent/40 hover:text-accent">
                {s}
              </Tag>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-3 pt-6">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3.5 py-2 text-[13px] font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                Live demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3.5 py-2 text-[13px] font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                Code
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </TiltCard>
  );
}

function StatusPill({ status, label }: { status: Project["status"]; label?: string }) {
  const toneMap = {
    Live: "text-signal border-signal/30 bg-signal-soft",
    Prototype: "text-muted border-border-strong bg-surface-2",
    "Local Build": "text-accent border-accent/30 bg-accent-soft",
  } as const;

  return (
    <span
      className={`rounded-full border px-2.5 py-1 font-mono text-[11px] backdrop-blur-md ${toneMap[status]}`}
    >
      {label ?? status}
    </span>
  );
}

import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Eyebrow, Section, Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { ImageCarousel } from "@/components/ui/image-carousel";
import { ArchitectureDiagram } from "@/components/sections/architecture-diagram";
import { Blobs } from "@/components/ui/blobs";
import { featuredProject } from "@/data/projects";

export function FeaturedProject() {
  const p = featuredProject;

  return (
    <Section id="featured-project" className="relative overflow-hidden border-b border-border">
      <Blobs />
      <div className="relative">
        <Reveal>
          <Eyebrow>featured project</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
            {p.name}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-3 max-w-2xl text-balance text-lg text-muted">{p.tagline}</p>
        </Reveal>

        <Reveal delay={0.12}>
          <ImageCarousel images={p.images} className="mt-10 shadow-2xl shadow-accent/5" priority />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-4">
          {p.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.14 + i * 0.04}>
              <div className="h-full rounded-2xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent/40">
                <p className="font-feature-tabular font-display text-2xl font-semibold tracking-tight text-accent">
                  {s.value}
                </p>
                <p className="mt-1 text-[13px] text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 md:grid-cols-2">
          <div className="space-y-8">
            <Reveal delay={0.1}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Overview
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Challenges
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{p.challenges}</p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Lessons learned
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{p.lessons}</p>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Tech stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="flex flex-wrap gap-3">
                {p.links.demo && (
                  <Button asChild>
                    <a href={p.links.demo} target="_blank" rel="noreferrer">
                      Live demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                {p.links.repo && (
                  <Button asChild variant="outline">
                    <a href={p.links.repo} target="_blank" rel="noreferrer">
                      <GithubIcon className="h-4 w-4" />
                      View code
                    </a>
                  </Button>
                )}
              </div>
            </Reveal>
          </div>

          <div className="space-y-8">
            <Reveal delay={0.1}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Key features
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Architecture
                </h3>
                <div className="mt-3">
                  <ArchitectureDiagram />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

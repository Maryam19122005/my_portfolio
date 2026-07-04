import Image from "next/image";
import { GraduationCap, Sparkles, Target } from "lucide-react";
import { Eyebrow, Section, Tag } from "@/components/ui/primitives";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";
import { highlightAreas } from "@/data/content";

export function About() {
  return (
    <Section id="about" className="border-b border-border">
      <Reveal>
        <Eyebrow>about</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
          The story behind the pipelines
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-14 md:grid-cols-[0.75fr_1.25fr] md:items-start">
        <Reveal delay={0.1}>
          <div className="glow-ring relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-surface-2">
            <Image
              src="/images/profile.jpg"
              alt="Maryam Sajjad — professional portrait."
              fill
              className="object-cover"
              sizes="(min-width: 768px) 384px, 320px"
            />
          </div>
        </Reveal>

        <div className="space-y-8">
          <Reveal delay={0.12}>
            <p className="text-balance text-lg leading-relaxed text-muted">
              I’m a {siteConfig.degree} student at {siteConfig.university}
              {" "}({siteConfig.year}), and what pulled me into AI wasn’t the theory —
              it was watching a model go from a notebook experiment to something that
              actually has to work: served through an API, wrapped in tests, and
              deployed somewhere real. That gap between “it works on my machine” and
              “it works in production” is where most of my learning has happened.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-balance leading-relaxed text-muted">
              Outside coursework, I gravitate toward projects with a real constraint —
              a 24-hour hackathon clock, a dataset with 790,000+ messy real-world
              records, a system that has to survive contact with actual users. I’m
              also active in GIKI’s technical community: GDGoC, the AI Frontier
              Society, and SPIE Optica, where I help organize the workshops I wish
              existed when I started.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <RevealGroup className="flex flex-wrap gap-2" stagger={0.04}>
              {highlightAreas.map((area) => (
                <Reveal key={area}>
                  <Tag tone="accent">{area}</Tag>
                </Reveal>
              ))}
            </RevealGroup>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Reveal delay={0.2}>
              <InfoCard
                icon={<GraduationCap className="h-4 w-4" strokeWidth={1.75} />}
                title="Education"
                body={`${siteConfig.degree}, ${siteConfig.university} — ${siteConfig.year}`}
              />
            </Reveal>
            <Reveal delay={0.24}>
              <InfoCard
                icon={<Target className="h-4 w-4" strokeWidth={1.75} />}
                title="Career goal"
                body="An AI/ML engineering role where I can own systems end to end — not just the model, the whole pipeline around it."
              />
            </Reveal>
            <Reveal delay={0.28} className="sm:col-span-2">
              <InfoCard
                icon={<Sparkles className="h-4 w-4" strokeWidth={1.75} />}
                title="What motivates me"
                body="Turning ambiguous, real-world problems into working systems — and doing it under real constraints, whether that’s a 24-hour hackathon clock or a production deployment checklist."
              />
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

function InfoCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="h-full rounded-2xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent/40">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent">
        {icon}
      </div>
      <p className="mt-3 font-mono text-[12px] uppercase tracking-wider text-subtle">
        {title}
      </p>
      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{body}</p>
    </div>
  );
}

import { Eyebrow, Section, Tag } from "@/components/ui/primitives";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { Blobs } from "@/components/ui/blobs";
import { featuredResearch as r } from "@/data/research";

export function Research() {
  return (
    <Section id="research" className="relative overflow-hidden border-b border-border">
      <Blobs />
      <div className="relative">
        <Reveal>
          <Eyebrow>research</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
            {r.displayTitle}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-3 max-w-2xl text-balance text-lg text-muted">{r.subtitle}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Tag tone="accent">{r.role}</Tag>
            <Tag>Preliminary benchmark</Tag>
          </div>
        </Reveal>

        {/* Research question */}
        <Reveal delay={0.12}>
          <div className="mt-10 rounded-2xl border border-accent/25 bg-accent-soft p-6 md:p-8">
            <h3 className="font-mono text-[13px] uppercase tracking-wider text-accent">
              Research question
            </h3>
            <p className="mt-3 max-w-3xl text-balance font-display text-xl font-medium leading-snug tracking-tight md:text-2xl">
              {r.researchQuestion}
            </p>
          </div>
        </Reveal>

        {/* Stats strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {r.stats.map((s, i) => (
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

        {/* Overview + status */}
        <div className="mt-14 grid grid-cols-1 gap-14 md:grid-cols-2">
          <div className="space-y-8">
            <Reveal>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Overview
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{r.summary}</p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Dataset
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{r.dataset.source}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {r.dataset.subtypes.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-4">
                  {r.dataset.splits.map((s) => (
                    <div key={s.label}>
                      <p className="font-feature-tabular font-display text-lg font-semibold tracking-tight">
                        {s.value}
                      </p>
                      <p className="text-[12px] text-subtle">{s.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[13px] text-subtle">{r.dataset.note}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Status
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{r.status}</p>
              </div>
            </Reveal>
          </div>

          <div className="space-y-8">
            <Reveal>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Model comparison
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {r.models.map((m) => (
                    <TiltCard key={m.name} className="h-full">
                      <div className="gradient-border h-full rounded-2xl border border-border bg-surface p-5">
                        <p className="font-display text-[15px] font-semibold tracking-tight">
                          {m.name}
                        </p>
                        <p className="mt-1 text-[13px] text-muted">{m.params}</p>
                        <p className="mt-3 font-feature-tabular font-display text-2xl font-semibold tracking-tight text-accent">
                          AUC {m.anyHemorrhageAUC}
                          <span className="ml-1 align-top text-sm text-subtle">*</span>
                        </p>
                        <p className="mt-1 text-[12px] text-subtle">
                          Any hemorrhage · {m.epochs}
                        </p>
                      </div>
                    </TiltCard>
                  ))}
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-subtle">
                  * {r.modelNote}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
                  Research pipeline
                </h3>
                <ol className="mt-3 space-y-2.5 border-l border-border pl-4">
                  {r.pipeline.map((step) => (
                    <li key={step.label} className="text-[14px] leading-relaxed">
                      <span className="text-muted">{step.label}: </span>
                      <span className="text-foreground">{step.value}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Findings vs next steps */}
        <div className="mt-14">
          <Reveal>
            <h3 className="font-display text-xl font-semibold tracking-tight">
              What we found — and what comes next
            </h3>
          </Reveal>
          <RevealGroup className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <Tag tone="signal">Current findings</Tag>
                <ul className="mt-4 space-y-2.5">
                  {r.findings.current.map((f) => (
                    <li key={f} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <Tag tone="accent">Next research steps</Tag>
                <ul className="mt-4 space-y-2.5">
                  {r.findings.next.map((f) => (
                    <li key={f} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </RevealGroup>
        </div>

        {/* Limitations */}
        <Reveal>
          <div className="mt-10 rounded-2xl border border-border-strong bg-surface-2 p-6">
            <h3 className="font-mono text-[13px] uppercase tracking-wider text-subtle">
              Known limitations
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {r.limitations.map((l) => (
                <li key={l} className="flex gap-2.5 text-[13px] leading-relaxed text-muted">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-subtle" aria-hidden />
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-6 max-w-2xl text-[13px] italic text-subtle">{r.disclaimer}</p>
        </Reveal>
      </div>
    </Section>
  );
}

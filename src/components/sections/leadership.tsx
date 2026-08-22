import { Aperture, BrainCircuit, Cloud, Code2, Megaphone, type LucideIcon } from "lucide-react";
import { Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { leadership, type LeadershipItem } from "@/data/content";

const iconMap: Record<LeadershipItem["icon"], LucideIcon> = {
  gdgoc: Code2,
  "ai-frontier": BrainCircuit,
  spie: Aperture,
  chajao: Megaphone,
  cncf: Cloud,
};

export function Leadership() {
  return (
    <Section id="leadership" className="border-b border-border">
      <Reveal>
        <Eyebrow>leadership</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Beyond the code
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <p className="mt-3 max-w-xl text-balance text-muted">
          Community and organizing roles across GIKI’s technical clubs.
        </p>
      </Reveal>

      <RevealGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {leadership.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <Reveal key={item.key}>
              <TiltCard className="group h-full">
                <div className="gradient-border flex h-full gap-4 rounded-2xl border border-border bg-surface p-6 transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-semibold tracking-tight">
                      {item.org}
                    </p>
                    <p className="mt-0.5 font-mono text-[12px] text-accent">{item.role}</p>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </RevealGroup>
    </Section>
  );
}

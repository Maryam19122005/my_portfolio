import { Eyebrow, Section, Tag } from "@/components/ui/primitives";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { skillGroups } from "@/data/content";

export function Skills() {
  return (
    <Section id="skills" className="border-b border-border">
      <Reveal>
        <Eyebrow>skills</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
          The technical arsenal
        </h2>
      </Reveal>

      <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <Reveal key={group.key}>
            <div className="h-full rounded-3xl border border-border bg-surface p-7">
              <h3 className="font-display text-lg font-semibold tracking-tight">
                {group.label}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                {group.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item, index) => (
                  <span
                    key={item}
                    className="skill-float"
                    style={{ animationDelay: `${(index % 5) * 0.35}s` }}
                  >
                    <Tag className="transition-colors hover:border-accent/50 hover:text-accent">{item}</Tag>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </RevealGroup>
    </Section>
  );
}

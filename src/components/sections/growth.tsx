import { Award, BookOpen } from "lucide-react";
import { Eyebrow, Section, Tag } from "@/components/ui/primitives";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { achievements, currentlyLearning } from "@/data/content";
import { PhobosAchievementSpotlight } from "@/components/sections/phobos-achievement-spotlight";

export function Growth() {
  return (
    <Section id="growth" className="border-b border-border">
      <Reveal>
        <Eyebrow>growth</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Achievements &amp; what’s next
        </h2>
      </Reveal>

      <PhobosAchievementSpotlight />

      <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal>
            <div className="flex items-center gap-2 font-mono text-[13px] uppercase tracking-wider text-subtle">
              <Award className="h-4 w-4 text-accent" strokeWidth={1.75} />
              Achievements
            </div>
          </Reveal>
          <RevealGroup className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {achievements.map((item) => (
              <Reveal key={item.key}>
                <TiltCard className="group h-full">
                  <div className="gradient-border h-full rounded-2xl border border-border bg-surface p-5 transition-transform duration-300 hover:-translate-y-1">
                    <p className="font-display text-[15px] font-semibold tracking-tight">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </RevealGroup>
        </div>

        <div>
          <Reveal>
            <div className="flex items-center gap-2 font-mono text-[13px] uppercase tracking-wider text-subtle">
              <BookOpen className="h-4 w-4 text-accent" strokeWidth={1.75} />
              Currently learning
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 text-[14px] leading-relaxed text-muted">
              The active roadmap — what I’m deepening right now, beyond finished
              coursework and shipped projects.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-5 flex flex-wrap gap-2">
              {currentlyLearning.map((item) => (
                <Tag key={item} tone="signal">
                  {item}
                </Tag>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

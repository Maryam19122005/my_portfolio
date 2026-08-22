import { Award, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow, Section, Tag } from "@/components/ui/primitives";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { certifications } from "@/data/content";

export function Certifications() {
  return (
    <Section id="certifications" className="border-b border-border">
      <Reveal>
        <Eyebrow>certifications</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Workshops &amp; certifications
        </h2>
      </Reveal>

      <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <Reveal key={cert.key}>
            <TiltCard className="group h-full">
              <div
                className={cn(
                  "gradient-border flex h-full flex-col rounded-2xl border bg-surface p-6 transition-transform duration-300 hover:-translate-y-1",
                  cert.highlight ? "border-accent/40 ring-1 ring-accent/15" : "border-border"
                )}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110",
                    cert.highlight
                      ? "border-accent/40 bg-accent text-accent-foreground"
                      : "border-border-strong bg-accent-soft text-accent"
                  )}
                >
                  {cert.highlight ? (
                    <Award className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  ) : (
                    <BadgeCheck className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  )}
                </span>
                <p className="mt-4 font-display text-[15px] font-semibold tracking-tight">
                  {cert.title}
                </p>
                <p className="mt-1 text-[13px] text-muted">{cert.issuer}</p>
                <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-muted">
                  {cert.description}
                </p>
                <div className="mt-4">
                  <Tag tone={cert.highlight ? "accent" : "signal"}>{cert.type}</Tag>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </RevealGroup>
    </Section>
  );
}

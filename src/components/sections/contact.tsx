import { FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Blobs } from "@/components/ui/blobs";
import { siteConfig } from "@/data/site";

export function Contact() {
  return (
    <Section id="contact">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-8 py-16 text-center md:px-16 md:py-20">
        <Blobs variant="b" />
        <div className="relative">
          <Reveal className="flex justify-center">
            <Eyebrow>contact</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mx-auto mt-5 max-w-xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Let’s talk about an internship, a role, or a project.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-md text-balance text-muted">
              I’m open to internships, hackathons, and early-career AI/ML and software
              roles. The fastest way to reach me is email or LinkedIn.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <a href={`mailto:${siteConfig.email}`}>
                  <Mail className="h-4 w-4" />
                  Email me
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={siteConfig.socials.github} target="_blank" rel="noreferrer">
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href={siteConfig.resumeUrl} target="_blank" rel="noreferrer">
                  <FileDown className="h-4 w-4" />
                  Résumé
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 font-mono text-[13px] text-subtle">{siteConfig.email}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

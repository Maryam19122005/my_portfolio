import { Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/sections/project-card";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <Section id="projects" className="border-b border-border">
      <Reveal>
        <Eyebrow>selected work</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Systems built to solve real problems
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <p className="mt-3 max-w-xl text-balance text-muted">
          AI models, production-minded applications, and systems engineering—grounded
          in documented project work and built for real use.
        </p>
      </Reveal>

      <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Reveal key={project.slug} className={project.featured ? "lg:col-span-2" : undefined}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </RevealGroup>
    </Section>
  );
}

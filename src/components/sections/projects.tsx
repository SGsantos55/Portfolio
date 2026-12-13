import { Button } from "@/components/ui/button";
import { Rule } from "@/components/ui/rule";
import { Section } from "@/components/ui/section";
import { projectsMeta } from "@/data/projects";
import { site } from "@/data/site";
import { getPublished } from "@/lib/projects";
import { ProjectCard } from "./project-card";

export function Projects() {
  const { featured, rest } = getPublished();
  const all = [...featured, ...rest];
  if (all.length === 0) return null;

  const github = site.links.github;
  const showClosing = projectsMeta.comingSoon || github;

  return (
    <Section id="projects" title="Projects">
      <Rule />
      <ul className="grid gap-6 py-12 md:grid-cols-2">
        {all.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      {showClosing ? (
        <div className="grid items-center gap-6 py-12 lg:grid-cols-5">
          {projectsMeta.comingSoon ? (
            <div className="lg:col-span-3">
              <p className="font-mono text-sm text-ink-muted">
                More projects coming soon
              </p>
              <p className="mt-2 text-base text-ink">
                {projectsMeta.comingSoonNote}
              </p>
            </div>
          ) : null}
          {github ? (
            <div className="lg:col-span-2 lg:justify-self-end">
              <Button
                variant="secondary"
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                View GitHub profile
                <span className="sr-only">(opens in new tab)</span>
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}
    </Section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { LinkArrow } from "@/components/ui/link-arrow";
import { Rule } from "@/components/ui/rule";
import { site } from "@/data/site";
import type { Project } from "@/data/projects";
import { statusLabels } from "@/lib/projects";
import { ProjectSection } from "./project-section";
import { VideoThumbnail } from "./video-thumbnail";

function BackLink() {
  return (
    <Link
      href="/#projects"
      className="inline-flex min-h-11 items-center gap-1 font-medium text-accent underline-offset-4 hover:text-accent-hover hover:underline motion-safe:transition-colors motion-safe:duration-150"
    >
      <span aria-hidden="true">←</span>
      All projects
    </Link>
  );
}

const listClass = "space-y-2 pl-5 text-base text-ink";

export function ProjectDetailView({ project }: { project: Project }) {
  const { detail, links, video, images } = project;
  if (!detail) return null;

  const meta = [
    project.type,
    project.batch,
    project.status ? statusLabels[project.status] : null,
  ].filter(Boolean);
  const { architecture } = detail;
  const ArchList = architecture.flow ? "ol" : "ul";
  const archClass = `${listClass} ${architecture.flow ? "list-decimal" : "list-disc"}`;

  return (
    <article className="py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <BackLink />
            {meta.length > 0 ? (
              <p className="mt-4 font-mono text-sm text-ink-muted">
                {meta.join(" · ")}
              </p>
            ) : null}
            {detail.keyTech.length > 0 ? (
              <p className="mt-3 font-mono text-sm text-ink-muted">
                Key technologies: {detail.keyTech.join(" · ")}
              </p>
            ) : null}
            {links.demo || links.github ? (
              <div className="mt-6 flex flex-col items-start gap-2">
                {links.demo ? (
                  <LinkArrow external href={links.demo} className="min-h-11">
                    Live demo
                  </LinkArrow>
                ) : null}
                {links.github ? (
                  <LinkArrow external href={links.github} className="min-h-11">
                    GitHub
                  </LinkArrow>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="max-w-3xl lg:col-span-9">
            <Heading level={1} size="4xl">
              {project.name}
            </Heading>
            <p className="mt-4 text-lg text-ink">
              {detail.overview ?? project.summary}
            </p>

            {video ? (
              <div className="mt-8">
                <VideoThumbnail
                  video={video}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
              </div>
            ) : images[0] ? (
              <Image
                src={images[0].src}
                alt={images[0].alt}
                width={images[0].width}
                height={images[0].height}
                sizes="(min-width: 1024px) 48rem, 100vw"
                className="mt-8 h-auto w-full rounded-sm border border-line"
              />
            ) : null}

            <div className="mt-8">
              {project.problem ? (
                <ProjectSection id="problem" title="Problem">
                  <p className="text-base text-ink">{project.problem}</p>
                </ProjectSection>
              ) : null}
              {project.implementation.length > 0 ? (
                <ProjectSection id="features" title="What it does">
                  <ul className={`${listClass} list-disc`}>
                    {project.implementation.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ProjectSection>
              ) : null}
              {architecture.items.length > 0 ? (
                <ProjectSection id="architecture" title="Architecture">
                  <ArchList className={archClass}>
                    {architecture.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ArchList>
                  {detail.diagram ? (
                    <Image
                      src={detail.diagram.src}
                      alt={detail.diagram.alt}
                      width={detail.diagram.width}
                      height={detail.diagram.height}
                      sizes="(min-width: 1024px) 48rem, 100vw"
                      className="mt-6 h-auto w-full rounded-sm border border-line"
                    />
                  ) : null}
                </ProjectSection>
              ) : null}
              {detail.decisions.length > 0 ? (
                <ProjectSection id="decisions" title="Key decisions">
                  <ul className={`${listClass} list-disc`}>
                    {detail.decisions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ProjectSection>
              ) : null}
              {detail.challenges.length > 0 ? (
                <ProjectSection id="challenges" title="Challenges">
                  <ul className="space-y-4 text-base text-ink">
                    {detail.challenges.map((c) => (
                      <li key={c.problem}>
                        <strong className="font-semibold">{c.problem}.</strong>{" "}
                        {c.resolution}
                      </li>
                    ))}
                  </ul>
                </ProjectSection>
              ) : null}
              {detail.results.length > 0 ? (
                <ProjectSection id="results" title="Results">
                  <ul className={`${listClass} list-disc`}>
                    {detail.results.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ProjectSection>
              ) : null}
            </div>

            <Rule />
            <div className="flex flex-wrap gap-x-6 py-4">
              <BackLink />
              {site.links.github ? (
                <LinkArrow
                  external
                  href={site.links.github}
                  className="min-h-11"
                >
                  View GitHub profile
                </LinkArrow>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}

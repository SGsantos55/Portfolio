import Image from "next/image";
import Link from "next/link";
import { Heading } from "@/components/ui/heading";
import { LinkArrow } from "@/components/ui/link-arrow";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/data/projects";
import { statusLabels } from "@/lib/projects";
import { VideoThumbnail } from "./video-thumbnail";

export function ProjectCard({ project }: { project: Project }) {
  const { links, video, images, detail } = project;
  const image = images[0];
  const meta = [
    project.type,
    project.batch,
    project.status ? statusLabels[project.status] : null,
  ].filter(Boolean);

  return (
    <article className="flex h-full flex-col gap-5 rounded-md border border-line bg-surface p-4 md:p-5 motion-safe:transition-[border-color,transform] motion-safe:duration-200 hover:border-accent motion-safe:hover:-translate-y-0.5">
      {video ? (
        <VideoThumbnail video={video} />
      ) : image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 768px) 560px, 100vw"
          className="aspect-video h-auto w-full rounded-sm border border-line object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col">
        {meta.length > 0 ? (
          <p className="mb-2 font-mono text-sm text-ink-muted">
            {meta.join(" · ")}
          </p>
        ) : null}
        <Heading level={3} size="2xl" display>
          {detail ? (
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-accent motion-safe:transition-colors motion-safe:duration-150"
            >
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </Heading>
        <p className="mt-3 text-base text-ink-muted">{project.summary}</p>
        {project.tags.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="max-w-full">
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {links.demo || links.github || detail ? (
        <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-3">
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
          {detail ? (
            <LinkArrow href={`/projects/${project.slug}`} className="min-h-11">
              View case study
            </LinkArrow>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

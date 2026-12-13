import Image from "next/image";
import { Heading } from "@/components/ui/heading";
import { LinkArrow } from "@/components/ui/link-arrow";
import { Rule } from "@/components/ui/rule";
import { Section } from "@/components/ui/section";
import { formatPeriod, getPublishedExperience } from "@/lib/experience";

export function Experience() {
  const entries = getPublishedExperience();
  if (entries.length === 0) return null;

  return (
    <Section id="experience" title="Experience">
      <Rule />
      <ol>
        {entries.map((e) => {
          const period = formatPeriod(e);
          return (
            <li key={e.id}>
              <article className="grid gap-4 py-6 md:grid-cols-3 md:gap-8 md:py-8">
                <p className="font-mono text-sm text-ink-muted">
                  {period && "text" in period ? (
                    period.text
                  ) : period ? (
                    <>
                      <time dateTime={period.start}>{period.startLabel}</time>
                      {" — "}
                      {period.end ? (
                        <time dateTime={period.end}>{period.endLabel}</time>
                      ) : (
                        period.endLabel
                      )}
                    </>
                  ) : null}
                </p>
                <div className="flex flex-col gap-4 md:col-span-2">
                  <div>
                    <Heading level={3}>{e.role}</Heading>
                    {e.organization || e.mode ? (
                      <p className="mt-1 text-ink-muted">
                        {e.organization ? (
                          e.organizationUrl ? (
                            <LinkArrow href={e.organizationUrl} external>
                              {e.organization}
                            </LinkArrow>
                          ) : (
                            e.organization
                          )
                        ) : null}
                        {e.organization && e.mode ? " · " : null}
                        {e.mode}
                      </p>
                    ) : null}
                  </div>
                  {e.responsibilities.length > 0 ? (
                    <ul className="max-w-prose list-disc space-y-1 pl-5 text-ink marker:text-ink-muted">
                      {e.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  ) : null}
                  {e.certificate ? (
                    <a
                      href={e.certificate.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View internship certificate (opens in new tab)"
                      className="mt-2 block w-full max-w-xs border border-line"
                    >
                      <Image
                        src={e.certificate.src}
                        alt={e.certificate.alt}
                        width={e.certificate.width}
                        height={e.certificate.height}
                        sizes="(min-width: 768px) 320px, 80vw"
                        className="h-auto w-full"
                      />
                    </a>
                  ) : null}
                </div>
              </article>
              <Rule />
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

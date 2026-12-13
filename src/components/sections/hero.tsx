import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { LinkArrow } from "@/components/ui/link-arrow";
import { Rule } from "@/components/ui/rule";
import { Text } from "@/components/ui/text";
import { site } from "@/data/site";

export function Hero() {
  const { hero, links, email } = site;

  const rows: { label: string; value: React.ReactNode }[] = [];
  if (hero.location) rows.push({ label: "Location", value: hero.location });
  if (hero.availability) {
    rows.push({ label: "Availability", value: hero.availability });
  }
  if (links.github) {
    rows.push({
      label: "GitHub",
      value: (
        <LinkArrow href={links.github} external>
          GitHub
        </LinkArrow>
      ),
    });
  }
  if (links.linkedin) {
    rows.push({
      label: "LinkedIn",
      value: (
        <LinkArrow href={links.linkedin} external>
          LinkedIn
        </LinkArrow>
      ),
    });
  }
  if (email) {
    rows.push({
      label: "Email",
      value: (
        <a
          href={`mailto:${email}`}
          className="font-mono text-sm text-accent underline-offset-4 hover:text-accent-hover hover:underline motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out"
        >
          {email}
        </a>
      ),
    });
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="py-16 md:py-24 lg:pt-32"
    >
      <Container className="grid gap-12 lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-2">
          {hero.eyebrow ? (
            <p className="mb-4 font-mono text-sm text-ink-muted">
              {hero.eyebrow}
            </p>
          ) : null}
          <Heading level={1} size="hero" id="hero-heading">
            {hero.headline}
          </Heading>
          <Text variant="muted" className="mt-6 max-w-prose text-lg">
            {hero.statement}
          </Text>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/#projects" className="w-full sm:w-auto">
              View Projects
            </Button>
            <Button
              href="/#contact"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              Contact Me
            </Button>
            {links.github ? (
              <LinkArrow href={links.github} external className="min-h-11">
                Explore GitHub
              </LinkArrow>
            ) : null}
          </div>
        </div>
        {rows.length > 0 ? (
          <div className="lg:border-l lg:border-line lg:pl-8">
            <Rule className="mb-6 lg:hidden" />
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="font-mono text-xs text-ink-muted uppercase">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-base text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

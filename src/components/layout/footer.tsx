import Link from "next/link";
import { Container } from "@/components/ui/container";
import { LinkArrow } from "@/components/ui/link-arrow";
import { Rule } from "@/components/ui/rule";
import { nav, site } from "@/data/site";
import { getCurrentYear } from "@/lib/date";

const footerLinkClasses =
  "inline-flex min-h-11 items-center text-ink-muted hover:text-ink active:text-ink motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out";

export async function Footer() {
  const year = await getCurrentYear();
  const { github, linkedin } = site.links;
  const hasSocials = Boolean(github || linkedin || site.email);

  return (
    <footer className="border-t border-line">
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-display text-xl text-ink">{site.name}</p>
            <p className="mt-1 text-sm text-ink-muted">{site.role}</p>
          </div>
          {hasSocials ? (
            <ul
              className="flex flex-col gap-1 md:items-end"
              aria-label="Social links"
            >
              {github ? (
                <li>
                  <LinkArrow href={github} external className="min-h-11">
                    GitHub
                  </LinkArrow>
                </li>
              ) : null}
              {linkedin ? (
                <li>
                  <LinkArrow href={linkedin} external className="min-h-11">
                    LinkedIn
                  </LinkArrow>
                </li>
              ) : null}
              {site.email ? (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex min-h-11 items-center font-mono text-sm text-accent underline-offset-4 hover:text-accent-hover hover:underline motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out"
                  >
                    {site.email}
                  </a>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>
        <Rule className="my-6" />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 font-mono text-xs">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLinkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}
            {site.resume ? (
              <li>
                <a
                  href={site.resume.href}
                  download
                  aria-label="Download resume (PDF)"
                  className={footerLinkClasses}
                >
                  Resume
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
        <p className="mt-4 font-mono text-xs text-ink-muted">
          © {year} {site.name}
        </p>
      </Container>
    </footer>
  );
}

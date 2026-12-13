import { Heading } from "@/components/ui/heading";
import { LinkArrow } from "@/components/ui/link-arrow";
import { Section } from "@/components/ui/section";
import { CertificateViewer } from "@/components/sections/certificate-viewer";
import { getPublishedCertificates } from "@/lib/certificates";
import { formatDate } from "@/lib/dates";

export function Certificates() {
  const items = getPublishedCertificates();
  if (items.length === 0) return null;

  return (
    <Section id="certificates" title="Certificates">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6">
        {items.map((c) => (
          <li
            key={c.id}
            className="flex flex-col gap-3 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
          >
            {c.image ? <CertificateViewer certificate={c} /> : null}
            <div>
              <Heading level={3} size="lg">
                {c.title}
              </Heading>
              <p className="mt-1 font-mono text-sm text-ink-muted">
                {c.issuer} · {formatDate(c.date)}
              </p>
              {c.verifyUrl ? (
                <p className="mt-2 text-sm">
                  <LinkArrow href={c.verifyUrl} external>
                    {c.verifyLabel ?? "Verify"}
                  </LinkArrow>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

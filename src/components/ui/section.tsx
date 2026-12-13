import { cn } from "@/lib/cn";
import { Container } from "./container";
import { Heading } from "./heading";

export type SectionProps = {
  eyebrow?: string;
  title?: string;
} & Omit<React.ComponentPropsWithoutRef<"section">, "title">;

export function Section({
  id,
  eyebrow,
  title,
  className,
  children,
  ...props
}: SectionProps) {
  const headingId = title && id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("reveal py-16 md:py-24", className)}
      {...props}
    >
      <Container>
        {eyebrow ? (
          <p className="mb-4 font-mono text-sm text-ink-muted">{eyebrow}</p>
        ) : null}
        {title ? (
          <Heading level={2} id={headingId} className="mb-8">
            {title}
          </Heading>
        ) : null}
        {children}
      </Container>
    </section>
  );
}

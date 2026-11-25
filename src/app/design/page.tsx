import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FieldError, Input, Label, Textarea } from "@/components/ui/form";
import { Heading } from "@/components/ui/heading";
import { LinkArrow } from "@/components/ui/link-arrow";
import { Rule } from "@/components/ui/rule";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { Text } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const swatches = [
  { token: "bg", swatchClass: "bg-bg", note: "page", ratio: "—" },
  {
    token: "surface",
    swatchClass: "bg-surface",
    note: "inputs, cards",
    ratio: "—",
  },
  {
    token: "ink",
    swatchClass: "bg-ink",
    note: "primary text",
    ratio: "17.06:1",
  },
  {
    token: "ink-muted",
    swatchClass: "bg-ink-muted",
    note: "secondary text",
    ratio: "6.60:1",
  },
  {
    token: "line",
    swatchClass: "bg-line",
    note: "decorative only",
    ratio: "1.31:1",
  },
  {
    token: "line-strong",
    swatchClass: "bg-line-strong",
    note: "input borders",
    ratio: "3.93:1",
  },
  {
    token: "accent",
    swatchClass: "bg-accent",
    note: "links, CTA",
    ratio: "5.28:1",
  },
  {
    token: "accent-hover",
    swatchClass: "bg-accent-hover",
    note: "hover",
    ratio: "7.31:1",
  },
  {
    token: "accent-ink",
    swatchClass: "bg-accent-ink",
    note: "text on accent",
    ratio: "5.76:1",
  },
  {
    token: "success",
    swatchClass: "bg-success",
    note: "feedback only",
    ratio: "4.93:1",
  },
  {
    token: "danger",
    swatchClass: "bg-danger",
    note: "feedback only",
    ratio: "6.03:1",
  },
] as const;

const typeScale = [
  { name: "hero", className: "text-hero" },
  { name: "4xl", className: "text-4xl" },
  { name: "3xl", className: "text-3xl" },
  { name: "2xl", className: "text-2xl" },
  { name: "xl", className: "text-xl" },
  { name: "lg", className: "text-lg" },
  { name: "base", className: "text-base" },
  { name: "sm", className: "text-sm" },
  { name: "xs", className: "text-xs" },
] as const;

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-4 py-6 md:grid-cols-3 md:gap-8">
      <div>
        <p className="font-mono text-sm text-ink">{label}</p>
        {hint ? <p className="mt-1 text-sm text-ink-muted">{hint}</p> : null}
      </div>
      <div className="flex flex-wrap items-start gap-4 md:col-span-2">
        {children}
      </div>
    </div>
  );
}

export default function DesignPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main>
      <Section eyebrow="Dev only" id="intro">
        <Heading level={1} size="hero">
          Design system
        </Heading>
        <Text variant="muted" className="mt-6 max-w-prose">
          Preview of tokens and primitives. Hover, press, and Tab through the
          controls below to check states. This page returns 404 in production.
        </Text>
      </Section>

      <Section id="colors" eyebrow="01 — Tokens" title="Colors">
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
          {swatches.map((s) => (
            <li key={s.token}>
              <div
                className={`${s.swatchClass} h-16 rounded-sm border border-line`}
              />
              <p className="mt-2 font-mono text-sm text-ink">{s.token}</p>
              <p className="text-sm text-ink-muted">
                {s.note} · {s.ratio}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="typography" eyebrow="02 — Tokens" title="Typography">
        <Row label="Display" hint="Fraunces — headings 1–2">
          <p className="font-display text-3xl">
            Python Developer &amp; AI Engineer
          </p>
        </Row>
        <Rule />
        <Row label="Sans" hint="Inter — body, UI">
          <p className="font-sans text-base">
            The quick brown fox jumps over the lazy dog.
          </p>
        </Row>
        <Rule />
        <Row label="Mono" hint="JetBrains Mono — tags, metadata">
          <p className="font-mono text-sm">2026-11-25 · Flask · LangGraph</p>
        </Row>
        <Rule />
        {typeScale.map((t) => (
          <p key={t.name} className={`${t.className} py-1`}>
            <span className="mr-4 font-mono text-xs text-ink-muted">
              {t.name}
            </span>
            Sample text
          </p>
        ))}
        <Rule className="my-6" />
        <Heading level={1}>Heading level 1</Heading>
        <Heading level={2} className="mt-4">
          Heading level 2
        </Heading>
        <Heading level={3} className="mt-4">
          Heading level 3
        </Heading>
        <Heading level={4} className="mt-4">
          Heading level 4
        </Heading>
        <Text className="mt-4">Body text.</Text>
        <Text variant="muted">Muted text.</Text>
        <Text variant="mono-meta">Mono meta text.</Text>
      </Section>

      <Section id="shape" eyebrow="03 — Tokens" title="Radius & shadow">
        <div className="flex flex-wrap gap-6">
          <div className="flex h-20 w-32 items-center justify-center rounded-sm border border-line-strong bg-surface font-mono text-sm">
            radius-sm
          </div>
          <div className="flex h-20 w-32 items-center justify-center rounded-md border border-line-strong bg-surface font-mono text-sm">
            radius-md
          </div>
          <div className="flex h-20 w-32 items-center justify-center rounded-md bg-surface font-mono text-sm shadow-sm">
            shadow-sm
          </div>
        </div>
      </Section>

      <Section id="buttons" eyebrow="04 — Components" title="Buttons & links">
        <Row
          label="Primary"
          hint="default / hover / active / disabled / loading"
        >
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
        </Row>
        <Rule />
        <Row label="Secondary">
          <Button variant="secondary">Default</Button>
          <Button variant="secondary" disabled>
            Disabled
          </Button>
        </Row>
        <Rule />
        <Row label="Ghost">
          <Button variant="ghost">Default</Button>
          <Button variant="ghost" disabled>
            Disabled
          </Button>
        </Row>
        <Rule />
        <Row label="As link" hint="href renders a Next Link">
          <Button href="/design">View Projects</Button>
        </Row>
        <Rule />
        <Row label="LinkArrow" hint="internal and external">
          <LinkArrow href="/design">Internal link</LinkArrow>
          <LinkArrow href="https://github.com" external>
            External link
          </LinkArrow>
        </Row>
      </Section>

      <Section id="tags" eyebrow="05 — Components" title="Tags, rules, cards">
        <Row label="Tag">
          <Tag>Python</Tag>
          <Tag>LangGraph</Tag>
          <Tag>RAG</Tag>
        </Row>
        <Rule />
        <Row label="Card" hint="use sparingly">
          <Card className="w-full max-w-sm">
            <Heading level={3}>Card title</Heading>
            <Text variant="muted" className="mt-2">
              Bordered surface, no shadow.
            </Text>
          </Card>
        </Row>
      </Section>

      <Section id="forms" eyebrow="06 — Components" title="Form primitives">
        <Container className="max-w-xl px-0 sm:px-0">
          <div className="space-y-6">
            <div>
              <Label htmlFor="demo-name">Name (default)</Label>
              <Input id="demo-name" placeholder="Ada Lovelace" />
            </div>
            <div>
              <Label htmlFor="demo-disabled">Disabled</Label>
              <Input id="demo-disabled" disabled placeholder="Not editable" />
            </div>
            <div>
              <Label htmlFor="demo-invalid">Email (invalid)</Label>
              <Input
                id="demo-invalid"
                defaultValue="not-an-email"
                aria-invalid="true"
                aria-describedby="demo-invalid-error"
              />
              <FieldError id="demo-invalid-error">
                Enter a valid email address.
              </FieldError>
            </div>
            <div>
              <Label htmlFor="demo-message">Message</Label>
              <Textarea id="demo-message" placeholder="Say hello" />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}

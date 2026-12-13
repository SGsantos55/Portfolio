import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { site } from "@/data/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="reveal py-16 md:py-24"
    >
      <Container>
        <div className="grid gap-8 md:grid-cols-3">
          <Heading level={2} id="about-heading" className="md:col-span-1">
            About
          </Heading>
          <div className="flex flex-col gap-6 md:col-span-2">
            {site.about.paragraphs.map((paragraph) => (
              <Text key={paragraph} className="max-w-prose">
                {paragraph}
              </Text>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

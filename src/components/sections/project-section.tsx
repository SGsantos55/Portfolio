import { Heading } from "@/components/ui/heading";
import { Rule } from "@/components/ui/rule";

export function ProjectSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Rule />
      <section aria-labelledby={`${id}-heading`} className="py-8">
        <Heading
          level={2}
          size="2xl"
          display={false}
          id={`${id}-heading`}
          className="mb-4"
        >
          {title}
        </Heading>
        {children}
      </section>
    </>
  );
}

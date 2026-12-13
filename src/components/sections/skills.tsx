import { Rule } from "@/components/ui/rule";
import { Section } from "@/components/ui/section";
import { skills } from "@/data/skills";

export function Skills() {
  const categories = skills
    .map((c) => ({ ...c, items: c.items.filter((s) => s.verified) }))
    .filter((c) => c.items.length > 0);

  if (categories.length === 0) return null;

  return (
    <Section id="skills" title="Technical Skills">
      <Rule />
      <dl>
        {categories.map((c) => (
          <div key={c.category}>
            <div className="grid gap-3 py-5 md:grid-cols-3 md:gap-8 md:py-6">
              <dt className="font-mono text-sm text-ink-muted uppercase md:pt-1.5">
                {c.category}
              </dt>
              <dd className="md:col-span-2">
                <ul className="flex flex-wrap gap-2">
                  {c.items.map((s) => (
                    <li
                      key={s.name}
                      className="rounded-sm bg-surface px-3 py-1.5 text-sm text-ink"
                    >
                      {s.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <Rule />
          </div>
        ))}
      </dl>
    </Section>
  );
}

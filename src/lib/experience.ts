import { experience, type ExperienceEntry } from "@/data/experience";
import { formatDate } from "@/lib/dates";

export function getPublishedExperience(): ExperienceEntry[] {
  return experience.filter((e) => e.published);
}

export type Period =
  | { text: string }
  | { startLabel: string; endLabel: string; start: string; end: string | null };

export function formatPeriod(e: ExperienceEntry): Period | null {
  if (e.start && e.end) {
    return {
      startLabel: formatDate(e.start),
      endLabel: e.end === "present" ? "Present" : formatDate(e.end),
      start: e.start,
      end: e.end === "present" ? null : e.end,
    };
  }
  return e.period ? { text: e.period } : null;
}

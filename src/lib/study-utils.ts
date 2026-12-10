import type { StudyChapter } from "@/data/accounting-types";

/**
 * Checks whether any study note item (format, rule, theory, comparison pair, or solved practical)
 * matches the normalized user search query across all visible fields.
 */
export function matchesStudyItem(item: unknown, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  return JSON.stringify(item).toLocaleLowerCase().includes(normalizedQuery);
}

/** Counts total Accounting Formats inside a chapter. */
export function countFormats(chapter: Pick<StudyChapter, "views">): number {
  return chapter.views
    .filter((v) => v.kind === "formats")
    .reduce((sum, v) => sum + v.items.length, 0);
}

/** Counts total Practical Rules & Working Shortcuts inside a chapter. */
export function countRules(chapter: Pick<StudyChapter, "views">): number {
  return chapter.views
    .filter((v) => v.kind === "rules")
    .reduce((sum, v) => sum + v.items.length, 0);
}

/** Counts total Theory concepts inside a chapter. */
export function countTheory(chapter: Pick<StudyChapter, "views">): number {
  return chapter.views
    .filter((v) => v.kind === "theory")
    .reduce((sum, v) => sum + v.items.length, 0);
}

/** Counts total Farak Samjho comparison pairs inside a chapter. */
export function countPairs(chapter: Pick<StudyChapter, "views">): number {
  return chapter.views
    .filter((v) => v.kind === "pairs")
    .reduce((sum, v) => sum + v.items.length, 0);
}

/** Counts total Solved Practical Problems & Concept Checks inside a chapter. */
export function countExamples(chapter: Pick<StudyChapter, "views">): number {
  return chapter.views
    .filter((v) => v.kind === "examples")
    .reduce((sum, v) => sum + v.items.length, 0);
}

import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from "@/data/types";

export const ALL_CATEGORIES = "All";

export type CategoryFilter = ProjectCategory | typeof ALL_CATEGORIES;

/** Returns the first four-digit year in a label such as "2022-2023", or 0 when none is found. */
export function getProjectStartYear(year: string): number {
  const match = /\d{4}/.exec(year);
  return match ? Number.parseInt(match[0], 10) : 0;
}

/** Sorts projects newest first without mutating the input; ties keep their original order. */
export function sortProjectsByYearDesc(items: readonly Project[]): Project[] {
  return [...items].sort(
    (projectA, projectB) => getProjectStartYear(projectB.year) - getProjectStartYear(projectA.year),
  );
}

/** Showcase order: featured projects first, then everything else; each group newest first. */
export function sortProjectsForShowcase(items: readonly Project[]): Project[] {
  const byYear = sortProjectsByYearDesc(items);
  return [...byYear.filter((project) => project.isFeatured), ...byYear.filter((project) => !project.isFeatured)];
}

/** Keeps only projects in the given category; "All" returns every project. */
export function filterProjectsByCategory(items: readonly Project[], category: CategoryFilter): Project[] {
  return category === ALL_CATEGORIES ? [...items] : items.filter((project) => project.category === category);
}

/** Lists the categories that have projects, in the canonical order, with how many projects each has. */
export function countProjectsByCategory(items: readonly Project[]): { category: CategoryFilter; count: number }[] {
  const counts = PROJECT_CATEGORIES.map((category) => ({
    category,
    count: items.filter((project) => project.category === category).length,
  })).filter(({ count }) => count > 0);

  return [{ category: ALL_CATEGORIES, count: items.length }, ...counts];
}

/** Removes duplicates case- and whitespace-insensitively ("TailwindCSS" equals "Tailwind CSS"), keeping the first spelling. */
export function uniqueLabels(labels: readonly string[]): string[] {
  const seen = new Set<string>();
  return labels.filter((label) => {
    const key = label.toLowerCase().replaceAll(/\s+/g, "");
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

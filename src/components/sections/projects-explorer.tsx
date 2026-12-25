"use client";

import { useState } from "react";
import type { Project } from "@/data/types";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { ALL_CATEGORIES, countProjectsByCategory, filterProjectsByCategory, type CategoryFilter } from "@/lib/projects";

type ProjectsExplorerProps = Readonly<{ items: Project[]; priorityCount?: number }>;

const LIST_ID = "projects-full-list";

/** Full project list with category filter chips. */
export function ProjectsExplorer({ items, priorityCount = 0 }: ProjectsExplorerProps) {
    const [activeCategory, setActiveCategory] = useState<CategoryFilter>(ALL_CATEGORIES);
    const visibleProjects = filterProjectsByCategory(items, activeCategory);

    return (
        <>
            <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
                {countProjectsByCategory(items).map(({ category, count }) => {
                    const isActive = category === activeCategory;

                    return (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={isActive}
                            aria-controls={LIST_ID}
                            onClick={() => setActiveCategory(category)}
                            className={`mono inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs transition-colors ${
                                isActive
                                    ? "border-accent bg-accent/15 text-accent"
                                    : "border-border text-text-secondary hover:border-accent/60 hover:text-text-primary"
                            }`}
                        >
                            {category}
                            <span className={isActive ? "text-accent/80" : "text-muted"}>{count}</span>
                        </button>
                    );
                })}
            </div>
            <p className="sr-only" aria-live="polite">
                {`Showing ${visibleProjects.length} projects`}
            </p>
            <ProjectsGrid items={visibleProjects} listId={LIST_ID} twoColumn priorityCount={priorityCount} />
        </>
    );
}

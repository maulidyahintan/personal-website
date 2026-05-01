"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { projects } from "@/data/projects";

const DEFAULT_VISIBLE_PROJECTS = 3;
const SHOW_MORE_STEP = 3;

export function ProjectsSection() {
  const [visibleCount, setVisibleCount] = useState(DEFAULT_VISIBLE_PROJECTS);

  const sortedProjects = useMemo(
    () =>
      [...projects].sort(
        (projectA, projectB) => Number.parseInt(projectB.year, 10) - Number.parseInt(projectA.year, 10),
      ),
    [],
  );

  const visibleProjects = sortedProjects.slice(0, visibleCount);
  const canShowMore = visibleCount < sortedProjects.length;

  return (
    <section id="projects" className="px-8 md:px-16 py-20 border-t border-border">
      <div className="max-w-4xl">
        <h2 className="display-title text-4xl md:text-5xl font-bold mb-12">Projects</h2>
        <ProjectsGrid items={visibleProjects} listId="projects-list" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {canShowMore ? (
            <button
              type="button"
              onClick={() => {
                setVisibleCount((previousState) => Math.min(previousState + SHOW_MORE_STEP, sortedProjects.length));
              }}
              className="mono border border-border px-5 py-2 text-xs uppercase tracking-wider text-text-secondary transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-controls="projects-list"
            >
              Show more
            </button>
          ) : null}
          <Link
            href="/projects"
          >
            <button className="mono border border-border px-5 py-2 text-xs uppercase tracking-wider text-text-secondary transition-colors duration-300 hover:border-accent hover:text-accent">
              Show all projects
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

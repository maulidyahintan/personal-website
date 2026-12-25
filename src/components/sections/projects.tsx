"use client";

import Link from "next/link";
import { useState } from "react";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OUTLINE_BUTTON_CLASS_NAME } from "@/components/ui/buttonStyles";
import { ArrowUpRightIcon } from "@/components/icons/ArrowUpRightIcon";
import { projects } from "@/data/projects";
import { sortProjectsForShowcase } from "@/lib/projects";

const DEFAULT_VISIBLE_PROJECTS = 3;
const SHOW_MORE_STEP = 3;
const SORTED_PROJECTS = sortProjectsForShowcase(projects);

export function ProjectsSection() {
  const [visibleCount, setVisibleCount] = useState(DEFAULT_VISIBLE_PROJECTS);

  const visibleProjects = SORTED_PROJECTS.slice(0, visibleCount);
  const canShowMore = visibleCount < SORTED_PROJECTS.length;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-4 border-t border-border py-12 lg:py-20">
      <SectionHeading id="projects-heading">Projects</SectionHeading>
      <ProjectsGrid items={visibleProjects} listId="projects-list" />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {canShowMore ? (
          <button
            type="button"
            onClick={() => {
              setVisibleCount((count) => Math.min(count + SHOW_MORE_STEP, SORTED_PROJECTS.length));
            }}
            className={OUTLINE_BUTTON_CLASS_NAME}
            aria-controls="projects-list"
          >
            Show more
          </button>
        ) : null}
        <Link href="/projects" className={OUTLINE_BUTTON_CLASS_NAME}>
          Show all projects
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";

const DEFAULT_VISIBLE_PROJECTS = 5;

export function ProjectsSection() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }
    };

    globalThis.addEventListener("keydown", onKeyDown);

    return () => {
      globalThis.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const sortedProjects = useMemo(
    () =>
      [...projects].sort(
        (projectA, projectB) => Number.parseInt(projectB.year, 10) - Number.parseInt(projectA.year, 10),
      ),
    [],
  );

  const visibleProjects = showAllProjects
    ? sortedProjects
    : sortedProjects.slice(0, DEFAULT_VISIBLE_PROJECTS);

  return (
    <section id="projects" className="px-8 md:px-16 py-20 border-t border-border">
      <div className="max-w-4xl">
        <h2 className="display-title text-4xl md:text-5xl font-bold mb-12">Projects</h2>
        <div id="projects-list" className="group/grid grid grid-cols-1 gap-8">
          {visibleProjects.map((project) => (
            <div
              key={project.name}
              className="group p-6 gap-4 flex flex-col border border-border rounded-lg overflow-hidden hover:border-accent transition-all duration-300 group-has-[*:hover]/grid:opacity-40 hover:opacity-100! w-full"
            ><div className="flex gap-4">
                {/* Project image */}
                {project.image ? (
                  <button
                    type="button"
                    onClick={() => setActiveImage({ src: project.image!, alt: project.name })}
                    aria-label={`Preview image for ${project.name}`}
                    className="shrink-0 border-r border-white overflow-hidden cursor-zoom-in"
                    style={{ width: 200, height: 112 }}
                  >
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={200}
                      height={112}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                ) : null}
                <div className="flex-1 min-w-0">
                  <div className="flex w-full justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold flex-1 pr-4">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={project.name}
                          className="inline-flex items-center gap-2"
                        >
                          <span className="group-hover:text-accent">{project.name}</span>
                          <span
                            aria-hidden="true"
                            className="ml-2 inline-flex text-text-secondary transition-all duration-300 group-hover:text-accent group-hover:-translate-y-1 group-hover:scale-125"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-4 w-4"
                            >
                              <path d="M7 17L17 7" />
                              <path d="M8 7h9v9" />
                            </svg>
                          </span>
                        </a>
                      ) : <span className="group-hover:text-accent">{project.name}</span>}
                    </h3>
                    <span className="mono text-text-secondary text-sm">{project.year}</span>
                  </div>
                  <p className="text-text-secondary mb-4">{project.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="mono text-xs text-text-secondary border border-border px-3 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllProjects((previousState) => !previousState)}
            className="mono border border-border px-5 py-2 text-xs uppercase tracking-wider text-text-secondary transition-colors duration-300 hover:border-accent hover:text-accent"
            aria-expanded={showAllProjects}
            aria-controls="projects-list"
          >
            {showAllProjects ? "Show less projects" : "Show all projects"}
          </button>
        </div>
      </div>
      {activeImage ? (
        <dialog open className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center bg-black/80 p-4">
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-default"
            onClick={() => setActiveImage(null)}
            aria-label="Close image preview"
          />
          <div className="relative z-10 flex w-full max-w-4xl flex-col max-h-[85vh] overflow-y-auto rounded-lg border border-border bg-background">
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              className="sticky right-3 top-3 z-20 self-end rounded border border-border bg-background/80 px-2 py-1 text-xs text-text-secondary transition-colors hover:border-accent hover:text-accent"
              aria-label="Close image preview"
            >
              Close
            </button>
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={1600}
              height={900}
              className="h-auto w-full object-contain"
            />
          </div>
        </dialog>
      ) : null}
    </section>
  );
}

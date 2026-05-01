"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/types";

type ProjectsGridProps = {
    items: Project[];
    listId?: string;
    twoColumn?: boolean;
};

export function ProjectsGrid({ items, listId, twoColumn = false }: Readonly<ProjectsGridProps>) {
    const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);
    const [canHover, setCanHover] = useState(false);

    useEffect(() => {
        const mediaQuery = globalThis.matchMedia("(hover: hover) and (pointer: fine)");

        const updateHoverCapability = () => {
            setCanHover(mediaQuery.matches);
        };

        updateHoverCapability();
        mediaQuery.addEventListener("change", updateHoverCapability);

        return () => {
            mediaQuery.removeEventListener("change", updateHoverCapability);
        };
    }, []);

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

    return (
        <>
            <div
                id={listId}
                className={`grid grid-cols-1 gap-5 md:gap-8 ${twoColumn ? "xl:grid-cols-2" : ""} ${canHover ? "group/grid" : ""}`}
            >
                {items.map((project) => (
                    <div
                        key={project.name}
                        className={`group w-full rounded-lg border border-border p-4 sm:p-5 md:p-6 transition-all duration-300 ${canHover ? "hover:border-accent group-has-[*:hover]/grid:opacity-40 hover:opacity-100!" : ""}`}
                    >
                        <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                            {project.image ? (
                                <button
                                    type="button"
                                    onClick={() => setActiveImage({ src: project.image!, alt: project.name })}
                                    aria-label={`Preview image for ${project.name}`}
                                    className="h-44 w-full overflow-hidden rounded border border-white/40 sm:h-32 sm:w-55 sm:shrink-0 sm:border-r sm:border-white sm:border-t-0 md:h-34 md:w-60"
                                >
                                    <Image
                                        src={project.image}
                                        alt={project.name}
                                        width={240}
                                        height={136}
                                        className={`h-full w-full object-cover object-top transition-transform duration-500 ${canHover ? "group-hover:scale-105" : ""}`}
                                    />
                                </button>
                            ) : null}
                            <div className="min-w-0 flex-1">
                                <div className="mb-4 flex w-full items-start justify-between">
                                    <h3 className="flex-1 pr-4 text-xl font-semibold">
                                        {project.link ? (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={project.name}
                                                className="inline-flex items-center gap-2"
                                            >
                                                <span className={canHover ? "group-hover:text-accent" : ""}>{project.name}</span>
                                                <span
                                                    aria-hidden="true"
                                                    className={`ml-2 inline-flex text-text-secondary transition-all duration-300 ${canHover ? "group-hover:-translate-y-1 group-hover:scale-125 group-hover:text-accent" : ""}`}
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
                                        ) : (
                                            <span className={canHover ? "group-hover:text-accent" : ""}>{project.name}</span>
                                        )}
                                    </h3>
                                    <span className="mono text-sm text-text-secondary">{project.year}</span>
                                </div>
                                <p className="mb-4 text-text-secondary">{project.description}</p>
                            </div>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                                <span
                                    key={tech}
                                    className="mono rounded border border-border px-3 py-1 text-xs text-text-secondary"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {activeImage ? (
                <dialog open className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center bg-black/80 p-4">
                    <button
                        type="button"
                        className="absolute inset-0 h-full w-full cursor-default"
                        onClick={() => setActiveImage(null)}
                        aria-label="Close image preview"
                    />
                    <div className="relative z-10 flex max-h-[85vh] w-full max-w-4xl flex-col overflow-y-auto rounded-lg border border-border bg-background">
                        <button
                            type="button"
                            onClick={() => setActiveImage(null)}
                            className={`sticky right-3 top-3 z-20 self-end rounded border border-border bg-background/80 px-2 py-1 text-xs text-text-secondary transition-colors ${canHover ? "hover:border-accent hover:text-accent" : ""}`}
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
        </>
    );
}

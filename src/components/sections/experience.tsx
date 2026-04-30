"use client";

import { useMemo, useState } from "react";
import { experiences } from "@/data/experiences";

const DEFAULT_VISIBLE_EXPERIENCES = 2;

export function ExperienceSection() {
    const [showAllExperiences, setShowAllExperiences] = useState(false);

    const visibleExperiences = useMemo(
        () => (showAllExperiences ? experiences : experiences.slice(0, DEFAULT_VISIBLE_EXPERIENCES)),
        [showAllExperiences],
    );

    return (
        <section id="experience" className="px-8 md:px-16 py-20">
            <div className="max-w-4xl">
                <h2 className="display-title text-4xl md:text-5xl font-bold mb-12">Experience</h2>
                <div id="experiences-list" className="group/experience space-y-12">
                    {visibleExperiences.map((exp) => (
                        <a key={exp.href}
                            href={exp.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={exp.href} className="group border-l border-accent p-4 cursor-pointer hover:bg-gray-900 transition-all duration-300 group-has-[*:hover]/experience:opacity-40 hover:opacity-100!">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                                <div>
                                    <h3 className="text-2xl font-semibold flex items-center gap-2">
                                        <span>{exp.role}</span>
                                        <span
                                            aria-hidden="true"
                                            className="inline-flex text-text-secondary transition-all duration-300 group-hover:text-accent group-hover:-translate-y-1 group-hover:scale-125"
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
                                    </h3>
                                    <p className="text-text-primary text-sm mt-1">{exp.company}</p>
                                </div>
                                <span className="mono text-text-secondary text-sm whitespace-nowrap">{exp.period}</span>
                            </div>
                            <p className="text-text-secondary mb-4">{exp.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {exp.tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="mono text-xs text-text-secondary border border-border px-3 py-1 rounded"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </a>
                    ))}
                </div>
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setShowAllExperiences((previousState) => !previousState)}
                        className="mono border border-border px-5 py-2 text-xs uppercase tracking-wider text-text-secondary transition-colors duration-300 hover:border-accent hover:text-accent"
                        aria-expanded={showAllExperiences}
                        aria-controls="experiences-list"
                    >
                        {showAllExperiences ? "Show less experiences" : "Show all experiences"}
                    </button>
                </div>
            </div>
        </section>
    );
}

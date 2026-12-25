"use client";

import { useState } from "react";
import { experiences } from "@/data/experiences";
import type { Experience } from "@/data/types";
import { ArrowUpRightIcon } from "@/components/icons/ArrowUpRightIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechList } from "@/components/ui/TechList";
import { OUTLINE_BUTTON_CLASS_NAME } from "@/components/ui/buttonStyles";
import { BADGE_CLASS_NAME, CARD_CORE_TECH_COUNT, INTERACTIVE_CARD_CLASS_NAME, TECH_STACK_LABEL_CLASS_NAME } from "@/components/ui/cardStyles";

const DEFAULT_VISIBLE_EXPERIENCES = 2;

function ExperienceTitle({ experience }: Readonly<{ experience: Experience }>) {
    if (!experience.href) {
        return <span className="group-hover:text-accent">{experience.role}</span>;
    }

    return (
        <a
            href={experience.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-2 group-hover:text-accent"
        >
            {/* Stretches the link over the whole card while keeping a concise accessible name. */}
            <span aria-hidden="true" className="absolute inset-0 rounded-xl" />
            <span>{experience.role}</span>
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </a>
    );
}

export function ExperienceSection() {
    const [showAllExperiences, setShowAllExperiences] = useState(false);
    const hasHiddenExperiences = experiences.length > DEFAULT_VISIBLE_EXPERIENCES;

    return (
        <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-4 py-12 lg:py-20">
            <SectionHeading id="experience-heading">Experience</SectionHeading>
            {/* Every entry is rendered (hidden ones via CSS) so search engines can index the full history. */}
            <ol id="experiences-list" className="space-y-4">
                {experiences.map((experience, index) => (
                    <li
                        key={`${experience.role}-${experience.period}`}
                        hidden={!showAllExperiences && index >= DEFAULT_VISIBLE_EXPERIENCES}
                        className={`relative ${INTERACTIVE_CARD_CLASS_NAME}`}
                    >
                        <div className="mono mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                            <span className="text-accent">{experience.period}</span>
                            {experience.employmentType ? <span className={BADGE_CLASS_NAME}>{experience.employmentType}</span> : null}
                        </div>
                        <h3 className="text-lg font-semibold leading-snug sm:text-xl">
                            <ExperienceTitle experience={experience} />
                        </h3>
                        <p className="mt-1 text-sm text-text-primary/80">{experience.company}</p>
                        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">{experience.description}</p>
                        <div className="mt-5">
                            <p className={TECH_STACK_LABEL_CLASS_NAME}>Tech stack</p>
                            <TechList items={experience.tech} label={`Tech stack at ${experience.company}`} coreCount={CARD_CORE_TECH_COUNT} />
                        </div>
                    </li>
                ))}
            </ol>
            {hasHiddenExperiences ? (
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setShowAllExperiences((isShowingAll) => !isShowingAll)}
                        className={OUTLINE_BUTTON_CLASS_NAME}
                        aria-expanded={showAllExperiences}
                        aria-controls="experiences-list"
                    >
                        {showAllExperiences ? "Show less experiences" : "Show all experiences"}
                    </button>
                </div>
            ) : null}
        </section>
    );
}

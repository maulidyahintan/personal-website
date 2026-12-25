import Image from "next/image";
import type { Project } from "@/data/types";
import { ArrowUpRightIcon } from "@/components/icons/ArrowUpRightIcon";
import { TechList } from "@/components/ui/TechList";
import { BADGE_CLASS_NAME, CARD_CORE_TECH_COUNT, TECH_STACK_LABEL_CLASS_NAME } from "@/components/ui/cardStyles";


type ProjectCardProps = Readonly<{
    project: Project;
    isPriority: boolean;
    /** Image above the text (for multi-column grids) instead of beside it. */
    isStacked?: boolean;
    onPreviewImage: (image: { src: string; alt: string }) => void;
}>;

function ProjectTitle({ project }: Readonly<{ project: Project }>) {
    const primaryLink = project.links?.[0];

    if (!primaryLink) {
        return <span>{project.name}</span>;
    }

    return (
        <a
            href={primaryLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-2 hover:text-accent can-hover:group-hover:text-accent"
        >
            <span>{project.name}</span>
            <span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-300 can-hover:group-hover:-translate-y-0.5 can-hover:group-hover:translate-x-0.5 can-hover:group-hover:text-accent" />
        </a>
    );
}

const LINK_PILL_CLASS_NAME =
    "mono inline-flex min-h-8 items-center gap-1.5 rounded-full border border-accent/60 bg-black/80 px-3 text-xs font-medium text-white shadow-lg shadow-black/40 backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-black";

function ProjectLinks({ project, className = "" }: Readonly<{ project: Project; className?: string }>) {
    if (!project.links?.length) {
        return null;
    }

    return (
        <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={`Links for ${project.name}`}>
            {project.links.map((link) => (
                <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK_PILL_CLASS_NAME}>
                        {link.label}
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        <span className="sr-only">(opens in a new tab)</span>
                    </a>
                </li>
            ))}
        </ul>
    );
}

const STACKED_IMAGE_CLASS_NAME = "aspect-video w-full";
const SIDE_IMAGE_CLASS_NAME = "aspect-video w-full sm:aspect-auto sm:h-32 sm:w-52 md:h-34 md:w-60";
const STACKED_IMAGE_SIZES = "(min-width: 1280px) 560px, (min-width: 768px) 90vw, 100vw";
const SIDE_IMAGE_SIZES = "(min-width: 768px) 240px, (min-width: 640px) 208px, 100vw";

export function ProjectCard({ project, isPriority, isStacked = false, onPreviewImage }: ProjectCardProps) {
    return (
        <article className="flex h-full flex-col">
            <div className={`flex flex-col gap-4 ${isStacked ? "" : "sm:flex-row sm:gap-5"}`}>
                {project.image ? (
                    <div className={`relative shrink-0 ${isStacked ? STACKED_IMAGE_CLASS_NAME : SIDE_IMAGE_CLASS_NAME}`}>
                        <button
                            type="button"
                            onClick={() => onPreviewImage({ src: project.image!, alt: project.name })}
                            aria-label={`Preview screenshot of ${project.name}`}
                            className="relative block h-full w-full overflow-hidden rounded-lg border border-white/15 bg-white/5"
                        >
                            <Image
                                src={project.image}
                                alt={`Screenshot of ${project.name}`}
                                fill
                                sizes={isStacked ? STACKED_IMAGE_SIZES : SIDE_IMAGE_SIZES}
                                priority={isPriority}
                                className="object-cover object-top transition-transform duration-500 can-hover:group-hover:scale-105"
                            />
                        </button>
                        {/* Sits on top of the screenshot (outside the button) so the links are seen first. */}
                        <ProjectLinks project={project} className="absolute right-2 top-2 justify-end" />
                    </div>
                ) : null}

                <div className="min-w-0 flex-1">
                    <div className="mono mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span className="text-accent">{project.category}</span>
                        {project.isFeatured ? (
                            <span className={BADGE_CLASS_NAME}>
                                Featured
                            </span>
                        ) : null}
                        <span className="ml-auto text-text-secondary">{project.year}</span>
                    </div>
                    <h3 className="text-lg font-semibold leading-snug sm:text-xl">
                        <ProjectTitle project={project} />
                    </h3>
                    {project.role ? <p className="mt-1 text-sm text-text-primary/80">{project.role}</p> : null}
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">{project.description}</p>
                    {project.image ? null : <ProjectLinks project={project} className="mt-4" />}
                </div>
            </div>

            {project.highlights?.length ? (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-text-secondary">
                    {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{highlight}</span>
                        </li>
                    ))}
                </ul>
            ) : null}

            <div className="mt-5">
                <p className={TECH_STACK_LABEL_CLASS_NAME}>Tech stack</p>
                <TechList items={project.tech} label={`Tech stack of ${project.name}`} coreCount={CARD_CORE_TECH_COUNT} />
            </div>

        </article>
    );
}

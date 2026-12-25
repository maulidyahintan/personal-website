"use client";

import { useState } from "react";
import type { Project } from "@/data/types";
import { ProjectCard } from "@/components/sections/project-card";
import { INTERACTIVE_CARD_CLASS_NAME } from "@/components/ui/cardStyles";
import { ImagePreviewDialog, type PreviewImage } from "@/components/sections/image-preview-dialog";

type ProjectsGridProps = Readonly<{
    items: Project[];
    listId?: string;
    twoColumn?: boolean;
    /** Number of leading cards whose thumbnails load eagerly (above the fold). */
    priorityCount?: number;
}>;

export function ProjectsGrid({ items, listId, twoColumn = false, priorityCount = 0 }: ProjectsGridProps) {
    const [activeImage, setActiveImage] = useState<PreviewImage | null>(null);

    return (
        <>
            <ul id={listId} className={`grid grid-cols-1 gap-4 md:gap-6 ${twoColumn ? "xl:grid-cols-2" : ""}`}>
                {items.map((project, index) => (
                    <li
                        key={project.name}
                        className={INTERACTIVE_CARD_CLASS_NAME}
                    >
                        <ProjectCard
                            project={project}
                            isPriority={index < priorityCount}
                            isStacked={twoColumn}
                            onPreviewImage={setActiveImage}
                        />
                    </li>
                ))}
            </ul>

            <ImagePreviewDialog image={activeImage} onClose={() => setActiveImage(null)} />
        </>
    );
}

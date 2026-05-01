import Link from "next/link";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
    const sortedProjects = [...projects].sort(
        (projectA, projectB) => Number.parseInt(projectB.year, 10) - Number.parseInt(projectA.year, 10),
    );

    return (
        <main className="min-h-dvh bg-background px-8 py-16 text-text-primary md:px-16">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between gap-4">
                    <h1 className="display-title text-4xl font-bold md:text-5xl">Projects</h1>
                    <Link
                        href="/"
                        className="mono border border-border px-4 py-2 text-xs uppercase tracking-wider text-text-secondary transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                        Back to web profile
                    </Link>
                </div>

                <ProjectsGrid items={sortedProjects} listId="projects-full-list" twoColumn />
            </div>
        </main>
    );
}

import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsExplorer } from "@/components/sections/projects-explorer";
import { OUTLINE_BUTTON_CLASS_NAME } from "@/components/ui/buttonStyles";
import { projects } from "@/data/projects";
import { sortProjectsForShowcase } from "@/lib/projects";
import { SITE_CONFIG, SITE_URL } from "@/lib/site";
import { buildProjectsJsonLd } from "@/lib/structured-data";

const PAGE_DESCRIPTION = `Portfolio of ${SITE_CONFIG.name}: AI automation with the Claude Agent SDK, React Native mobile apps, Next.js web apps, admin dashboards and WordPress websites.`;
const ABOVE_THE_FOLD_PROJECTS = 2;

export const metadata: Metadata = {
  title: "Projects",
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: "/projects",
    title: `Projects | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
};

export default function ProjectsPage() {
  const sortedProjects = sortProjectsForShowcase(projects);

  return (
    <main id="content" tabIndex={-1} className="mx-auto w-full max-w-6xl px-5 py-12 outline-none sm:px-8 sm:py-16 md:px-12 lg:py-24">
      <JsonLd data={buildProjectsJsonLd(SITE_URL, sortedProjects)} />
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link href="/" className={`${OUTLINE_BUTTON_CLASS_NAME} group`}>
          <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>
          Back to web profile
        </Link>
      </nav>
      <header className="mb-10 max-w-2xl">
        <p className="mono mb-3 text-sm text-accent">{SITE_CONFIG.name}</p>
        <h1 className="display-title mb-4 text-4xl sm:text-5xl">Projects</h1>
        <p className="leading-relaxed text-text-secondary">
          {`A selection of ${sortedProjects.length} products I've built—from AI content automation and mobile apps to web platforms, admin dashboards and company websites.`}
        </p>
      </header>

      <ProjectsExplorer items={sortedProjects} priorityCount={ABOVE_THE_FOLD_PROJECTS} />
    </main>
  );
}

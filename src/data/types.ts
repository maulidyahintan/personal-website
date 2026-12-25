import type { ReactNode } from "react";

export type SocialLink = {
    href: string;
    label: string;
    icon: ReactNode;
    openInNewTab?: boolean;
    /** File name to save as; when set the link downloads the file instead of navigating. */
    download?: string;
};

export type Experience = {
    role: string;
    company: string;
    period: string;
    description: string;
    tech: string[];
    /** Company website; the card links to it when present. */
    href?: string;
    /** Shown next to the company, e.g. "Freelance". Omit for full-time roles. */
    employmentType?: string;
};

export const PROJECT_CATEGORIES = ["AI & Automation", "Mobile App", "Web App", "Website"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectLink = {
    label: string;
    href: string;
};

export type Project = {
    name: string;
    category: ProjectCategory;
    /** Who the work was for or the role held, e.g. "Frontend Developer · eDOT". */
    role?: string;
    /** One or two sentences on what the product is and the value it brings. */
    description: string;
    /** Key features or results, most important first (2–4 items read best). */
    highlights?: string[];
    /** Core stack first: the first items are emphasised in the UI. */
    tech: string[];
    year: string;
    image?: string;
    links?: ProjectLink[];
    /** Featured projects are listed first on the home page. */
    isFeatured?: boolean;
};

/** A kind of learning material offered on the Lynk page. */
export type LearningResource = {
    title: string;
    description: string;
    /** Short label next to the title, e.g. "Free". */
    badge?: string;
};

export type Article = {
    title: string;
    date: string;
    description: string;
};

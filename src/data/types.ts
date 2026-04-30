import type { ReactNode } from "react";

export type SocialLink = {
    href: string;
    label: string;
    icon: ReactNode;
    openInNewTab?: boolean;
    onClick?: () => void;
};

export type Experience = {
    role: string;
    company: string;
    period: string;
    description: string;
    tech: string[];
    href: string;
};

export type Project = {
    name: string;
    description: string;
    tech: string[];
    year: string;
    image?: string;
    href?: string;
    link?: string;
    github?: string;
};

export type Article = {
    title: string;
    date: string;
    description: string;
};

"use client";

import { useEffect, useState } from "react";
import { socialLinks } from "@/data/social-links";

const navItems = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#footer", label: "Work With Me" },
];

export function HeroSection() {
    const [activeSection, setActiveSection] = useState("about");

    const handleNavClick = (href: string) => {
        setActiveSection(href.slice(1));
    };

    useEffect(() => {
        const scrollContainer = document.getElementById("content-pane");

        if (!scrollContainer) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleEntry = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (entryA, entryB) =>
                            entryB.intersectionRect.height - entryA.intersectionRect.height ||
                            Math.abs(entryA.boundingClientRect.top) - Math.abs(entryB.boundingClientRect.top),
                    )[0];

                if (visibleEntry?.target.id) {
                    setActiveSection(visibleEntry.target.id);
                }
            },
            {
                root: scrollContainer,
                rootMargin: "-18% 0px -55% 0px",
                threshold: [0, 0.1, 0.2, 0.35, 0.5],
            },
        );

        navItems.forEach((item) => {
            const section = document.querySelector(item.href);

            if (section) {
                observer.observe(section);
            }
        });

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <header className="flex flex-1 flex-col justify-center px-8 py-12 md:px-16 lg:py-16">
            <div className="max-w-4xl">
                <p className="mono text-accent text-md mb-4">Frontend Engineer</p>
                <h1 className="display-title text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                    Maulidyah Intan
                </h1>
                <p className="text-text-secondary text-sm md:text-lg max-w-xl mb-12">Building scalable web & mobile apps with Next.js, React, TypeScript, and React Native.</p>
                <nav>
                    <ul className="flex flex-col gap-4 text-sm lg:justify-end">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.href.slice(1);

                            return (
                                <li key={item.href} className="flex items-center">
                                    <a
                                        href={item.href}
                                        onClick={() => handleNavClick(item.href)}
                                        aria-current={isActive ? "page" : undefined}
                                        className={`inline-flex! group items-center gap-3 whitespace-nowrap transition-all duration-300 ease-out ${isActive ? "text-text-primary" : "text-text-secondary/55 hover:text-text-secondary"
                                            }`}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={`block h-px bg-current transition-all duration-300 ease-out ${isActive ? "w-16 opacity-100 text-accent" : "w-8 opacity-35 group-hover:w-12 group-hover:opacity-70"
                                                }`}
                                        />
                                        <span
                                            className={`transition-colors duration-300 ease-out ${isActive ? "text-accent" : "text-text-primary group-hover:text-accent"}`}
                                        >
                                            {item.label}
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="flex flex-wrap gap-6 mt-12">
                    {socialLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.openInNewTab ? "_blank" : undefined}
                            rel={link.openInNewTab ? "noopener noreferrer" : undefined}
                            onClick={(event) => {
                                if (!link.onClick) {
                                    return;
                                }

                                event.preventDefault();
                                link.onClick();
                            }}
                            aria-label={link.label}
                            className="text-text-secondary hover:text-accent transition-colors duration-200"
                        >
                            {link.icon}
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
}

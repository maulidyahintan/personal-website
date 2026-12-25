"use client";

import { useEffect, useState } from "react";

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "learn", label: "Learn With Me" },
  { id: "footer", label: "Work With Me" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];

// The active band sits in the upper third of the viewport, so the highlight follows the reading position.
const ACTIVE_BAND_ROOT_MARGIN = "-30% 0px -60% 0px";

export function SectionNav() {
  const [activeSection, setActiveSection] = useState<SectionId>("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id as SectionId);
        }
      },
      { rootMargin: ACTIVE_BAND_ROOT_MARGIN },
    );

    for (const item of NAV_ITEMS) {
      const section = document.getElementById(item.id);
      if (section) {
        observer.observe(section);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="mt-10 lg:mt-14">
      <ul className="flex flex-col gap-1 text-sm">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                aria-current={isActive ? "location" : undefined}
                className="group inline-flex min-h-10 items-center gap-3 py-1"
              >
                <span
                  aria-hidden="true"
                  className={`block h-px transition-all duration-300 ease-out ${
                    isActive ? "w-16 bg-accent" : "w-8 bg-text-secondary/40 group-hover:w-12 group-hover:bg-text-secondary"
                  }`}
                />
                <span
                  className={`mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                    isActive ? "text-accent" : "text-text-secondary group-hover:text-text-primary"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

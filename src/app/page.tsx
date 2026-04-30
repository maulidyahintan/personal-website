"use client";

import { useEffect } from "react";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { FooterSection } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { WritingSection } from "@/components/sections/writing";

export default function Home() {
  useEffect(() => {
    const updateCursorGlow = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    globalThis.addEventListener("mousemove", updateCursorGlow);

    return () => {
      globalThis.removeEventListener("mousemove", updateCursorGlow);
    };
  }, []);

  return (
    <div className="cursor-glow min-h-dvh bg-background text-text-primary lg:h-dvh lg:overflow-hidden">
      <div className="mx-auto flex h-full w-full max-w-350 flex-col lg:flex-row">
        <aside className="w-full border-b border-border lg:h-dvh lg:w-[42%] lg:border-b-0 lg:border-r lg:overflow-hidden">
          <div className="flex h-full flex-col">
            <HeroSection />
          </div>
        </aside>

        <main id="content-pane" className="w-full lg:h-dvh lg:w-[58%] lg:overflow-y-auto">
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <WritingSection />
          <FooterSection />
        </main>
      </div>
    </div>
  );
}

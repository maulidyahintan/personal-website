import { JsonLd } from "@/components/JsonLd";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { FooterSection } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero";
import { LearnSection } from "@/components/sections/learn";
import { ProjectsSection } from "@/components/sections/projects";
import { SITE_URL } from "@/lib/site";
import { buildProfileJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-350 px-5 sm:px-8 md:px-12 lg:flex lg:justify-between lg:gap-16 lg:px-16">
      <JsonLd data={buildProfileJsonLd(SITE_URL)} />
      <HeroSection />

      <main id="content" tabIndex={-1} className="outline-none lg:w-[58%] lg:py-24">
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <LearnSection />
        <FooterSection />
      </main>
    </div>
  );
}

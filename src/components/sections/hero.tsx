import { SectionNav } from "@/components/sections/section-nav";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SITE_CONFIG } from "@/lib/site";

export function HeroSection() {
    return (
        <header className="flex flex-col justify-between pt-16 pb-6 sm:pt-20 lg:sticky lg:top-0 lg:max-h-dvh lg:min-h-dvh lg:w-[42%] lg:py-24">
            <div>
                <p className="mono mb-4 inline-flex items-center gap-2 text-sm text-accent sm:text-base">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
                    {SITE_CONFIG.jobTitle}
                </p>
                <h1 className="display-title mb-6 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
                    {SITE_CONFIG.name}
                </h1>
                <p className="max-w-md text-base leading-relaxed text-text-secondary sm:text-lg">
                    {SITE_CONFIG.shortDescription}
                </p>
                <SectionNav />
            </div>

            <SocialLinks className="mt-10 lg:mt-12" />
        </header>
    );
}

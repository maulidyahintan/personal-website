import { ArrowUpRightIcon } from "@/components/icons/ArrowUpRightIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OUTLINE_BUTTON_CLASS_NAME } from "@/components/ui/buttonStyles";
import { BADGE_CLASS_NAME } from "@/components/ui/cardStyles";
import { learningResources } from "@/data/learning-resources";
import { SITE_CONFIG } from "@/lib/site";

/** Points visitors to the ebooks, free resources and classes published on Lynk. */
export function LearnSection() {
  return (
    <section id="learn" aria-labelledby="learn-heading" className="scroll-mt-4 border-t border-border py-12 lg:py-20">
      <SectionHeading id="learn-heading">Learn With Me</SectionHeading>
      <p className="max-w-2xl leading-relaxed text-text-secondary">
        I share what I’ve learned from building real products. Buy my ebooks, download free tips and cheat sheets, or book a private class, all in one place. Most materials are in Indonesian.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {learningResources.map((resource) => (
          <li key={resource.title} className="rounded-xl border border-border bg-surface/40 p-5">
            <h3 className="flex flex-wrap items-center gap-2 font-medium text-text-primary">
              {resource.title}
              {resource.badge ? <span className={`mono ${BADGE_CLASS_NAME}`}>{resource.badge}</span> : null}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{resource.description}</p>
          </li>
        ))}
      </ul>
      <a href={SITE_CONFIG.lynkUrl} target="_blank" rel="noopener noreferrer" className={`${OUTLINE_BUTTON_CLASS_NAME} mt-8`}>
        Browse ebooks, tips & classes
        <ArrowUpRightIcon className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}

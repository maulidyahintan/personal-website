import type { LearningResource } from "@/data/types";

/** Keep in sync with the products published on the Lynk page (SITE_CONFIG.lynkUrl). */
export const learningResources: LearningResource[] = [
  {
    title: "Ebooks & Templates",
    description:
      "Practical ebooks, checklists and ready-to-use Next.js templates on frontend development, vibe coding and AI agents.",
  },
  {
    title: "Tips & Cheat Sheets",
    badge: "Free",
    description:
      "Downloadable guides covering AI prompts, Git and GitHub commands, and React and Next.js interview questions.",
  },
  {
    title: "1-on-1 Coding Classes",
    description: "Private online classes and mentoring tailored to your goals, with ongoing support on Discord.",
  },
];

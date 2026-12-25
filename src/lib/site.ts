const PRODUCTION_SITE_URL = "https://maulidyahintan.dev";

/**
 * Resolves the public origin used for canonical URLs, sitemap and Open Graph tags.
 * NEXT_PUBLIC_SITE_URL overrides it; on Vercel the production domain is used next, and the
 * public domain is the final fallback so canonical URLs never point at localhost.
 */
export function resolveSiteUrl(env: Record<string, string | undefined> = process.env): string {
  const explicitUrl = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) {
    return explicitUrl.replace(/\/+$/, "");
  }

  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) {
    return `https://${vercelHost}`;
  }

  return PRODUCTION_SITE_URL;
}

export const SITE_URL = resolveSiteUrl();

export const SITE_CONFIG = {
  name: "Maulidyah Intan",
  jobTitle: "Software Engineer & AI Engineer",
  title: "Maulidyah Intan — Software Engineer & AI Engineer (Next.js, React, TypeScript)",
  shortDescription: "Building scalable web & mobile apps with Next.js, React, TypeScript, and React Native.",
  description:
    "Maulidyah Intan is a Software Engineer and AI Engineer in Indonesia with 5+ years of experience building scalable web and mobile apps with Next.js, React, TypeScript, and React Native, plus AI agents that automate content end to end. Explore projects, work experience, and download the CV.",
  locale: "en_US",
  country: "Indonesia",
  email: "maulyintan88@gmail.com",
  githubUrl: "https://github.com/maulidyahintan/",
  linkedInUrl: "https://www.linkedin.com/in/maulidyahintan/",
  lynkUrl: "https://lynk.id/maulidyahintan",
  keywords: [
    "Maulidyah Intan",
    "Software Engineer",
    "AI Engineer",
    "Frontend Engineer",
    "Frontend Developer",
    "Frontend Developer Indonesia",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "React Native Developer",
    "Web Developer Portfolio",
    "UI Engineer",
    "AI Automation Developer",
    "Claude Agent SDK",
    "WordPress Developer Bali",
    "Web Accessibility",
  ],
  skills: ["Next.js", "React", "TypeScript", "JavaScript", "React Native", "Expo", "Tailwind CSS", "AI Agents", "Claude Agent SDK", "WordPress", "Web Accessibility", "UI/UX"],
} as const;

import { EmailIcon } from "@/components/icons/EmailIcon";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { TwitterIcon } from "@/components/icons/TwitterIcon";
import type { SocialLink } from "@/data/types";

export const socialLinks: SocialLink[] = [
  { href: "https://github.com", label: "GitHub", icon: <GitHubIcon /> },
  { href: "https://linkedin.com", label: "LinkedIn", icon: <LinkedInIcon /> },
  { href: "https://twitter.com", label: "Twitter", icon: <TwitterIcon /> },
  { href: "mailto:hello@example.com", label: "Email", icon: <EmailIcon /> },
];

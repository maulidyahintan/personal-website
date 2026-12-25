import { EmailIcon } from "@/components/icons/EmailIcon";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { DownloadIcon } from "@/components/icons/DownloadIcon";
import { CV_FILE_NAME, CV_FILE_PATH } from "@/lib/download-cv";
import { SITE_CONFIG } from "@/lib/site";
import type { SocialLink } from "@/data/types";

export const socialLinks: SocialLink[] = [
  { href: SITE_CONFIG.githubUrl, label: "GitHub", icon: <GitHubIcon />, openInNewTab: true },
  { href: SITE_CONFIG.linkedInUrl, label: "LinkedIn", icon: <LinkedInIcon />, openInNewTab: true },
  { href: `mailto:${SITE_CONFIG.email}`, label: "Email", icon: <EmailIcon /> },
  { href: CV_FILE_PATH, label: "Download CV", icon: <DownloadIcon />, download: CV_FILE_NAME },
];

import { EmailIcon } from "@/components/icons/EmailIcon";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { DownloadIcon } from "@/components/icons/DownloadIcon";
import { CV_FILE_PATH, downloadCV } from "@/lib/download-cv";
import type { SocialLink } from "@/data/types";

export const socialLinks: SocialLink[] = [
  { href: "https://github.com/maulidyahintan/", label: "GitHub", icon: <GitHubIcon />, openInNewTab: true },
  { href: "https://www.linkedin.com/in/maulidyahintan/", label: "LinkedIn", icon: <LinkedInIcon />, openInNewTab: true },
  { href: "mailto:maulyintan88@gmail.com", label: "Email", icon: <EmailIcon />, openInNewTab: true },
  {
    href: CV_FILE_PATH,
    label: "Download CV",
    icon: <DownloadIcon />,
    onClick: downloadCV,
    openInNewTab: false,
  },
];

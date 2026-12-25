import { socialLinks } from "@/data/social-links";

type SocialLinksProps = Readonly<{ showLabels?: boolean; className?: string }>;

export function SocialLinks({ showLabels = false, className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target={link.openInNewTab ? "_blank" : undefined}
            rel={link.openInNewTab ? "noopener noreferrer" : undefined}
            download={link.download}
            aria-label={showLabels ? undefined : link.label}
            title={showLabels ? undefined : link.label}
            className="inline-flex min-h-11 items-center gap-2 text-sm text-text-secondary transition-colors duration-200 hover:text-accent"
          >
            {link.icon}
            {showLabels ? <span>{link.label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

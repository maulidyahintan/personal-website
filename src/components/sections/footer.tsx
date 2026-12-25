import { SocialLinks } from "@/components/ui/SocialLinks";
import { SITE_CONFIG } from "@/lib/site";

export function FooterSection() {
  return (
    <footer id="footer" aria-labelledby="footer-heading" className="scroll-mt-4 border-t border-border py-16 lg:py-20">
      <div className="max-w-2xl">
        <h2 id="footer-heading" className="display-title mb-4 text-2xl sm:text-3xl">
          Let&apos;s build something great together.
        </h2>
        <p className="leading-relaxed text-text-secondary">
          I’m always open to new opportunities, collaborations, and meaningful projects. Whether you’re looking to build a product, improve an existing one, or explore new ideas, I’d love to hear from you.
        </p>
        <SocialLinks showLabels className="mt-6" />
      </div>
      <p className="mono mt-12 text-xs text-muted">
        © {SITE_CONFIG.name}. 2026.
      </p>
    </footer>
  );
}

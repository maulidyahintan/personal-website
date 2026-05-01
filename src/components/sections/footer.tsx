import { socialLinks } from "@/data/social-links";

export function FooterSection() {
  return (
    <footer id="footer" className="px-8 md:px-16 py-20 border-t border-border">
      <div className="max-w-4xl">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Let&apos;s build something great together.</h3>
            <p className="text-text-secondary">
              I’m always open to new opportunities, collaborations, and meaningful projects. Whether you’re looking to build a product, improve an existing one, or explore new ideas, I’d love to hear from you.
            </p>
            <div className="flex gap-6 mt-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.openInNewTab ? "_blank" : undefined}
                  rel={link.openInNewTab ? "noopener noreferrer" : undefined}
                  onClick={(event) => {
                    if (!link.onClick) return;
                    event.preventDefault();
                    link.onClick();
                  }}
                  className="text-sm hover:text-accent transition"
                >
                  <div className="flex items-center gap-2">
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

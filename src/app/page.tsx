"use client";

import { useEffect } from "react";
import Image from "next/image";

const socialLinks = [
  { href: "https://github.com", label: "GitHub", icon: "→" },
  { href: "https://linkedin.com", label: "LinkedIn", icon: "→" },
  { href: "https://twitter.com", label: "Twitter", icon: "→" },
  { href: "mailto:hello@example.com", label: "Email", icon: "→" },
];

const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "Tech Company Inc.",
    period: "2022 — Present",
    description: "Build accessible, pixel-perfect web experiences. Lead frontend architecture decisions and mentor junior engineers.",
    tech: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    role: "Frontend Developer",
    company: "Digital Studio",
    period: "2020 — 2022",
    description: "Developed high-performance web applications and design systems for various clients. Focused on responsive design and web accessibility.",
    tech: ["React", "Vue.js", "SCSS", "GraphQL"],
  },
  {
    role: "Junior Frontend Developer",
    company: "Startup Co.",
    period: "2018 — 2020",
    description: "Built responsive web interfaces and contributed to mobile app development. Gained experience with modern JavaScript frameworks.",
    tech: ["JavaScript", "React Native", "CSS", "Node.js"],
  },
];

const projects = [
  {
    name: "Design System Components",
    description: "Maintained and evolved the company's design system with 100+ reusable components. Improved accessibility score by 40%.",
    tech: ["React", "TypeScript", "Storybook"],
    year: "2024",
  },
  {
    name: "E-commerce Platform",
    description: "Rebuilt the frontend for a major e-commerce platform, resulting in 50% faster page load times and improved user retention.",
    tech: ["Next.js", "React", "PostgreSQL"],
    year: "2023",
  },
  {
    name: "Accessibility Audit Tool",
    description: "Created an automated accessibility testing tool that helped identify and fix 200+ accessibility issues across the company.",
    tech: ["React", "Node.js", "Puppeteer"],
    year: "2023",
  },
  {
    name: "Interactive Data Visualization",
    description: "Built interactive dashboards with real-time data visualization and advanced filtering capabilities.",
    tech: ["React", "D3.js", "WebSockets"],
    year: "2022",
  },
];

const articles = [
  {
    title: "Building Accessible React Components",
    date: "2024",
    description: "A deep dive into creating truly accessible React components and avoiding common pitfalls.",
  },
  {
    title: "Modern CSS in 2024",
    date: "2023",
    description: "Exploring new CSS features and how they're changing the way we write styles.",
  },
  {
    title: "The Future of Web Performance",
    date: "2023",
    description: "Strategies for building faster, more efficient web applications in an increasingly complex ecosystem.",
  },
];

function SectionHeading({
  kicker,
  title,
  copy,
}: {
  kicker: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      <p className="mono text-xs uppercase tracking-[0.3em] text-muted">{kicker}</p>
      <h2 className="display-title text-4xl leading-none font-semibold text-foreground sm:text-5xl">
        {title}
      </h2>
      <p className="max-w-xl text-base leading-7 text-muted sm:text-lg">{copy}</p>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    const updateCursorGlow = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", updateCursorGlow);

    return () => {
      window.removeEventListener("mousemove", updateCursorGlow);
    };
  }, []);

  return (
    <div className="cursor-glow min-h-screen bg-background text-text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 right-0 z-50 p-8 max-w-xs">
        <ul className="flex flex-col gap-4 text-right text-sm">
          <li>
            <a href="#about" className="hover:text-accent transition">
              About
            </a>
          </li>
          <li>
            <a href="#experience" className="hover:text-accent transition">
              Experience
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-accent transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#writing" className="hover:text-accent transition">
              Writing
            </a>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="min-h-screen flex flex-col justify-center px-8 md:px-16 py-20">
        <div className="max-w-4xl">
          <p className="mono text-accent text-sm mb-4">Frontend Engineer</p>
          <h1 className="display-title text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            I build accessible, pixel-perfect experiences for the web.
          </h1>

          {/* Social Links */}
          <div className="flex flex-wrap gap-6 mt-12">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-accent transition"
              >
                {link.label}
                <span className="inline-block">{link.icon}</span>
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="px-8 md:px-16 py-20 border-t border-border">
        <div className="max-w-4xl">
          <h2 className="display-title text-4xl md:text-5xl font-bold mb-8">About</h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-text-secondary mb-6 leading-relaxed">
              I'm a frontend engineer with expertise in building accessible, pixel-perfect user interfaces. I take pride in crafting thoughtful, inclusive products and have a sharp eye for the little details that elevate user experience.
            </p>
            <p className="text-lg text-text-secondary mb-6 leading-relaxed">
              I do my best work at the intersection of design and engineering, where great UX meets clean, scalable code. Currently, I'm working on a component library team where I maintain and evolve the company's design system.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              Previously, I've worked across a wide range of environments — from design studios to startups and large tech companies. These experiences have shaped how I think about building products that are both well-crafted and widely usable.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="px-8 md:px-16 py-20 border-t border-border">
        <div className="max-w-4xl">
          <h2 className="display-title text-4xl md:text-5xl font-bold mb-12">Experience</h2>
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="border-l border-accent pl-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold">{exp.role}</h3>
                    <p className="text-accent text-sm mt-1">{exp.company}</p>
                  </div>
                  <span className="mono text-text-secondary text-sm whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-text-secondary mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="mono text-xs text-text-secondary border border-border px-3 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-8 md:px-16 py-20 border-t border-border">
        <div className="max-w-4xl">
          <h2 className="display-title text-4xl md:text-5xl font-bold mb-12">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="border border-border rounded-lg p-6 hover:border-accent transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold">{project.name}</h3>
                  <span className="mono text-text-secondary text-sm">{project.year}</span>
                </div>
                <p className="text-text-secondary mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="mono text-xs text-text-secondary border border-border px-3 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Writing Section */}
      <section id="writing" className="px-8 md:px-16 py-20 border-t border-border">
        <div className="max-w-4xl">
          <h2 className="display-title text-4xl md:text-5xl font-bold mb-12">Writing</h2>
          <div className="space-y-8">
            {articles.map((article, index) => (
              <article
                key={index}
                className="border-l border-accent pl-8 hover:pl-10 transition-all"
              >
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="text-xl font-semibold">{article.title}</h3>
                  <span className="mono text-text-secondary text-sm whitespace-nowrap">
                    {article.date}
                  </span>
                </div>
                <p className="text-text-secondary">{article.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 md:px-16 py-20 border-t border-border">
        <div className="max-w-4xl">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Let's build something great together.</h3>
              <p className="text-text-secondary">
                I'm always interested in hearing about new projects and opportunities.
              </p>
            </div>
            <div className="flex gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-accent transition"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-text-secondary text-sm">
            <p>Designed and built with Next.js, React 19, and Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

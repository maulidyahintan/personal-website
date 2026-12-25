import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
    return (
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-4 py-12 lg:py-20 lg:pt-0">
            <SectionHeading id="about-heading">About</SectionHeading>
            <div className="max-w-2xl space-y-5 text-base leading-relaxed text-text-secondary">
                <p>
                    I’m a <strong className="font-medium text-text-primary">frontend developer</strong> with 5 years of experience building modern web and mobile applications—driven by a passion for creating products that are not only functional, but also meaningful and well-crafted.
                </p>
                <p>
                    My journey into tech is unique. Before becoming a developer, I spent 5 years as a <strong className="font-medium text-text-primary">graphic designer</strong>, which shaped how I approach interfaces today—not just as code, but as experiences. This allows me to translate ideas into clean, structured, and visually refined products with strong attention to detail.
                </p>
                <p>
                    I specialize in building accessible, pixel-perfect user interfaces using <strong className="font-medium text-text-primary">Next.js, React, TypeScript, and React Native</strong>. I enjoy working at the intersection of design and engineering—where great user experience meets scalable and maintainable code.
                </p>
                <p>
                    I’ve built a wide range of products, including a mobile super app, web-based chat platforms, company profile websites, and admin dashboards. These experiences have shaped how I build products that are both impactful and scalable.
                </p>
            </div>
        </section>
    );
}

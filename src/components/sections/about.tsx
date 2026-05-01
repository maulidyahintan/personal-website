export function AboutSection() {
    return (
        <section id="about" className="px-8 md:px-16 py-20 border-b border-border">
            <div className="max-w-4xl">
                <h2 className="display-title text-4xl md:text-5xl font-bold mb-12">About</h2>
                <div className="prose prose-invert max-w-none">
                    <p className="text-md text-text-secondary mb-6 leading-relaxed">
                        I’m a frontend developer with 5 years of experience building modern web and mobile applications—driven by a passion for creating products that are not only functional, but also meaningful and well-crafted.
                    </p>
                    <p className="text-md text-text-secondary mb-6 leading-relaxed">
                        My journey into tech is unique. Before becoming a developer, I spent 5 years as a graphic designer, which shaped how I approach interfaces today—not just as code, but as experiences. This allows me to translate ideas into clean, structured, and visually refined products with strong attention to detail.
                    </p>
                    <p className="text-md text-text-secondary mb-6 leading-relaxed">
                        I specialize in building accessible, pixel-perfect user interfaces using Next.js, React, TypeScript, and React Native. I enjoy working at the intersection of design and engineering—where great user experience meets scalable and maintainable code.
                    </p>
                    <p className="text-md text-text-secondary mb-6 leading-relaxed">
                        I’ve built a wide range of products, including a mobile super app, web-based chat platforms, company profile websites, and admin dashboards. These experiences have shaped how I build products that are both impactful and scalable.</p>
                </div>
            </div>
        </section>
    );
}

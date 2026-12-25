import type { Project } from "@/data/types";

const EDOT_ROLE = "Frontend Developer · eDOT";
const HACKTIV8_ROLE = "Bootcamp project · Hacktiv8";
/** Own product: founded, designed and built end to end. */
const FOUNDER_ROLE = "Solo Founder & Developer";
const BALI_MASA_KINI_ROLE = "Web Master · PT. Bali Masa Kini (Freelance)";

export const projects: Project[] = [
  {
    name: "Tasnie Channel — AI Content Studio",
    category: "AI & Automation",
    role: FOUNDER_ROLE,
    description:
      "An AI content studio that turns one idea into a scheduled YouTube video for an Islamic kids' channel. Six AI agents research, write, review, direct, render and publish, while human approval gates keep quality and faith content accurate.",
    highlights: [
      "Idea → script → animated video → scheduled upload in one pipeline, with automatic daily trend research",
      "6 specialised agents (research, writer, kids & sharia reviewer, director, channel manager, orchestrator) on the Claude Agent SDK",
      "Programmatic animation with Remotion for 16:9 videos and 9:16 Shorts, plus an in-browser recording studio with character voice effects",
      "Auto-publishes to YouTube and Facebook on a posting plan built from channel analytics, monitored from an interactive 3D office dashboard",
    ],
    tech: ["Claude Agent SDK", "Next.js", "TypeScript", "Remotion", "React Three Fiber", "YouTube Data API", "Facebook Graph API", "FFmpeg", "Zod", "Vitest"],
    year: "2026",
    image: "/images/projects/tasnie_kids_ai_office.jpg",
    links: [{ label: "YouTube channel", href: "https://www.youtube.com/@tasniechannel" }],
    isFeatured: true,
  },
  {
    name: "Tasnie Quran",
    category: "Mobile App",
    role: FOUNDER_ROLE,
    description:
      "A free app to read, memorise and learn tajweed of the Qur'an, built from a single React Native codebase for Android, iOS and the web.",
    highlights: [
      "Memorisation check that listens to recitation through speech recognition, matches it word by word and schedules reviews automatically",
      "604-page mushaf with tajweed colours, word-by-word meaning, 14 reciters, verse repeat and offline audio",
      "Prayer times for 514 cities, qibla, Hijri calendar and reminders, with light, night and pure-black themes",
      "Data pipeline that verifies every Qur'an word against a reference text; pure domain logic covered by Jest tests",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Expo Router", "Zustand", "FlashList", "Expo Speech Recognition", "Expo Notifications", "Adhan", "Jest", "React Native Testing Library"],
    year: "2026",
    image: "/images/projects/tasnie_quran_app.jpg",
    isFeatured: true,
  },
  {
    name: "Tasnie Journey — Automated Short-Form Content",
    category: "AI & Automation",
    role: FOUNDER_ROLE,
    description:
      "Daily short reflection videos for adults on autopilot. AI agents research the day's ideas, write and review sourced scripts, add voice-over, illustrate and animate each scene, then publish Shorts on schedule.",
    highlights: [
      "A daily scheduled job researches new ideas automatically; the owner only picks ideas and checks sources",
      "AI voice-over with Gemini TTS, AI illustrations with Cloudflare Workers AI (FLUX) and doodle animation rendered with Motlab",
      "Uploads vertical reels to YouTube Shorts at the planned slot and tracks views to turn top reels into long-form compilations",
    ],
    tech: ["Claude Agent SDK", "Next.js", "TypeScript", "Gemini TTS", "Cloudflare Workers AI", "Motlab", "YouTube Data API", "FFmpeg", "Vitest"],
    year: "2026",
    image: "/images/projects/tasnie_journey_dashboard.jpg",
    links: [{ label: "YouTube channel", href: "https://www.youtube.com/@TasnieJourney" }],
    isFeatured: true,
  },
  {
    name: "Tasnie Kids — Learn to Read the Qur'an",
    category: "Mobile App",
    role: FOUNDER_ROLE,
    description:
      "A playful app that teaches children the hijaiyah letters and how to read the Qur'an, with no ads, no accounts and no tracking.",
    highlights: [
      "28 letters across 7 islands, each learned in 5 steps (meet, shape, sing, colour, guess), plus 5 mini games",
      "Adaptive practice: weaker letters appear more often and look-alike letters unlock only after mastery",
      "Stars earned from learning build a mosque; parent dashboard tracks progress for up to 4 children",
      "Lightweight by design: animations run on the UI thread with Reanimated and scenes are drawn once",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Reanimated", "Gesture Handler", "Expo Router", "Zustand", "React Native SVG", "Expo Speech", "Jest"],
    year: "2026",
    image: "/images/projects/tasnie_kids_app.jpg",
  },
  {
    name: "The Ridge Bali",
    role: BALI_MASA_KINI_ROLE,
    category: "Website",
    description:
      "Website for a luxury private pool villa resort in Ubud, Bali, designed to showcase the villas and experiences and drive direct reservations.",
    highlights: [
      "Immersive full-screen video storytelling and an editorial layout that matches the resort's luxury brand",
      "Direct-booking journey with an always-visible Reserve button, offers bar and WhatsApp contact",
      "SEO-ready pages for villas, romance packages, journeys and dining",
    ],
    tech: ["WordPress", "Elementor", "CSS", "Responsive Web Design", "SEO"],
    year: "2026",
    image: "/images/projects/the_ridge_bali.jpg",
    links: [{ label: "Live site", href: "https://theridgebali.com/" }],
  },
  {
    name: "Sayan Valley",
    role: BALI_MASA_KINI_ROLE,
    category: "Website",
    description:
      "Website for a sunset-view restaurant overlooking the Sayan Valley in Ubud, presenting its menus, events and culinary experiences and turning visitors into reservations.",
    highlights: [
      "Menus, events and culinary experiences presented with tabbed sliders",
      "Reservation and WhatsApp inquiry calls-to-action with promotional offers",
      "Guest reviews, gallery and location sections tuned for local search",
    ],
    tech: ["WordPress", "Divi", "CSS", "Responsive Web Design", "SEO"],
    year: "2026",
    image: "/images/projects/sayan_valley.jpg",
    links: [{ label: "Live site", href: "https://sayanvalley.com/" }],
  },
  {
    name: "Techku House",
    role: FOUNDER_ROLE,
    category: "Website",
    description:
      "A modern corporate website for TechKuHouse that showcases its IT services and strengthens its online presence.",
    highlights: [
      "Fast, responsive pages with smooth Framer Motion animations",
      "SEO best practices built in for discoverability",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "SEO"],
    year: "2026",
    image: "/images/projects/techkuhouse.png",
    links: [{ label: "Live site", href: "https://www.techkuhouse.id" }],
    isFeatured: true,
  },
  {
    name: "Kang Cetak",
    role: "Web Developer",
    category: "Website",
    description:
      "Landing page for a professional digital printing company in Jakarta, with a full product catalogue, pricing tiers and SEO for event and corporate printing.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Radix UI", "SEO"],
    year: "2026",
    image: "/images/projects/kangcetak.png",
    links: [{ label: "Live site", href: "https://kang-cetak.vercel.app" }],
  },
  {
    name: "Gemini Chat Bot",
    category: "AI & Automation",
    description:
      "A conversational web app powered by the Google Gemini API that lets users chat with an AI assistant in real time.",
    tech: ["Next.js", "Google Gemini API", "Express", "Tailwind CSS"],
    year: "2026",
    image: "/images/projects/gemini_chat_bot.jpg",
  },
  {
    name: "eSuite — Distribution Management Platform",
    category: "Web App",
    role: EDOT_ROLE,
    description:
      "An integrated distribution management system (DMS) platform designed for operational efficiency and sustainable growth.",
    highlights: [
      "Reusable, tested UI components shared across modules",
      "Code quality enforced with SonarQube, Jest and React Testing Library",
    ],
    tech: ["Next.js", "TypeScript", "React Query", "Tailwind CSS", "Firebase", "React Context", "Jest", "React Testing Library", "SonarQube"],
    year: "2025-2026",
    image: "/images/projects/esuite.jpg",
    links: [{ label: "Product page", href: "https://edot.id/id/products/esuite" }],
  },
  {
    name: "eWork — Sales Force Automation (Web)",
    category: "Web App",
    role: EDOT_ROLE,
    description:
      "A sales force automation (SFA) platform that streamlines sales processes and improves conversion through efficient workflows and real-time insights.",
    tech: ["Next.js", "TypeScript", "React Query", "Tailwind CSS", "Firebase", "React Context", "Jest", "React Testing Library", "SonarQube"],
    year: "2025-2026",
    image: "/images/projects/ework.png",
    links: [{ label: "Product page", href: "https://edot.id/id/products/ework" }],
  },
  {
    name: "eDOT Chat Desktop",
    category: "Web App",
    role: EDOT_ROLE,
    description:
      "A web-based real-time chat application for instant messaging, media sharing and location sending.",
    highlights: ["Real-time messaging over Socket.IO with a GraphQL (Apollo) data layer", "Location sharing with Google Maps"],
    tech: ["Next.js", "TypeScript", "Socket.IO", "Apollo Client", "Redux Persist", "Tailwind CSS", "React Google Maps", "Axios"],
    year: "2024",
    image: "/images/projects/chat_desktop.png",
  },
  {
    name: "Zeus SuperApp — Admin Dashboard",
    category: "Web App",
    role: EDOT_ROLE,
    description:
      "A web admin dashboard for running super app operations: content, users, campaigns and platform policies, with centralised control and real-time updates.",
    tech: ["Next.js", "Radix UI", "Tailwind CSS", "React Testing Library"],
    year: "2023",
    image: "/images/projects/zeus_superapp.png",
  },
  {
    name: "eDOT SuperApp",
    category: "Mobile App",
    role: EDOT_ROLE,
    description:
      "A mobile super app that brings e-commerce, food ordering, messaging and entertainment together on one platform.",
    tech: ["React Native", "TypeScript", "Redux", "Socket.IO", "Firebase", "Axios", "App Center", "Jest"],
    year: "2022-2023",
    image: "/images/projects/mobile_superapp.jpg",
  },
  {
    name: "eLog Hermes — Admin Dashboard",
    category: "Web App",
    role: EDOT_ROLE,
    description:
      "An internal dashboard for logistics operations: driver management, pricing configuration, reports and real-time monitoring.",
    tech: ["React", "Socket.IO", "Google Maps API", "Radix UI", "Jest"],
    year: "2022",
    image: "/images/projects/elog_hermes.png",
  },
  {
    name: "eLog Driver App",
    category: "Mobile App",
    role: EDOT_ROLE,
    description:
      "A mobile app that tracks driver partners in real time, for efficient monitoring of locations, routes and delivery status.",
    tech: ["React Native", "TypeScript", "Google Maps API", "Socket.IO", "Redux", "Firebase", "Axios", "App Center", "Jest"],
    year: "2022",
    image: "/images/projects/driver_apps.png",
  },
  {
    name: "eLog Website",
    category: "Website",
    role: EDOT_ROLE,
    description:
      "A company profile website presenting business information, services and brand identity in a professional, engaging way.",
    tech: ["React", "JavaScript", "Radix UI", "CSS", "Responsive Web Design"],
    year: "2022",
    image: "/images/projects/elog_website.png",
  },
  {
    name: "Go Grocery",
    category: "Mobile App",
    role: HACKTIV8_ROLE,
    description:
      "An e-grocery platform with barcode scanning and automated e-payment, made of a customer mobile app and a web CMS.",
    tech: ["React Native", "Expo", "Redux", "Express", "PostgreSQL", "Sequelize", "Midtrans", "Barcode Scanner", "JWT", "AWS (S3, EC2, RDS)", "Jest", "Supertest"],
    year: "2021",
    image: "/images/projects/go_grocery.jpg",
  },
  {
    name: "EntertainMe",
    category: "Mobile App",
    role: HACKTIV8_ROLE,
    description: "An Android app for managing movies and TV series, backed by GraphQL microservices.",
    tech: ["React Native", "Apollo Client", "GraphQL", "Apollo Server", "Microservices", "MongoDB", "Redis", "Express", "Expo", "AWS"],
    year: "2021",
  },
  {
    name: "Sugoku",
    category: "Mobile App",
    role: HACKTIV8_ROLE,
    description: "A reflexive and challenging mathematical puzzle game.",
    tech: ["React Native", "Redux", "Expo"],
    year: "2021",
  },
  {
    name: "Mobile Todo App",
    category: "Mobile App",
    role: HACKTIV8_ROLE,
    description:
      "A mobile to-do app to create, update and delete tasks, focused on a clean UI, performance and a scalable architecture.",
    tech: ["React Native", "Redux", "Expo"],
    year: "2021",
  },
  {
    name: "E-commerce Platform",
    category: "Web App",
    role: HACKTIV8_ROLE,
    description: "An online store with a customer site for buying products and a CMS for managing catalogue data.",
    tech: ["Vue", "Vuex", "Express", "PostgreSQL", "Sequelize", "JWT", "Bcrypt", "Firebase", "Jest"],
    year: "2021",
    image: "/images/projects/ecommerce.png",
  },
  {
    name: "Online Car Rental Service",
    category: "Web App",
    role: HACKTIV8_ROLE,
    description: "An online car rental website with Google sign-in and email notifications.",
    tech: ["Vue", "Vuex", "Express", "PostgreSQL", "Sequelize", "JWT", "Google Auth Library", "Nodemailer", "Bootstrap", "Firebase", "Jest"],
    year: "2021",
    image: "/images/projects/rent_car.png",
  },
];

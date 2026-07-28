import type { Project } from "@/data/types";

export const projects: Project[] = [
  {
    name: "Techku House",
    description:
      "Developed a modern, responsive corporate website for TechKuHouse to showcase its IT services and strengthen its online presence. Built with a focus on performance, clean UI/UX, SEO best practices, and seamless responsiveness across desktop and mobile devices.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Tailwind CSS", "SEO"],
    year: "2026",
    link: "https://www.techkuhouse.id",
    image: "/images/projects/techkuhouse.png",
  },
  {
    name: "Kang Cetak",
    description:
      "Landing page for a professional digital printing company in Jakarta, featuring a full product catalog, pricing tiers, and SEO optimization for event and corporate printing services.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Radix UI", "SEO"],
    year: "2026",
    link: "https://kang-cetak.vercel.app",
    image: "/images/projects/kangcetak.png",
  },
  {
    name: "Gemini Chat Bot",
    description:
      "A conversational web application powered by Google Gemini API, enabling users to interact with an AI assistant in real time.",
    tech: ["Next.js", "Tailwind CSS", "Google Gemini API", "ExpressJS"],
    year: "2026",
    image: "/images/projects/gemini_chat_bot.png",
  },
  // {
  //   name: "Smart CLI Agent",
  //   description:
  //     "A terminal-based AI assistant that allows users to communicate with AI directly from the command line",
  //   tech: ["Claude Agent SDK", "Warp Oz", "Node.js"],
  //   year: "2026",
  //   image: "/images/projects/smart_cli_agent.png",
  // },
  {
    name: "Company Platform (eSuite)",
    description:
      "The integrated DMS platform designed for operational efficiency and sustainable growth.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "React Query", "Firebase", "SonarQube", "React Testing Library", "Jest", "React Context"],
    year: "2025",
    link: "https://edot.id/id/products/esuite",
    image: "/images/projects/esuite.jpg",
  },
  {
    name: "Company Platform (eWork) - web",
    description:
      "Sales Force Automation (SFA) platform to streamline sales processes and improve conversion through efficient workflows and real-time insights.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "React Query", "Firebase", "SonarQube", "React Testing Library", "Jest", "React Context"],
    year: "2025",
    link: "https://edot.id/id/products/ework",
    image: "/images/projects/ework.png",
  },
  {
    name: "eDOT Chat Desktop",
    description:
      "Web-based real-time chat application inspired by modern messaging platforms, enabling seamless communication through instant messaging, media sharing, and location sending.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Apollo Client", "Socket.IO", "React Google Maps", "Axios", "Redux Persist"],
    year: "2024",
    image: "/images/projects/chat_desktop.png",
  },
  {
    name: "Zeus SuperApp (Web Admin Dashboard)",
    description:
      "A web-based admin dashboard for managing super app operations, including content, users, campaigns, and platform policies. Designed to streamline workflows with centralized control, real-time updates, and an intuitive interface.",
    tech: ["Next.js", "RadixUI", "Tailwind CSS", "React Testing Library"],
    year: "2023",
    image: "/images/projects/zeus_superapp.png",
  },
  {
    name: "eDOT SuperApp",
    description:
      "Mobile super app that integrates multiple features into a single platform, including e-commerce, food ordering, messaging, and entertainment.",
    tech: ["React Native", "TypeScript", "Axios", "Firebase", "Appcenter", "Redux", "Socket.IO", "Jest"],
    year: "2022-2023",
    image: "/images/projects/mobile_superapp.png",
  },
  {
    name: "eLog Hermes (Web Admin Dashboard)",
    description:
      "Built an internal admin dashboard to manage operational workflows, including driver management, pricing configuration, management, report and real-time monitoring.",
    tech: ["React", "RadixUI", "Google Maps API", "Jest", "Socket.IO"],
    year: "2022",
    image: "/images/projects/elog_hermes.png",
  },
  {
    name: "eLog Driver App",
    description:
      "Mobile application for tracking driver partners in real-time, enabling efficient monitoring of locations, routes, and delivery status.",
    tech: ["React Native", "TypeScript", "Axios", "Firebase", "Appcenter", "Redux", "Socket.IO", "Jest", "Google Maps API"],
    year: "2022",
    // link: "https://edot.id/id/products/ework",
    image: "/images/projects/driver_apps.png",
  },
  {
    name: "eLog Website",
    description:
      "Company profile website to present business information, services, and brand identity in a professional and engaging way.",
    tech: ["React", "JavaScript", "CSS", "Responsive Web Design", "Radix UI"],
    year: "2021",
    image: "/images/projects/elog_website.png",
  },
  {
    name: "Go Grocery",
    description:
      "Go Grocery is E-groceries platform use automation services for payment. It use barcode scan and e-payment for the process. (Mobile App Customer, Web CMS)",
    tech: ["React Native", "Redux", "Async Storage", "Barcode Scanner", "Expo", "React", "Redux", "Amazon S3 EC2 & RDS", "Axios", "Bcrypt", "Cors", "ExpressJS", "Google-auth-library", "JWT", "PostgreSQL", "Sequelize", "Dotenv", "Jest & Supertest", "Sequelize", "Midtrans."],
    year: "2021",
    image: "/images/projects/go_grocery.png",
  },
  {
    name: "EntertainMe",
    description:
      "Movie App for android, this app allow a user to manage data for Movie and TV Series.",
    tech: ["React Native", "Apollo Client", "GraphQL", "Expo", "Microservices", "MongoDB", "Apollo Server", "Express", "CORS", "IoRedis", "AWS"],
    year: "2021",
  },
  {
    name: "Sugoku",
    description:
      "Sugoku is a reflexive and challenging mathematical puzzle game.",
    tech: ["React Native", "Redux", "Expo"],
    year: "2021",
  },
  {
    name: "Mobile Todo App",
    description:
      "Developed a mobile Todo App with task management features including create, update, and delete, focusing on clean UI, performance, and scalable architecture.",
    tech: ["React Native", "Redux", "Expo"],
    year: "2021",
  },
  {
    name: "E-commerce Platform",
    description:
      "Site to maintenance data and site for sell product online. (Web CMS and Web Customer)",
    tech: ["Sequelize", "Bcrypt", "JWT", "CORS", "Express", "Postgres", "Jest", "Vue", "Vuex", "Firebase"],
    year: "2021",
    image: "/images/projects/ecommerce.png",
  },
  {
    name: "Online Car Rental Service",
    description:
      "Online car rental service website",
    tech: ["Sequelize", "Bcrypt", "JWT", "CORS", "Express", "Postgres", "Jest", "Vue", "Vuex", "Firebase",
      "Google-auth-library", "Bootstrap", "nodemailer"],
    year: "2021",
    image: "/images/projects/rent_car.png",
  },
];

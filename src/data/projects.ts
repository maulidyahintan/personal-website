import type { Project } from "@/data/types";

export const projects: Project[] = [
  {
    name: "Gemini Chat Bot",
    description:
      "A conversational web application powered by Google Gemini API, enabling users to interact with an AI assistant in real time.",
    tech: ["Next.js", "Tailwind CSS", "Google Gemini API", "ExpressJS"],
    year: "2026",
    image: "/images/projects/chatbot.png",
    link: "https://edot.id/id"
  },
  {
    name: "Smart CLI Agent",
    description:
      "A terminal-based AI assistant that allows users to communicate with AI directly from the command line",
    tech: ["Claude Agent SDK", "Warp Oz", "Node.js"],
    year: "2026",
    image: "/images/projects/copilotmini.png",
  },
  {
    name: "Go Grocery",
    description:
      "Go Grocery is E-groceries platform use automation services for payment. It use barcode scan and e-payment for the process. (Mobile App Customer, Web CMS)",
    tech: ["React Native", "Redux", "Async Storage", "Barcode Scanner", "Expo", "React", "Redux", "axios", "Amazon S3 EC2 & RDS", "Axios", "Bcrypt", "Cors", "ExpressJS", "Google-auth-library", "JWT", "PostgreSQL", "Sequelize", "Dotenv", "Jest & Supertest", "Sequelize", "Midtrans."],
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

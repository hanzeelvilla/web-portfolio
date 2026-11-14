import type { WorkExperience } from "../types/workExperience";
import {
  expressJsLogo,
  javascriptLogo,
  mongoDbLogo,
  nextJsLogo,
  postgreSqlLogo,
  reactLogo,
  tailwindCssLogo,
  typescriptLogo,
} from "./techLogos.data";

export const workExperienceData: WorkExperience[] = [
  {
    company: "OpenChambas",
    position: "Software Engineer Intern",
    startDate: "2025-10-01",
    endDate: "2026-06-03",
    responsibilities: [
      {
        id: "openchambas-bullet-1",
        text: "Refined and scaled an initial MVP, optimizing core functionalities to align with evolving project requirements and enhancing the overall system architecture.",
      },
      {
        id: "openchambas-bullet-2",
        text: "Boosted platform stability by identifying and resolving 10+ logic and UI bugs weekly, ensuring a consistent and error-free experience during the pre-production phase.",
      },
      {
        id: "openchambas-bullet-3",
        text: "Led the Internationalization (i18n) strategy, implementing full bilingual support (English and Spanish) to broaden the platform's accessibility for a global talent market.",
      },
    ],
    technologies: [
      javascriptLogo,
      reactLogo,
      tailwindCssLogo,
      expressJsLogo,
      mongoDbLogo,
    ],
  },
  {
    company: "Hosync",
    position: "Frontend Developer",
    startDate: "2026-08-10",
    responsibilities: [
      {
        id: "hosync-bullet-1",
        text: "Engineered a full-featured Point of Sale (POS) module for a hospitality management SaaS, integrating barcode scanner support and AI-powered image generation to streamline hotel and cabin operations.",
      },
      {
        id: "hosync-bullet-2",
        text: "Designed and implemented a reservation lifecycle engine alongside a Google Contacts import integration, automating guest management and booking workflows using React, Next.js, and PostgreSQL.",
      },
      {
        id: "hosync-bullet-3",
        text: "Accelerated feature delivery and resolved complex UI/logic issues across the platform by leveraging AI-assisted development workflows, maintaining high code quality and system reliability.",
      },
    ],
    technologies: [
      typescriptLogo,
      reactLogo,
      nextJsLogo,
      tailwindCssLogo,
      postgreSqlLogo,
    ],
  },
];

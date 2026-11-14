import type { Certification } from "../types";
import {
  azureLogo,
  claudeLogo,
  dockerLogo,
  nestJsLogo,
  reactLogo,
} from "./techLogos.data";

export const certificationsData: Certification[] = [
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    date: "2026-07-06",
    logo: azureLogo,
    url: "https://learn.microsoft.com/api/credentials/share/es-mx/HanzeelAbrahamVillaFigueroa-0293/B5934311B088024F?sharingId",
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic",
    date: "2026-03-09",
    logo: claudeLogo,
    url: "https://verify.skilljar.com/c/6hk8uj7bwnmy",
  },
  {
    name: "Docker Essentials: A Developer Introduction",
    issuer: "IBM",
    date: "2025-11-08",
    logo: dockerLogo,
    url: "https://courses.cognitiveclass.ai/certificates/13b06fa1b8f348e38ae00f41d9fb388f",
  },
  {
    name: "React: De cero a experto",
    issuer: "DevTalles",
    date: "2026-05-03",
    logo: reactLogo,
    url: "https://www.udemy.com/certificate/UC-12ec121c-a306-4bdf-a4be-af2fb8d27706/",
  },
  {
    name: "Nest: Desarrollo backend escalable con Node",
    issuer: "DevTalles",
    date: "2026-04-08",
    logo: nestJsLogo,
    url: "https://www.udemy.com/certificate/UC-cfadadec-60f9-447f-916a-df48f69ea495/",
  },
];

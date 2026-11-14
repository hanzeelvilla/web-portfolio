import type { Certification } from "../types";
import { azureLogo, claudeLogo, dockerLogo } from "./techLogos.data";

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
];

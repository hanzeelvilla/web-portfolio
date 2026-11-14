import type { TechStack } from "../types";
import {
  azureLogo,
  cLogo,
  cloudflareLogo,
  cppLogo,
  dockerLogo,
  expressJsLogo,
  gitLogo,
  javascriptLogo,
  mongoDbLogo,
  mySqlLogo,
  nestJsLogo,
  nextJsLogo,
  nodeJsLogo,
  postgreSqlLogo,
  pythonLogo,
  reactLogo,
  rustLogo,
  supabaseLogo,
  tailwindCssLogo,
  typescriptLogo,
  vercelLogo,
} from "./techLogos.data";

export const techStackData: TechStack = {
  languages: [
    [typescriptLogo, javascriptLogo, pythonLogo],
    [rustLogo, cppLogo, cLogo],
  ],
  frontend: [reactLogo, nextJsLogo, tailwindCssLogo],
  backend: [
    nodeJsLogo,
    expressJsLogo,
    nestJsLogo,
    mySqlLogo,
    postgreSqlLogo,
    mongoDbLogo,
    supabaseLogo,
  ],
  devops: [gitLogo, dockerLogo, azureLogo, cloudflareLogo, vercelLogo],
};

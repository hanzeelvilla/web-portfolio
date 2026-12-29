import { FaAws } from "react-icons/fa6";
import {
  SiArduino,
  SiC,
  SiClaudecode,
  SiCloudflare,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRust,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { VscAzure, VscCircuitBoard } from "react-icons/vsc";

import type { TechLogo } from "../types/techLogo";

export const arduinoLogo: TechLogo = {
  name: "Arduino",
  Icon: SiArduino,
  hoverColor: "#00979D",
};

export const cLogo: TechLogo = {
  name: "C",
  Icon: SiC,
  hoverColor: "#A8B9CC",
};

export const cppLogo: TechLogo = {
  name: "C++",
  Icon: SiCplusplus,
  hoverColor: "#00599C",
};

// Generic icon: there is no brand logo for IoT.
export const iotLogo: TechLogo = {
  name: "IoT",
  Icon: VscCircuitBoard,
  hoverColor: "#0EA5E9",
};

export const nodeJsLogo: TechLogo = {
  name: "Node.js",
  Icon: SiNodedotjs,
  hoverColor: "#5FA04E",
};

export const reactLogo: TechLogo = {
  name: "React",
  Icon: SiReact,
  hoverColor: "#61DAFB",
};

export const expressJsLogo: TechLogo = {
  name: "Express.js",
  Icon: SiExpress,
  hoverColor: "#374151",
};

export const mongoDbLogo: TechLogo = {
  name: "MongoDB",
  Icon: SiMongodb,
  hoverColor: "#47A248",
};

export const typescriptLogo: TechLogo = {
  name: "TypeScript",
  Icon: SiTypescript,
  hoverColor: "#3178C6",
};

export const javascriptLogo: TechLogo = {
  name: "JavaScript",
  Icon: SiJavascript,
  hoverColor: "#F7DF1E",
};

export const pythonLogo: TechLogo = {
  name: "Python",
  Icon: SiPython,
  hoverColor: "#3776AB",
};

export const rustLogo: TechLogo = {
  name: "Rust",
  Icon: SiRust,
  hoverColor: "#B7410E",
};

export const supabaseLogo: TechLogo = {
  name: "Supabase",
  Icon: SiSupabase,
  hoverColor: "#3FCF8E",
};

export const nextJsLogo: TechLogo = {
  name: "Next.js",
  Icon: SiNextdotjs,
  hoverColor: "#000000",
};

export const tailwindCssLogo: TechLogo = {
  name: "Tailwind CSS",
  Icon: SiTailwindcss,
  hoverColor: "#06B6D4",
};

export const nestJsLogo: TechLogo = {
  name: "NestJS",
  Icon: SiNestjs,
  hoverColor: "#E0234E",
};

export const mySqlLogo: TechLogo = {
  name: "MySQL",
  Icon: SiMysql,
  hoverColor: "#4479A1",
};

export const postgreSqlLogo: TechLogo = {
  name: "PostgreSQL",
  Icon: SiPostgresql,
  hoverColor: "#4169E1",
};

export const azureLogo: TechLogo = {
  name: "Azure",
  Icon: VscAzure,
  hoverColor: "#0078D4",
};

export const awsLogo: TechLogo = {
  name: "AWS",
  Icon: FaAws,
  hoverColor: "#FF9900",
};

export const dockerLogo: TechLogo = {
  name: "Docker",
  Icon: SiDocker,
  hoverColor: "#2496ED",
};

export const gitLogo: TechLogo = {
  name: "Git",
  Icon: SiGit,
  hoverColor: "#F05032",
};

export const cloudflareLogo: TechLogo = {
  name: "Cloudflare",
  Icon: SiCloudflare,
  hoverColor: "#F38020",
};

export const vercelLogo: TechLogo = {
  name: "Vercel",
  Icon: SiVercel,
  hoverColor: "#000000",
};

export const claudeLogo: TechLogo = {
  name: "Claude",
  Icon: SiClaudecode,
  hoverColor: "#F38020",
};

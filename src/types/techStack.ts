import type { TechLogo } from "./techLogo";

export interface TechStack {
  languages: TechLogo[][];
  frontend: TechLogo[];
  backend: TechLogo[];
  devops: TechLogo[];
}

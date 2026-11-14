import type { TechLogo } from "./techLogo";

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  logo: TechLogo;
  url: string;
}

import type { TechLogo } from "./techLogo";

export interface WorkExperience {
  company: string;
  position: string;
  startDate: string; // ISO (YYYY-MM-DD)
  endDate?: string; // ISO (YYYY-MM-DD); omitted = current job
  responsibilities: responsibility[];
  technologies: TechLogo[];
}

export type responsibility = {
  id: string;
  text: string;
};

export interface WorkExperience {
  company: string;
  position: string;
  startDate: string; // ISO (YYYY-MM-DD)
  endDate: string; // ISO (YYYY-MM-DD)
  responsibilities: responsibility[];
}

export type responsibility = {
  id: string;
  text: string;
};

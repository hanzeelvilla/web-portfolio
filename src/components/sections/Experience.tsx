import { ExperienceCard } from "../ui/ExperienceCard";
import { workExperienceData } from "../../data";

// A missing endDate means the current job, so it sorts as the newest.
const CURRENT_JOB_END = "9999-12-31";

// Newest first, regardless of the order in workExperience.data.ts.
const sortedExperience = [...workExperienceData].sort(
  (a, b) =>
    (b.endDate ?? CURRENT_JOB_END).localeCompare(
      a.endDate ?? CURRENT_JOB_END,
    ) || b.startDate.localeCompare(a.startDate),
);

export const Experience = () => {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4"
    >
      <div className="mb-8 flex items-center justify-center gap-3">
        <h2 className="text-4xl font-bold tracking-tight text-slate-800">
          Work Experience
        </h2>
      </div>

      <div className="flex flex-col gap-6 md:gap-8">
        {sortedExperience.map((experience) => (
          <ExperienceCard
            key={`${experience.company}-${experience.startDate}`}
            company={experience.company}
            position={experience.position}
            startDate={experience.startDate}
            endDate={experience.endDate}
            responsibilities={experience.responsibilities}
            technologies={experience.technologies}
          />
        ))}
      </div>
    </section>
  );
};

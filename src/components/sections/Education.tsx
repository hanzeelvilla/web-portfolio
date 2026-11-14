import { certificationsData, educationData } from "../../data";
import { CertificationCard } from "../ui/CertificationCard";
import { EducationCard } from "../ui/EducationCard";
import { monthYearToNumber } from "../../lib/dates";

// Newest first, regardless of the order in the data files.
const sortedEducation = [...educationData].sort(
  (a, b) =>
    monthYearToNumber(b.endDate) - monthYearToNumber(a.endDate) ||
    monthYearToNumber(b.startDate) - monthYearToNumber(a.startDate),
);
const sortedCertifications = [...certificationsData].sort(
  (a, b) => monthYearToNumber(b.date) - monthYearToNumber(a.date),
);

export const Education = () => {
  return (
    <section
      id="education"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4"
    >
      <div className="grid gap-10 md:grid-cols-2 md:gap-8">
        <div>
          <h2 className="mb-8 text-center text-4xl font-bold tracking-tight text-slate-800 md:text-left">
            Education
          </h2>
          <div className="flex flex-col">
            {sortedEducation.map((education, index) => (
              <EducationCard
                key={education.degree}
                {...education}
                isLast={index === sortedEducation.length - 1}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-8 text-center text-4xl font-bold tracking-tight text-slate-800 md:text-left">
            Certifications
          </h2>
          <div className="flex flex-col gap-4">
            {sortedCertifications.map((certification) => (
              <CertificationCard key={certification.name} {...certification} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

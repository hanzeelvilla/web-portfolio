import { certificationsData, educationData } from "../../data";
import { CertificationCard } from "../ui/CertificationCard";
import { EducationCard } from "../ui/EducationCard";

// Newest first, regardless of the order in the data files.
const sortedEducation = [...educationData].sort(
  (a, b) =>
    b.endDate.localeCompare(a.endDate) ||
    b.startDate.localeCompare(a.startDate),
);
const sortedCertifications = [...certificationsData].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const Education = () => {
  return (
    <section
      id="education"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4"
    >
      <div className="flex flex-col gap-12 md:gap-16">
        <div>
          <h2 className="mb-8 text-center text-4xl font-bold tracking-tight text-slate-800 md:text-left">
            Education
          </h2>
          <div className="flex flex-col md:grid md:grid-cols-2 md:gap-8">
            {sortedEducation.map((education, index) => (
              <EducationCard
                key={education.degree}
                {...education}
                isLast={index === sortedEducation.length - 1}
              />
            ))}
          </div>
        </div>

        <div id="certifications" className="scroll-mt-24">
          <h2 className="mb-8 text-center text-4xl font-bold tracking-tight text-slate-800 md:text-left">
            Certifications
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {sortedCertifications.map((certification) => (
              <CertificationCard key={certification.name} {...certification} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

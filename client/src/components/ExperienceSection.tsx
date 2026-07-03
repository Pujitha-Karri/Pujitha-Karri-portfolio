import { SectionHeading } from "./SectionHeading";
import { ExperienceCard } from "./ExperienceCard";
import { experienceData } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-card/50">
      <div className="container max-w-4xl">
        <SectionHeading
          title="Experience & Internships"
          subtitle="Professional growth through internships and projects"
        />

        <div className="space-y-6">
          {experienceData.map((experience, index) => (
            <div
              key={experience.id}
              className="opacity-0 animate-in"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
            >
              <ExperienceCard
                organization={experience.organization}
                role={experience.role}
                type={experience.type}
                duration={experience.duration}
                mode={experience.mode}
                description={experience.description}
                certificateUrl={experience.certificateUrl}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

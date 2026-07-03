import { SectionHeading } from "./SectionHeading";
import { AchievementCard } from "./AchievementCard";
import { achievementsData } from "@/data/portfolio";

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 bg-background">
      <div className="container max-w-6xl">
        <SectionHeading
          title="Achievements & Recognition"
          subtitle="Milestones and recognition throughout my journey"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((achievement, index) => (
            <div
              key={achievement.id}
              className="opacity-0 animate-in"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
            >
              <AchievementCard
                title={achievement.title}
                description={achievement.description}
                date={achievement.date}
                category={achievement.category}
                imageUrl={achievement.imageUrl}
                link={achievement.link}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

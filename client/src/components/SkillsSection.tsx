import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Badge } from "@/components/ui/badge";
import { skillsData, skillCategories } from "@/data/portfolio";

export function SkillsSection() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    skillCategories[0]
  ]);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const getCategorySkills = (category: string) => {
    return skillsData.filter(skill => skill.category === category);
  };

  return (
    <section id="skills" className="py-20 bg-card/50">
      <div className="container max-w-4xl">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Technologies and tools I work with"
        />

        <div className="space-y-3">
          {skillCategories.map(category => {
            const categorySkills = getCategorySkills(category);
            const isExpanded = expandedCategories.includes(category);

            return (
            <div
              key={category}
              className="bg-background border border-border/50 rounded-lg overflow-hidden hover:border-primary/50 transition-colors opacity-0 animate-in"
              style={{ animationDelay: `${skillCategories.indexOf(category) * 0.05}s`, animationFillMode: "forwards" }}
            >
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-card/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-foreground">
                    {category}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-primary transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Skills Grid */}
                {isExpanded && (
                  <div className="px-6 pb-4 border-t border-border/50">
                    <div className="flex flex-wrap gap-2 pt-4">
                      {categorySkills.map(skill => (
                        <Badge
                          key={skill.name}
                          variant="secondary"
                          className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                        >
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-lg">
          <p className="text-center text-muted-foreground">
            I have hands-on experience with <strong>{skillsData.length}+ technologies</strong> across <strong>{skillCategories.length} categories</strong>, from programming fundamentals to AI/ML project experience.
          </p>
        </div>
      </div>
    </section>
  );
}

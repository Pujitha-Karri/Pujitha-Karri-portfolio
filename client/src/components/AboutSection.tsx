import { SectionHeading } from "./SectionHeading";
import { Badge } from "@/components/ui/badge";
import { personalInfo } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container max-w-4xl">
        <SectionHeading
          title="About Me"
          subtitle="Get to know me better"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {/* Bio - Takes 2 columns on desktop */}
          <div className="md:col-span-2 space-y-6 opacity-0 animate-in" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            <div className="prose prose-invert max-w-none">
              {personalInfo.bio.split("\n\n").map((paragraph, index) => (
                <p
                  key={index}
                  className="text-foreground leading-relaxed text-base md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Profile Chips */}
          <div className="space-y-4 opacity-0 animate-in" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <h3 className="text-lg font-semibold text-foreground">
              Profile
            </h3>
            <div className="space-y-3">
              {personalInfo.profileChips.map((chip, index) => (
                <div
                  key={index}
                  className="p-3 bg-card border border-border/50 rounded-lg hover:border-primary/50 transition-colors"
                >
                  <p className="text-sm font-medium text-primary">
                    {chip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

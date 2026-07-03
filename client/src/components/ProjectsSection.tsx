import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { projectsData } from "@/data/portfolio";

export function ProjectsSection() {
  const featuredProjects = projectsData.filter(p => p.featured);
  const otherProjects = projectsData.filter(p => !p.featured);

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container max-w-6xl">
        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of my work across different domains"
        />

        {/* Featured Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className="opacity-0 animate-in"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Other Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {otherProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="opacity-0 animate-in"
                  style={{ animationDelay: `${(featuredProjects.length + index) * 0.1}s`, animationFillMode: "forwards" }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

import { useState } from "react";
import { ExternalLink, Github, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/data/portfolio";
import { ProjectCaseStudyViewer } from "./ProjectCaseStudyViewer";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  return (
    <>
      <div className="group relative bg-card border border-border/50 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
        {/* Screenshot */}
        {project.screenshotUrl && (
          <div className="relative h-48 overflow-hidden bg-muted">
            <img
              src={project.screenshotUrl}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Category Badge */}
          <Badge variant="secondary" className="text-xs">
            {project.category}
          </Badge>

          {/* Title */}
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground text-sm line-clamp-3">
            {project.description}
          </p>

          {/* Technologies */}
          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t border-border/50">
            {project.caseStudy && (
              <Button
                size="sm"
                variant="default"
                onClick={() => setIsCaseStudyOpen(true)}
                className="flex-1 gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Case Study
              </Button>
            )}

            {project.liveUrl && (
              <Button
                size="sm"
                variant="outline"
                asChild
              >
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}

            {project.githubUrl && (
              <Button
                size="sm"
                variant="outline"
                asChild
              >
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Case Study Viewer Modal */}
      {project.caseStudy && (
        <ProjectCaseStudyViewer
          project={project.caseStudy}
          isOpen={isCaseStudyOpen}
          onClose={() => setIsCaseStudyOpen(false)}
        />
      )}
    </>
  );
}

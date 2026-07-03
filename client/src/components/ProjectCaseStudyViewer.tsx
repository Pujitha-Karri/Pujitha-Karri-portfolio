import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Github, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectCaseStudy } from "@/data/portfolio";

interface ProjectCaseStudyViewerProps {
  project: ProjectCaseStudy;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectCaseStudyViewer({
  project,
  isOpen,
  onClose,
}: ProjectCaseStudyViewerProps) {
  const [currentOutputIndex, setCurrentOutputIndex] = useState(0);
  const currentOutput = project.outputs[currentOutputIndex];

  const handlePrevOutput = () => {
    setCurrentOutputIndex((prev) =>
      prev === 0 ? project.outputs.length - 1 : prev - 1
    );
  };

  const handleNextOutput = () => {
    setCurrentOutputIndex((prev) =>
      prev === project.outputs.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{project.title}</DialogTitle>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-foreground/60 hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Category & Overview */}
          <div>
            <Badge className="mb-3">{project.category}</Badge>
            <p className="text-foreground/80">{project.overview}</p>
          </div>

          {/* Problem & Solution */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Problem</h3>
              <p className="text-sm text-foreground/70">{project.problem}</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Solution</h3>
              <p className="text-sm text-foreground/70">{project.solution}</p>
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Key Features</h3>
            <ul className="space-y-2">
              {project.keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-foreground/70">
                  <span className="text-primary mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Project Outputs */}
          {project.outputs.length > 0 && (
            <div>
              <h3 className="font-semibold text-foreground mb-3">Project Outputs</h3>
              <div className="space-y-4">
                {/* Output Preview */}
                <div className="bg-background border border-border/50 rounded-lg p-4">
                  <img
                    src={currentOutput.imageUrl}
                    alt={currentOutput.title}
                    className="w-full h-64 object-cover rounded-lg mb-3"
                  />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{currentOutput.title}</p>
                      <p className="text-xs text-foreground/60 mt-1">
                        {currentOutput.description}
                      </p>
                    </div>
                    <Badge variant="outline">{currentOutput.type}</Badge>
                  </div>
                </div>

                {/* Output Navigation */}
                {project.outputs.length > 1 && (
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePrevOutput}
                      className="gap-2"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </Button>
                    <span className="text-sm text-foreground/60">
                      {currentOutputIndex + 1} / {project.outputs.length}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleNextOutput}
                      className="gap-2"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                )}

                {/* Output Thumbnails */}
                {project.outputs.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {project.outputs.map((output, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentOutputIndex(idx)}
                        className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                          idx === currentOutputIndex
                            ? "border-primary"
                            : "border-border/50 hover:border-border"
                        }`}
                      >
                        <img
                          src={output.imageUrl}
                          alt={`Output ${idx + 1}`}
                          className="w-full h-16 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Challenges & Learning */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Challenges</h3>
              <p className="text-sm text-foreground/70">{project.challenges}</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Learning</h3>
              <p className="text-sm text-foreground/70">{project.learning}</p>
            </div>
          </div>

          {/* Future Improvements */}
          <div>
            <h3 className="font-semibold text-foreground mb-2">Future Improvements</h3>
            <p className="text-sm text-foreground/70">{project.futureImprovements}</p>
          </div>

          {/* Links */}
          <div className="flex gap-3 pt-4 border-t border-border/50">
            {project.githubUrl && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

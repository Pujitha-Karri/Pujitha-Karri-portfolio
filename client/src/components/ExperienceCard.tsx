import { Calendar, MapPin, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ExperienceCardProps {
  organization: string;
  role: string;
  type: string;
  duration: string;
  mode: string;
  description: string;
  certificateUrl?: string;
}

export function ExperienceCard({
  organization,
  role,
  type,
  duration,
  mode,
  description,
  certificateUrl
}: ExperienceCardProps) {
  return (
    <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              {organization}
            </h3>
            <p className="text-primary font-semibold">
              {role}
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            {type}
          </Badge>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <span>{duration}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" />
          <span>{mode}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-foreground mb-4">
        {description}
      </p>

      {/* Certificate Button */}
      {certificateUrl && (
        <Button
          size="sm"
          variant="outline"
          className="w-full"
          asChild
        >
          <a href={certificateUrl} target="_blank" rel="noopener noreferrer">
            <FileText className="w-4 h-4 mr-2" />
            View Certificate
          </a>
        </Button>
      )}
    </div>
  );
}

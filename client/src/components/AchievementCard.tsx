import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface AchievementCardProps {
  title: string;
  description: string;
  date: string;
  category: string;
  imageUrl?: string;
  link?: string;
}

export function AchievementCard({
  title,
  description,
  date,
  category,
  imageUrl,
  link
}: AchievementCardProps) {
  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      {/* Image */}
      {imageUrl && (
        <div className="h-48 bg-muted overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {date}
          </span>
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground mb-4">
          {description}
        </p>

        {link && (
          <Button
            size="sm"
            variant="outline"
            className="w-full"
            asChild
          >
            <a href={link} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Learn More
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}

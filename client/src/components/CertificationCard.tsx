import { ExternalLink, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CertificationCardProps {
  title: string;
  issuer: string;
  date?: string;
  category: string;
  credentialLink?: string;
  certificateUrl?: string;
}

export function CertificationCard({
  title,
  issuer,
  date,
  category,
  credentialLink,
  certificateUrl
}: CertificationCardProps) {
  return (
    <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      {/* Category Badge */}
      <Badge variant="secondary" className="mb-3 text-xs">
        {category}
      </Badge>

      {/* Title */}
      <h3 className="text-lg font-bold text-foreground mb-2">
        {title}
      </h3>

      {/* Issuer & Date */}
      <div className="mb-4 space-y-1">
        <p className="text-sm text-primary font-medium">
          {issuer}
        </p>
        {date && (
          <p className="text-xs text-muted-foreground">
            {date}
          </p>
        )}
      </div>

      {/* Actions */}
      {(credentialLink || certificateUrl) && (
        <div className="flex gap-2 pt-4 border-t border-border/50">
          {credentialLink && (
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              asChild
            >
              <a href={credentialLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Credential
              </a>
            </Button>
          )}
          {certificateUrl && (
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              asChild
            >
              <a href={certificateUrl} target="_blank" rel="noopener noreferrer">
                <FileText className="w-4 h-4 mr-2" />
                Certificate
              </a>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

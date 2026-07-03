import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 py-12">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Content */}
          <div className="mb-8">
            <p className="text-center text-muted-foreground mb-6">
              © 2026 Karri Pujitha. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex justify-center gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border/50 pt-8 text-center text-xs text-muted-foreground">
            <p>
              Built with React, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

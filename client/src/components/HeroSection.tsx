import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { personalInfo, rotatingTitles } from "@/data/portfolio";

export function HeroSection() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  // Rotating text animation
  useEffect(() => {
    const currentTitle = rotatingTitles[currentTitleIndex];
    let timeout: NodeJS.Timeout;

    if (isTyping) {
      if (displayText.length < currentTitle.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        }, 50);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 30);
      } else {
        setCurrentTitleIndex((prev) => (prev + 1) % rotatingTitles.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentTitleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 md:pt-0">
      <div className="container max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-6 opacity-0 animate-in" style={{ animationDelay: "0s", animationFillMode: "forwards" }}>
            {/* Status Badge */}
            <div className="flex items-center gap-2 w-fit">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <Badge variant="outline" className="text-xs">
                Available for opportunities
              </Badge>
            </div>

            {/* Name */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                {personalInfo.name}
              </h1>
            </div>

            {/* Rotating Title */}
            <div className="h-16">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                {displayText}
                <span className="animate-pulse">|</span>
              </p>
            </div>

            {/* Tagline */}
            <p className="text-lg text-foreground/70 max-w-lg">
              {personalInfo.tagline}
            </p>

            {/* Profile Chips */}
            <div className="flex flex-wrap gap-2">
              {personalInfo.profileChips.map((chip) => (
                <Badge key={chip} variant="secondary" className="text-sm">
                  {chip}
                </Badge>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-4 opacity-0 animate-in" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
              <Button size="lg" className="gap-2">
                <a href="#projects" className="flex items-center gap-2">
                  View My Work
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <a href="#contact" className="flex items-center gap-2">
                  Get In Touch
                  <Mail className="w-4 h-4" />
                </a>
              </Button>
              {personalInfo.resumeUrl && (
                <Button size="lg" variant="secondary" className="gap-2">
                  <a href={personalInfo.resumeUrl} download className="flex items-center gap-2">
                    Download Resume
                    <Download className="w-4 h-4" />
                  </a>
                </Button>
              )}
              {personalInfo.publication && (
                <Button size="lg" variant="outline" className="gap-2">
                  <a
                    href={personalInfo.publication}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    View Publication
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              )}
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-6 opacity-0 animate-in" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-primary/10"
                asChild
              >
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-primary/10"
                asChild
              >
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-primary/10"
                asChild
              >
                <a href={`mailto:${personalInfo.email}`}>
                  <Mail className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right: Profile Image Area */}
          <div className="relative h-96 md:h-full min-h-96 opacity-0 animate-in" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent rounded-3xl blur-3xl"></div>

            {/* Profile Image Container */}
            <div className="relative h-full flex items-center justify-center">
              <div className="relative w-72 h-96 md:w-80 md:h-full">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent rounded-3xl blur-2xl opacity-50"></div>

                {/* Image Frame */}
                <div className="relative h-full bg-gradient-to-br from-background to-background/50 border border-primary/30 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
                  {personalInfo.profilePhotoUrl ? (
                    <img
                      src={personalInfo.profilePhotoUrl}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                      <div className="text-center space-y-2">
                        <div className="text-6xl">📸</div>
                        <p className="text-foreground/60 text-sm">Profile photo</p>
                        <p className="text-foreground/40 text-xs">Upload your photo here</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Floating Tech Badges */}
                <div className="absolute -top-4 -right-4 bg-card border border-border/50 rounded-full p-3 shadow-lg backdrop-blur-sm">
                  <div className="text-2xl">⚛️</div>
                </div>
                <div className="absolute top-1/4 -left-6 bg-card border border-border/50 rounded-full p-3 shadow-lg backdrop-blur-sm">
                  <div className="text-2xl">🐦</div>
                </div>
                <div className="absolute bottom-12 -right-8 bg-card border border-border/50 rounded-full p-3 shadow-lg backdrop-blur-sm">
                  <div className="text-2xl">🐍</div>
                </div>
                <div className="absolute bottom-1/4 -left-4 bg-card border border-border/50 rounded-full p-3 shadow-lg backdrop-blur-sm">
                  <div className="text-2xl">🔗</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

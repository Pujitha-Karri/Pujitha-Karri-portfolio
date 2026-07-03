import { Mail, Linkedin, Github, Phone, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";
import { ContactForm } from "./ContactForm";
import { personalInfo } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-card/50">
      <div className="container max-w-6xl">
        <SectionHeading
          title="Let's Connect"
          subtitle="Get in touch with me"
        />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Send me a message
            </h3>
            <ContactForm />
          </div>

          {/* Contact Methods */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Other ways to reach me
            </h3>

            <div className="grid gap-4">
              {/* Email */}
              <div className="bg-background border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 opacity-0 animate-in" style={{ animationDelay: "0s", animationFillMode: "forwards" }}>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground mb-1">
                      Email
                    </h4>
                    <p className="text-sm text-muted-foreground break-all">
                      {personalInfo.email}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 h-auto p-0 text-primary hover:text-primary/80"
                      asChild
                    >
                      <a href={`mailto:${personalInfo.email}`}>
                        Send Email →
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-background border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 opacity-0 animate-in" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground mb-1">
                      Phone
                    </h4>
                    <p className="text-sm text-muted-foreground break-all">
                      {personalInfo.phone}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 h-auto p-0 text-primary hover:text-primary/80"
                      asChild
                    >
                      <a href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}>
                        Call Now →
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Publication */}
              {personalInfo.publication && (
                <div className="bg-background border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 opacity-0 animate-in" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                      <ExternalLink className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-1">
                        Publication
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Learn more about my published work.
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 h-auto p-0 text-primary hover:text-primary/80"
                        asChild
                      >
                        <a
                          href={personalInfo.publication}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Read Publication →
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Resume */}
              {personalInfo.resumeUrl && (
                <div className="bg-background border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 opacity-0 animate-in" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                      <Download className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-1">
                        Resume
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Download my latest resume.
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 h-auto p-0 text-primary hover:text-primary/80"
                        asChild
                      >
                        <a href={personalInfo.resumeUrl} download>
                          Download Resume →
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* LinkedIn */}
              <div className="bg-background border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 opacity-0 animate-in" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                    <Linkedin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground mb-1">
                      LinkedIn
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Connect with me professionally
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 h-auto p-0 text-primary hover:text-primary/80"
                      asChild
                    >
                      <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit Profile →
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Publication */}
              {personalInfo.publication && (
                <div className="bg-background border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 opacity-0 animate-in" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                      <ExternalLink className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-1">
                        Publication
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Learn more about my published work.
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 h-auto p-0 text-primary hover:text-primary/80"
                        asChild
                      >
                        <a
                          href={personalInfo.publication}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Read Publication →
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* GitHub */}
              <div className="bg-background border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 opacity-0 animate-in" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                    <Github className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground mb-1">
                      GitHub
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Check out my projects
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 h-auto p-0 text-primary hover:text-primary/80"
                      asChild
                    >
                      <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View GitHub →
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Message */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg text-center opacity-0 animate-in" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              <p className="text-sm text-muted-foreground">
                I'm always interested in hearing about new projects and opportunities. I'll get back to you as soon as possible!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

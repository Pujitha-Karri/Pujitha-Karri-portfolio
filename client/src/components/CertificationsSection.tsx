import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { CertificationCard } from "./CertificationCard";
import { Button } from "@/components/ui/button";
import { certificationsData, certificationCategories } from "@/data/portfolio";

export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCertifications = selectedCategory
    ? certificationsData.filter(cert => cert.category === selectedCategory)
    : certificationsData;

  const categoriesWithCerts = certificationCategories.filter(cat =>
    certificationsData.some(cert => cert.category === cat)
  );

  return (
    <section id="certifications" className="py-20 bg-card/50">
      <div className="container max-w-6xl">
        <SectionHeading
          title="Certifications"
          subtitle="Professional credentials and course completions"
        />

        {/* Category Filters */}
        {categoriesWithCerts.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              size="sm"
            >
              All
            </Button>
            {categoriesWithCerts.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        )}

        {/* Certifications Grid */}
        {filteredCertifications.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertifications.map((cert, index) => (
              <div
                key={cert.id}
                className="opacity-0 animate-in"
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
              >
                <CertificationCard
                  title={cert.title}
                  issuer={cert.issuer}
                  date={cert.date}
                  category={cert.category}
                  credentialLink={cert.credentialLink}
                  certificateUrl={cert.certificateUrl}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No certifications in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { Button } from "@/components/ui/button";
import { galleryData, galleryCategories } from "@/data/portfolio";
import { X } from "lucide-react";

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = selectedCategory
    ? galleryData.filter(item => item.category === selectedCategory)
    : galleryData;

  const categoriesWithImages = galleryCategories.filter(cat =>
    galleryData.some(item => item.category === cat)
  );

  if (galleryData.length === 0) {
    return (
      <section id="gallery" className="py-20 bg-background">
        <div className="container max-w-6xl">
          <SectionHeading
            title="Journey in Frames"
            subtitle="Photos and moments from my journey"
          />
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Gallery photos will be added soon.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container max-w-6xl">
        <SectionHeading
          title="Journey in Frames"
          subtitle="Photos and moments from my journey"
        />

        <div className="mb-8 rounded-3xl border border-border/50 bg-background/80 p-6 text-sm text-foreground/80 shadow-sm">
          <p className="font-semibold text-foreground mb-2">How to update gallery photos</p>
          <p className="leading-6">
            Replace the sample gallery files in <code className="rounded bg-muted px-1 py-0.5">client/public/images/</code>, then update the image paths in <code className="rounded bg-muted px-1 py-0.5">client/src/data/portfolio.ts</code>.
          </p>
        </div>

        {/* Category Filters */}
        {categoriesWithImages.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              size="sm"
            >
              All
            </Button>
            {categoriesWithImages.map(category => (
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

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-max">
          {filteredImages.map((item, index) => (
            <div
              key={item.id}
              className="group relative bg-card border border-border/50 rounded-lg overflow-hidden cursor-pointer hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 opacity-0 animate-in"
              onClick={() => setSelectedImage(item.imageUrl)}
              style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "forwards" }}
            >
              <img
                src={item.imageUrl}
                alt={item.caption}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-white font-semibold text-sm">
                    {item.caption}
                  </p>
                  {item.date && (
                    <p className="text-white/70 text-xs">
                      {item.date}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No photos in this category yet.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <img
              src={selectedImage}
              alt="Gallery"
              className="w-full h-auto rounded-lg"
              onClick={e => e.stopPropagation()}
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

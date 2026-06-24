"use client";

import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from "@/data/gallery";
import { FadeIn } from "@/components/ui/FadeIn";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("alle");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "alle") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) =>
      item.categories.includes(activeFilter),
    );
  }, [activeFilter]);

  const openLightbox = (item: GalleryItem) => {
    const index = filteredItems.findIndex((i) => i.id === item.id);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const goToPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1,
    );
  };

  const goToNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1,
    );
  };

  const currentItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="galerie" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Galerie"
          title="Unsere Kreationen"
          subtitle="Eine Auswahl unserer handgefertigten Arbeiten – jede Bestellung ist ein Unikat."
        />

        <FadeIn>
          <div className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3">
            {GALLERY_FILTERS.map((filter) => (
              <button
                key={filter.id}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-sm ${
                  activeFilter === filter.id
                    ? "bg-dark text-cream shadow-md"
                    : "bg-blush/50 text-taupe hover:bg-rose-beige hover:text-dark"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="masonry-item"
              >
                <button
                  onClick={() => openLightbox(item)}
                  className="group relative w-full overflow-hidden rounded-2xl shadow-md shadow-blush/20 transition-all duration-500 hover:shadow-xl hover:shadow-dusty-rose/30"
                >
                  <div
                    className={`relative w-full ${
                      item.aspect === "tall"
                        ? "aspect-[3/4]"
                        : item.aspect === "wide"
                          ? "aspect-[16/10]"
                          : "aspect-square"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-dark/60 via-dark/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="w-full p-4 text-left font-display text-lg text-cream">
                      {item.title}
                    </p>
                  </div>
                  <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream/80 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <svg className="h-4 w-4 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {currentItem && (
        <Lightbox
          isOpen={lightboxIndex !== null}
          onClose={closeLightbox}
          src={currentItem.src}
          alt={currentItem.alt}
          title={currentItem.title}
          onPrev={goToPrev}
          onNext={goToNext}
          hasPrev={filteredItems.length > 1}
          hasNext={filteredItems.length > 1}
        />
      )}
    </section>
  );
}

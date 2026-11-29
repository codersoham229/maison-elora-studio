"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/data/salonData";
import { GalleryItem } from "@/types/salon";
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Camera } from "lucide-react";

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["All", "Hair", "Color", "Facial & Skin", "Bridal", "Studio Sanctuary"];

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, showNext, showPrev]);

  const currentItem: GalleryItem | undefined =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : undefined;

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-elora-noir text-elora-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-elora-champagne font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Anthology</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-elora-ivory font-light tracking-tight">
            The Atelier <span className="italic font-normal text-elora-champagne-light">Gallery</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-elora-cream/70 font-light leading-relaxed">
            A curated portfolio of editorial hair architecture, bespoke dimensional coloring, and our architectural studio sanctuary in Indiranagar.
          </p>
        </div>

        {/* Gallery Filter Categories */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 mb-8 gap-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 sm:px-4 py-1.5 text-xs uppercase tracking-editorial font-medium whitespace-nowrap transition-all duration-200 border ${
                  isActive
                    ? "bg-elora-champagne text-elora-noir border-elora-champagne font-semibold shadow-sm"
                    : "bg-elora-noir-card text-elora-cream/70 hover:text-elora-cream border-elora-champagne/20 hover:border-elora-champagne/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative aspect-[4/5] bg-elora-noir-card border border-elora-champagne/20 overflow-hidden cursor-pointer shadow-luxury-dark"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openLightbox(index);
                }
              }}
              aria-label={`View ${item.title}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-elora-noir via-elora-noir/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-elora-noir/80 backdrop-blur-sm border border-elora-champagne/40 flex items-center justify-center text-elora-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-4 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[9px] uppercase tracking-widest text-elora-champagne block mb-0.5">
                  {item.category} {item.stylistCredit && `• By ${item.stylistCredit}`}
                </span>
                <h3 className="font-serif text-base text-elora-ivory group-hover:text-elora-champagne-light transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && currentItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-elora-noir/95 backdrop-blur-md p-4 sm:p-8 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery Image Lightbox"
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 p-2.5 text-elora-cream hover:text-elora-champagne bg-elora-noir/60 rounded-full border border-elora-champagne/30 transition-colors focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={showPrev}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-2.5 text-elora-cream hover:text-elora-champagne bg-elora-noir/60 hover:bg-elora-noir rounded-full border border-elora-champagne/30 transition-all focus:outline-none"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={showNext}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-2.5 text-elora-cream hover:text-elora-champagne bg-elora-noir/60 hover:bg-elora-noir rounded-full border border-elora-champagne/30 transition-all focus:outline-none"
              aria-label="Next Image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="max-w-4xl w-full flex flex-col items-center">
              <div className="relative w-full max-h-[70vh] aspect-[4/3] sm:aspect-[16/10] bg-black border border-elora-champagne/30 overflow-hidden shadow-2xl">
                <Image
                  src={currentItem.image}
                  alt={currentItem.title}
                  fill
                  priority
                  sizes="(max-width: 1200px) 90vw, 1000px"
                  className="object-contain object-center"
                />
              </div>

              <div className="w-full bg-elora-noir-card border-x border-b border-elora-champagne/20 p-4 sm:p-5 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-1">
                <div>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-elora-champagne">
                    <Camera className="w-3 h-3" />
                    <span>{currentItem.category}</span>
                    {currentItem.stylistCredit && (
                      <span className="text-elora-taupe-light">• Stylist: {currentItem.stylistCredit}</span>
                    )}
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl text-elora-ivory mt-0.5">
                    {currentItem.title}
                  </h4>
                </div>

                <div className="text-right flex-shrink-0 text-xs text-elora-taupe font-mono">
                  {lightboxIndex + 1} / {filteredItems.length}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

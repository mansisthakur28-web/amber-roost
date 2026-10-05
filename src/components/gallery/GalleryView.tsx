"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { galleryImages, GalleryImage } from "@/data/gallery";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";

export function GalleryView() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const categories = [
    { id: "all", label: "All Photographs" },
    { id: "interior", label: "Interiors & Verandah" },
    { id: "coffee", label: "Coffee & Brewing" },
    { id: "food", label: "Sourdough & Food" },
    { id: "atmosphere", label: "Atmosphere" },
  ];

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const currentLightboxImage =
    lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  const showNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  }, [lightboxIndex, filteredImages.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + filteredImages.length) % filteredImages.length
      );
    }
  }, [lightboxIndex, filteredImages.length]);

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        showNext();
      } else {
        showPrev();
      }
    }
    touchStartXRef.current = null;
  };

  // Keyboard navigation & body scroll locking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, showNext, showPrev]);

  return (
    <div className="w-full space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setActiveCategory(cat.id);
              setLightboxIndex(null);
            }}
            className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide transition-all ${
              activeCategory === cat.id
                ? "bg-espresso-900 text-cream-50 font-medium shadow-sm"
                : "bg-cream-200/60 text-espresso-800 hover:bg-cream-200"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Editorial Masonry-Style Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {filteredImages.map((image, idx) => (
          <div
            key={image.id}
            onClick={() => setLightboxIndex(idx)}
            className="group relative rounded-xl sm:rounded-2xl overflow-hidden border border-espresso-900/10 shadow-subtle hover:shadow-card cursor-pointer bg-cream-200 transition-all"
          >
            <div
              className={`relative w-full ${
                image.aspect === "portrait"
                  ? "aspect-[3/4]"
                  : image.aspect === "square"
                  ? "aspect-square"
                  : "aspect-[16/11]"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-espresso-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="p-3 rounded-full bg-cream-50/90 text-espresso-950 shadow-sm">
                  <Eye className="w-5 h-5" />
                </span>
              </div>
            </div>

            <div className="p-4 bg-cream-50 border-t border-espresso-900/5">
              <p className="font-serif text-sm text-espresso-950">
                {image.caption}
              </p>
              <span className="text-[11px] uppercase tracking-wider text-espresso-500 font-sans mt-1 block">
                {image.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Overlay */}
      {currentLightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-espresso-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-cream-200 max-w-6xl w-full mx-auto pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-amberGold-400">
              {lightboxIndex! + 1} / {filteredImages.length} · {currentLightboxImage.category}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              className="p-2.5 rounded-full bg-espresso-900/80 text-cream-50 hover:bg-espresso-800 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close Lightbox (Escape)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Container with Prev/Next Controls */}
          <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto px-2">
            {/* Prev Button */}
            <button
              type="button"
              onClick={showPrev}
              className="absolute left-1 sm:left-4 z-10 p-2.5 sm:p-3 rounded-full bg-espresso-900/80 text-cream-50 hover:bg-espresso-800 transition-colors shadow-md min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Previous image (Left Arrow)"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox Active Image */}
            <div className="relative max-h-[75vh] w-full h-full flex items-center justify-center">
              <div className="relative w-full h-[70vh] max-w-4xl">
                <Image
                  src={currentLightboxImage.src}
                  alt={currentLightboxImage.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={showNext}
              className="absolute right-1 sm:right-4 z-10 p-2.5 sm:p-3 rounded-full bg-espresso-900/80 text-cream-50 hover:bg-espresso-800 transition-colors shadow-md min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Next image (Right Arrow)"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption Bar */}
          <div className="max-w-6xl w-full mx-auto pt-4 text-center">
            <p className="font-serif text-base sm:text-lg text-cream-100">
              {currentLightboxImage.caption}
            </p>
            <p className="text-xs text-cream-400 font-sans mt-1">
              Press Escape to close · Swipe or use arrow keys to navigate
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

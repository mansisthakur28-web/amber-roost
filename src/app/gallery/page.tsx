import React from "react";
import { Metadata } from "next";
import { GalleryView } from "@/components/gallery/GalleryView";
import { cafeConfig } from "@/data/cafe";
import { Camera, Instagram, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Atmosphere & Gallery | Visual Dispatches from The Amber Roost",
  description:
    "Explore photography of our garden verandah, morning manual espresso pulls, freshly baked sourdough loaves, and quiet reading corners in Bhopal.",
};

export default function GalleryPage() {
  return (
    <div className="py-12 sm:py-16 bg-cream-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium uppercase tracking-wider text-terracotta-600 bg-cream-200/80 border border-espresso-900/10">
            <Camera className="w-3.5 h-3.5" />
            Visual Archive
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-normal tracking-tight">
            Atmosphere &amp; Space
          </h1>
          <p className="font-sans text-sm sm:text-base text-espresso-700 leading-relaxed">
            A photographic journal of our sunlit verandah, the early morning roaster hum,
            naturally fermented loaves, and quiet corners for slow afternoons.
          </p>
        </div>

        {/* Gallery Component */}
        <GalleryView />

        {/* Instagram Footer Note */}
        <div className="mt-16 text-center border-t border-espresso-900/10 pt-10">
          <p className="text-sm font-sans text-espresso-700">
            Tag us in your moments at the roost:
          </p>
          <a
            href={cafeConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-serif text-lg sm:text-xl text-espresso-950 hover:text-terracotta-500 transition-colors mt-1 min-h-[44px] py-1"
          >
            <Instagram className="w-5 h-5 text-terracotta-500 shrink-0" />
            <span>{cafeConfig.social.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}

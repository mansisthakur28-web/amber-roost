import React from "react";
import Image from "next/image";
import { cafeConfig } from "@/data/cafe";
import { Instagram, ArrowUpRight } from "lucide-react";

export function InstagramGrid() {
  const feedImages = [
    {
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
      alt: "Morning espresso on our teak verandah",
    },
    {
      src: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80",
      alt: "Flat white rosetta pour",
    },
    {
      src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
      alt: "Freshly baked sourdough boules",
    },
    {
      src: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
      alt: "Molten Basque cheesecake slice",
    },
    {
      src: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
      alt: "Citrus cold brew tonic",
    },
    {
      src: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
      alt: "Avocado tartine on toasted sourdough",
    },
  ];

  return (
    <section className="py-20 bg-cream-50 border-b border-espresso-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans">
              Follow The Roost
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso-950 font-normal mt-1">
              Visual dispatches from the brew bar
            </h2>
          </div>
          <a
            href={cafeConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium text-espresso-900 hover:text-terracotta-500 transition-colors"
          >
            <Instagram className="w-4 h-4 text-terracotta-500" />
            <span>{cafeConfig.social.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* 6 Grid items */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {feedImages.map((img, i) => (
            <a
              key={i}
              href={cafeConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden border border-espresso-900/10 block shadow-subtle"
              aria-label={`View post on Instagram`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-espresso-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-6 h-6 text-cream-50" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

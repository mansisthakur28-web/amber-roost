import React from "react";
import Image from "next/image";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { Navigation, MessageCircle, ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32 bg-espresso-950 text-cream-50">
      {/* Background Texture & Soft Overlay */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80"
          alt="Warm cafe ambience"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/90 to-espresso-950/70" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <span className="text-xs uppercase tracking-widest text-amberGold-400 font-semibold font-sans block">
          Open Daily from 8:00 AM
        </span>

        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-cream-50">
          Come by for a cup.
        </h2>

        <p className="font-sans text-base sm:text-lg text-cream-200/90 max-w-2xl mx-auto leading-relaxed">
          Whether you need a quick double shot before your morning meeting, an afternoon with a book
          in the garden, or a late slice of Basque cheesecake, our doors are open.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
          <a
            href={cafeConfig.googleMaps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cream-50 text-espresso-950 font-sans text-sm font-semibold hover:bg-terracotta-400 hover:text-white transition-all shadow-float w-full sm:w-auto min-h-[44px]"
          >
            <Navigation className="w-4 h-4 text-espresso-900 group-hover:text-white" />
            <span>Get Directions</span>
          </a>

          <a
            href={createGeneralWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-cream-200/30 text-cream-50 font-sans text-sm font-medium hover:border-cream-50 hover:bg-white/5 transition-colors w-full sm:w-auto min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Order on WhatsApp</span>
          </a>
        </div>

        <p className="text-xs text-cream-400/60 font-sans pt-4">
          {cafeConfig.address.line1} · {cafeConfig.address.area}, {cafeConfig.address.city}
        </p>
      </div>
    </section>
  );
}

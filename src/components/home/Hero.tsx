import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { ArrowRight, MapPin, Sparkles, Clock } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-100 pt-8 pb-16 lg:py-20 border-b border-espresso-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            {/* Eyebrow & Status */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium uppercase tracking-wider text-espresso-800 bg-cream-200/80 border border-espresso-900/10">
                <Sparkles className="w-3.5 h-3.5 text-terracotta-500" />
                Artisan Roastery & Kitchen
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-sans text-espresso-700">
                <Clock className="w-3.5 h-3.5 text-sage-600" />
                Open Today: 8:00 AM – 10:30 PM
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] text-espresso-950 font-normal leading-[1.1] sm:leading-[1.08] tracking-tight">
              Coffee, conversations &amp; slow afternoons.
            </h1>

            {/* Editorial Lead Paragraph */}
            <p className="font-sans text-sm sm:text-base lg:text-lg text-espresso-700 leading-relaxed max-w-xl">
              A sunlit retreat in Arera Colony serving small-batch single-origin Arabica,
              36-hour cold-fermented sourdough, and honest food crafted without shortcuts.
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-espresso-900 text-cream-50 font-sans text-sm font-medium hover:bg-terracotta-500 transition-all duration-200 shadow-sm w-full sm:w-auto min-h-[44px]"
              >
                <span>Explore Menu Book</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={createGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-espresso-900/30 text-espresso-900 font-sans text-sm font-medium hover:border-espresso-900 hover:bg-cream-200/50 transition-colors w-full sm:w-auto min-h-[44px]"
              >
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Location & Quick Directions */}
            <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-sans text-espresso-600">
              <MapPin className="w-4 h-4 text-terracotta-500 shrink-0" />
              <span>
                {cafeConfig.address.line1}, {cafeConfig.address.area}, {cafeConfig.address.city}
              </span>
              <span className="text-espresso-400">·</span>
              <a
                href={cafeConfig.googleMaps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-espresso-950 transition-colors whitespace-nowrap"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Image */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card border border-espresso-900/10">
                <Image
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85"
                  alt="Warm interior of The Amber Roost cafe with natural light and rustic wooden tables"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/40 via-transparent to-transparent" />
                
                {/* Floating Micro-Badge */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-cream-50/95 backdrop-blur-sm p-3 sm:p-3.5 rounded-xl border border-espresso-900/10 shadow-sm flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-espresso-900 font-sans">
                      Western Ghats Harvest
                    </p>
                    <p className="text-[11px] text-espresso-600 font-sans">
                      100% Shade-Grown Arabica · Roasted In-House
                    </p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>

              {/* Offset Accent Card */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 bg-cream-50 p-4 rounded-xl border border-espresso-900/10 shadow-float max-w-[210px]">
                <p className="font-serif text-lg font-bold text-espresso-900 leading-tight">
                  36h Ferment
                </p>
                <p className="text-xs text-espresso-600 mt-1 font-sans">
                  Wild sourdough loaves baked fresh every morning at dawn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

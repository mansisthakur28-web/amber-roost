import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AtmosphereSection() {
  return (
    <section className="py-20 lg:py-28 bg-cream-100 border-b border-espresso-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <div className="max-w-3xl mb-14">
          <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans">
            The Space &amp; Ritual
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-950 font-normal mt-3 leading-tight">
            Your corner for slow mornings, late conversations, and really good coffee.
          </h2>
          <p className="font-sans text-base text-espresso-700 mt-4 leading-relaxed">
            Thoughtfully planned around natural sunlight, warm local sal wood, unglazed ceramic ware,
            and leafy outdoor pockets. Whether you bring a notebook, a colleague, or a friend, the space
            adapts to your pace.
          </p>
        </div>

        {/* Overlapping Asymmetric Photography Triad */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Main Large Shot (7 cols) */}
          <div className="md:col-span-7 relative">
            <div className="relative aspect-[16/11] rounded-2xl overflow-hidden shadow-card border border-espresso-900/10">
              <Image
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85"
                alt="Green garden verandah seating at The Amber Roost cafe in Bhopal"
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-espresso-600 font-sans gap-1">
              <span>The Garden Verandah · Dappled Morning Sunlight</span>
              <span className="text-amberGold-600 font-medium">8:00 AM – 11:30 PM</span>
            </div>
          </div>

          {/* Two Stacked Accent Shots (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-subtle border border-espresso-900/10">
              <Image
                src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=85"
                alt="Cozy library reading corner with comfortable armchair"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-espresso-950/80 backdrop-blur-sm text-cream-50 text-[11px] font-sans px-2.5 py-1 rounded">
                Quiet Library &amp; Work Nook
              </div>
            </div>

            <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-subtle border border-espresso-900/10">
              <Image
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=85"
                alt="Espresso bar at The Amber Roost"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-espresso-950/80 backdrop-blur-sm text-cream-50 text-[11px] font-sans px-2.5 py-1 rounded">
                The Roasting &amp; Brew Bar
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Link */}
        <div className="pt-10 flex sm:justify-end">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium text-espresso-900 hover:text-terracotta-500 transition-colors group"
          >
            <span>View the full photography gallery (12 images)</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

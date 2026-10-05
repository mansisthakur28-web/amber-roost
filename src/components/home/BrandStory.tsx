import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cafeConfig } from "@/data/cafe";
import { ArrowRight } from "lucide-react";

export function BrandStory() {
  return (
    <section className="py-20 lg:py-28 bg-cream-100 border-b border-espresso-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Imagery */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-card border border-espresso-900/10">
              <Image
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=85"
                alt="Slow drip V60 manual coffee extraction at The Amber Roost"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            
            {/* Small offset visual detail */}
            <div className="hidden sm:block absolute -top-6 -right-6 w-32 h-32 rounded-full border border-terracotta-400/30 -z-0 pointer-events-none" />
            <div className="absolute bottom-2 right-2 sm:-bottom-6 sm:-right-4 bg-espresso-900 text-cream-50 p-3 sm:p-4 rounded-xl shadow-float max-w-[180px] sm:max-w-[200px]">
              <span className="text-xs uppercase tracking-widest text-amberGold-400 font-semibold block">
                Philosophy
              </span>
              <p className="text-xs font-sans text-cream-200 mt-1 leading-snug">
                Patience over speed. Fresh beans over commercial blends.
              </p>
            </div>
          </div>

          {/* Editorial Text Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans">
              Welcome to {cafeConfig.name}
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-espresso-950 font-normal leading-[1.15]">
              &ldquo;Good coffee deserves good company.&rdquo;
            </h2>

            <div className="space-y-4 font-sans text-base text-espresso-700 leading-relaxed max-w-2xl">
              <p>
                {cafeConfig.storyP1}
              </p>
              <p>
                {cafeConfig.storyP2}
              </p>
              <p className="text-espresso-800 font-medium">
                {cafeConfig.storyP3}
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-sans font-semibold text-espresso-950 hover:text-terracotta-500 transition-colors group"
              >
                <span>Discover our origins, sourcing &amp; craft</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

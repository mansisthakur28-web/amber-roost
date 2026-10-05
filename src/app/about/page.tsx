import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { Coffee, Wheat, Heart, Sparkles, ArrowRight, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story & Coffee Craft | The Amber Roost Bhopal",
  description:
    "Learn about our journey, our shade-grown coffee sourcing from the Western Ghats, 36-hour wild sourdough baking, and the slow food philosophy behind The Amber Roost in Arera Colony, Bhopal.",
};

export default function AboutPage() {
  const values = [
    {
      icon: Coffee,
      title: "Direct-Trade Specialty Beans",
      desc: "We work directly with third-generation family estates in Chikmagalur and Biligirirangana Hills. Beans are grown under native shade trees, hand-picked at peak ripeness, and roasted in small 3kg batches in-house to protect their delicate sweetness.",
    },
    {
      icon: Wheat,
      title: "Patience in Every Loaf",
      desc: "Our sourdough undergoes 36 hours of cold fermentation. We never add commercial dry yeast, preservatives, or chemical improvers. Just unbleached flour, water, mineral salt, and our wild sourdough starter leaven.",
    },
    {
      icon: Heart,
      title: "Hospitality Without Pretence",
      desc: "Specialty coffee can sometimes feel intimidating. We believe the opposite: every guest should feel welcomed, whether they are tasting their first pour-over or seeking a familiar comforting cappuccino.",
    },
    {
      icon: Sparkles,
      title: "A Space for Slowness",
      desc: "In an era of rushed takeaways, we intentionally built deep wooden verandahs, comfortable library seating, natural foliage, and gentle acoustic environments that invite you to stay as long as you wish.",
    },
  ];

  return (
    <div className="py-12 sm:py-16 bg-cream-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
        {/* Hero Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium uppercase tracking-wider text-terracotta-600 bg-cream-200/80 border border-espresso-900/10">
              Our Journey · Estd. 2022
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-normal leading-[1.1] tracking-tight">
              A celebration of patience, slow mornings, and honest craft.
            </h1>
            <p className="font-sans text-base sm:text-lg text-espresso-700 leading-relaxed max-w-xl">
              The Amber Roost began as a small home roaster experiment in Arera Colony. Today, it stands
              as a quiet sanctuary where coffee beans and sourdough breads are given the time they truly deserve.
            </p>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card border border-espresso-900/10">
              <Image
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85"
                alt="Fresh artisanal sourdough bread at The Amber Roost"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute bottom-2 left-2 sm:-bottom-4 sm:-left-4 bg-espresso-900 text-cream-50 p-3 sm:p-4 rounded-xl shadow-float max-w-[190px] sm:max-w-[220px]">
              <p className="font-serif text-sm sm:text-base text-cream-100 italic">
                &ldquo;Time is our most important ingredient.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Narrative Section */}
        <div className="bg-cream-50 p-6 sm:p-14 rounded-2xl sm:rounded-3xl border border-espresso-900/10 shadow-subtle space-y-6 sm:space-y-8 max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans block text-center">
            The Philosophy
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-espresso-950 font-normal text-center leading-snug">
            Why we roast small and ferment slow.
          </h2>

          <div className="space-y-6 font-sans text-sm sm:text-base text-espresso-700 leading-relaxed">
            <p>
              When we opened our doors on Plot 14 in Arera Colony, Bhopal, we wanted to challenge the
              prevailing commercial cafe culture. Most commercial coffee in India is darkly over-roasted
              to mask inferior defects, and standard breads rely on commercial improvers and fast yeast
              to rise in under two hours.
            </p>
            <p>
              We took the slower, harder path. We partnered with heritage coffee estates in Chikmagalur
              who practice regenerative organic agriculture under the canopy of silver oak and wild fig
              trees. Because their coffee is grown at high altitudes (1,200m+), the coffee cherries mature
              slowly, accumulating rich natural complex sugars.
            </p>
            <p>
              In our bakery, we honor the ancient tradition of natural sourdough. Every boule, tartine,
              and croissant is proofed for at least 36 hours. This slow cold fermentation breaks down complex
              gluten proteins, unlocks deep nutty aromas, and results in bread that is gentle on digestion.
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans">
              Our Core Pillars
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso-950 font-normal mt-2">
              What we stand for every single day.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className="bg-cream-50 p-6 sm:p-8 rounded-2xl border border-espresso-900/10 shadow-subtle space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-cream-200/60 border border-espresso-900/10 flex items-center justify-center text-terracotta-500">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl text-espresso-950 font-normal">
                      {v.title}
                    </h3>
                    <p className="font-sans text-sm text-espresso-700 leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Location & Visit Invitation */}
        <div className="bg-espresso-950 text-cream-50 p-6 sm:p-14 rounded-2xl sm:rounded-3xl text-center space-y-6 max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-amberGold-400 font-semibold font-sans">
            Come Experience It
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl font-normal text-cream-50">
            A warm table is waiting for you.
          </h3>
          <p className="font-sans text-sm text-cream-200/80 max-w-md mx-auto leading-relaxed">
            Located in Arera Colony, Bhopal, just opposite Silver Birch Park. Drop by any day of the week
            between 8:00 AM and 10:30 PM.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-cream-50 text-espresso-950 font-sans text-xs uppercase tracking-wider font-semibold hover:bg-terracotta-400 hover:text-white transition-colors w-full sm:w-auto min-h-[44px]"
            >
              <span>Explore The Menu Book</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={cafeConfig.googleMaps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-cream-200/30 text-cream-50 font-sans text-xs uppercase tracking-wider font-medium hover:border-cream-50 transition-colors w-full sm:w-auto min-h-[44px]"
            >
              <MapPin className="w-4 h-4 text-amberGold-400" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

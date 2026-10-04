import React from "react";
import { cafeConfig } from "@/data/cafe";
import { Clock, MapPin, Phone, Wifi, Sun, Heart, Car } from "lucide-react";

export function QuickInfoBar() {
  return (
    <section className="bg-cream-50 border-b border-espresso-900/10 py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
          {/* Item 1: Open Today */}
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-cream-200/60 text-terracotta-500 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-sans uppercase tracking-widest text-espresso-600 font-semibold">
                Open Today
              </p>
              <p className="font-serif text-base text-espresso-900 font-medium">
                8:00 AM – 10:30 PM
              </p>
              <p className="text-xs text-espresso-600 mt-0.5 font-sans">
                Weekend late hours until 11:30 PM
              </p>
            </div>
          </div>

          {/* Item 2: Location */}
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-cream-200/60 text-terracotta-500 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-sans uppercase tracking-widest text-espresso-600 font-semibold">
                Location
              </p>
              <p className="font-serif text-base text-espresso-900 font-medium">
                E-4, Arera Colony
              </p>
              <a
                href={cafeConfig.googleMaps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-terracotta-500 hover:underline mt-0.5 inline-block font-sans"
              >
                Opposite Silver Birch Park →
              </a>
            </div>
          </div>

          {/* Item 3: Direct Call */}
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-cream-200/60 text-terracotta-500 shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-sans uppercase tracking-widest text-espresso-600 font-semibold">
                Call to Order / Inquire
              </p>
              <a
                href={`tel:${cafeConfig.phone}`}
                className="font-serif text-base text-espresso-900 font-medium hover:text-terracotta-500 transition-colors"
              >
                {cafeConfig.displayPhone}
              </a>
              <p className="text-xs text-espresso-600 mt-0.5 font-sans">
                Table bookings &amp; takeaway
              </p>
            </div>
          </div>

          {/* Item 4: Atmosphere Highlights */}
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-cream-200/60 text-terracotta-500 shrink-0">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-sans uppercase tracking-widest text-espresso-600 font-semibold">
                Atmosphere &amp; Space
              </p>
              <div className="flex flex-wrap gap-x-2 gap-y-1 mt-1 text-xs text-espresso-700 font-sans">
                <span className="flex items-center gap-1">
                  <Sun className="w-3 h-3 text-amberGold-600" /> Verandah
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Wifi className="w-3 h-3 text-sage-600" /> Fast Wi-Fi
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Heart className="w-3 h-3 text-rose-500" /> Pet Friendly
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Car className="w-3 h-3 text-espresso-600" /> Parking
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

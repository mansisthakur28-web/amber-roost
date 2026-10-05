import React from "react";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { MapPin, Navigation, MessageCircle, Clock, Phone, Car } from "lucide-react";

export function LocationSection() {
  return (
    <section className="py-20 lg:py-24 bg-cream-100 border-b border-espresso-900/10" id="location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Location Details Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans">
              Visit Us in Bhopal
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-950 font-normal">
              Find your table at The Roost.
            </h2>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-terracotta-500 shrink-0 mt-0.5" />
                <div className="font-sans text-sm text-espresso-800">
                  <p className="font-semibold text-espresso-950 text-base">
                    {cafeConfig.address.line1}
                  </p>
                  <p>{cafeConfig.address.line2}</p>
                  <p>
                    {cafeConfig.address.area}, {cafeConfig.address.city}, {cafeConfig.address.state} — {cafeConfig.address.postalCode}
                  </p>
                  <p className="text-xs text-amberGold-600 mt-1 font-medium">
                    Landmark: {cafeConfig.address.landmark}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-terracotta-500 shrink-0 mt-0.5" />
                <div className="font-sans text-sm text-espresso-800 space-y-1">
                  {cafeConfig.hours.map((h, i) => (
                    <div key={i} className="flex justify-between gap-6">
                      <span className="text-espresso-600">{h.days}:</span>
                      <span className="font-medium text-espresso-950">{h.time}</span>
                    </div>
                  ))}
                  <p className="text-xs text-sage-700">{cafeConfig.holidayHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Car className="w-5 h-5 text-terracotta-500 shrink-0 mt-0.5" />
                <p className="font-sans text-sm text-espresso-700">
                  Dedicated customer parking available directly outside the cafe gate.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-4">
              <a
                href={cafeConfig.googleMaps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-espresso-900 text-cream-50 font-sans text-sm font-medium hover:bg-terracotta-500 transition-colors shadow-sm w-full sm:w-auto min-h-[44px]"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={createGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full border border-espresso-900/30 text-espresso-900 font-sans text-sm font-medium hover:border-espresso-900 hover:bg-cream-200/50 transition-colors w-full sm:w-auto min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={`tel:${cafeConfig.phone}`}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full border border-espresso-900/10 text-espresso-800 font-sans text-sm font-medium hover:bg-cream-200/50 transition-colors w-full sm:w-auto min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-espresso-600" />
                <span>Call {cafeConfig.displayPhone}</span>
              </a>
            </div>
          </div>

          {/* Map Display Column */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-espresso-900/15 shadow-card bg-cream-200">
              <iframe
                title="The Amber Roost Cafe Location Map"
                src={cafeConfig.googleMaps.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "sepia(10%) contrast(95%)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
              <div className="absolute bottom-3 right-3">
                <a
                  href={cafeConfig.googleMaps.locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cream-50/95 text-espresso-900 text-xs px-3 py-1.5 rounded-lg shadow-sm border border-espresso-900/10 font-sans font-medium hover:bg-cream-100 transition-colors"
                >
                  View full map →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { MapPin, Phone, MessageSquare, Mail, Clock, Car, Navigation, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Location | The Amber Roost Bhopal",
  description:
    "Find our address, opening hours, contact numbers, and directions to The Amber Roost cafe in Arera Colony, Bhopal.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 bg-cream-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium uppercase tracking-wider text-terracotta-600 bg-cream-200/80 border border-espresso-900/10">
            <MapPin className="w-3.5 h-3.5" />
            Visit &amp; Inquire
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-normal tracking-tight">
            Find Us in Arera Colony
          </h1>
          <p className="font-sans text-sm sm:text-base text-espresso-700 leading-relaxed">
            We are nestled opposite Silver Birch Park in E-4, Arera Colony, Bhopal.
            Drop in for a cup or connect with us directly.
          </p>
        </div>

        {/* 2-Column Layout: Details & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Business Info & Actions */}
          <div className="lg:col-span-6 space-y-8">
            {/* Quick Action Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={createGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cream-50 p-5 rounded-xl border border-espresso-900/10 shadow-subtle hover:border-espresso-900/30 transition-all flex items-center gap-3.5"
              >
                <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-800">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-espresso-600 font-sans block">
                    Instant Chat
                  </span>
                  <span className="font-serif text-base text-espresso-950 font-medium">
                    WhatsApp Us
                  </span>
                </div>
              </a>

              <a
                href={`tel:${cafeConfig.phone}`}
                className="bg-cream-50 p-5 rounded-xl border border-espresso-900/10 shadow-subtle hover:border-espresso-900/30 transition-all flex items-center gap-3.5"
              >
                <div className="p-2.5 rounded-lg bg-terracotta-100 text-terracotta-700">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-espresso-600 font-sans block">
                    Voice Call
                  </span>
                  <span className="font-serif text-base text-espresso-950 font-medium">
                    {cafeConfig.displayPhone}
                  </span>
                </div>
              </a>
            </div>

            {/* Address & Hours Cards */}
            <div className="bg-cream-50 p-5 sm:p-8 rounded-2xl border border-espresso-900/10 shadow-subtle space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-terracotta-500 shrink-0 mt-0.5" />
                <div className="font-sans text-sm text-espresso-800">
                  <h3 className="font-serif text-lg text-espresso-950 font-semibold mb-1">
                    Cafe Address
                  </h3>
                  <p>{cafeConfig.address.line1}</p>
                  <p>{cafeConfig.address.line2}</p>
                  <p>
                    {cafeConfig.address.area}, {cafeConfig.address.city}, {cafeConfig.address.state} — {cafeConfig.address.postalCode}
                  </p>
                  <p className="text-xs text-amberGold-600 mt-2 font-medium">
                    Landmark: {cafeConfig.address.landmark}
                  </p>
                  <div className="pt-3">
                    <a
                      href={cafeConfig.googleMaps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-terracotta-600 font-semibold hover:underline min-h-[36px] py-1"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get driving / walking directions</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-t border-espresso-900/10 pt-6 flex items-start gap-4">
                <Clock className="w-5 h-5 text-terracotta-500 shrink-0 mt-0.5" />
                <div className="font-sans text-sm text-espresso-800 space-y-1">
                  <h3 className="font-serif text-lg text-espresso-950 font-semibold mb-1">
                    Operating Hours
                  </h3>
                  {cafeConfig.hours.map((h, i) => (
                    <div key={i} className="flex flex-col xs:flex-row xs:items-center justify-between gap-1 xs:gap-8">
                      <span className="text-espresso-600">{h.days}:</span>
                      <span className="font-medium text-espresso-950">{h.time}</span>
                    </div>
                  ))}
                  <p className="text-xs text-sage-700 pt-1">{cafeConfig.holidayHours}</p>
                </div>
              </div>

              <div className="border-t border-espresso-900/10 pt-6 flex items-start gap-4">
                <Car className="w-5 h-5 text-terracotta-500 shrink-0 mt-0.5" />
                <div className="font-sans text-sm text-espresso-800">
                  <h3 className="font-serif text-base text-espresso-950 font-semibold mb-1">
                    Parking &amp; Accessibility
                  </h3>
                  <p className="text-xs text-espresso-700">
                    Complimentary visitor parking space available directly outside. Ground floor verandah
                    and interior dining rooms are step-free and wheelchair friendly.
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-espresso-900/15 shadow-subtle bg-cream-200">
              <iframe
                title="The Amber Roost Google Map Location"
                src={cafeConfig.googleMaps.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "sepia(10%) contrast(95%)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}

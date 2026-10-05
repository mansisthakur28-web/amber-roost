import React from "react";
import { Metadata } from "next";
import { ReservationForm } from "@/components/reservations/ReservationForm";
import { cafeConfig } from "@/data/cafe";
import { Sparkles, Sun, BookOpen, Coffee, MessageSquare, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Table Reservations & Enquiries | The Amber Roost Bhopal",
  description:
    "Reserve your table on our sunlit verandah or indoor reading nooks at The Amber Roost cafe in Arera Colony, Bhopal.",
};

export default function ReservationsPage() {
  const seatingAreas = [
    {
      icon: Sun,
      title: "The Garden Verandah",
      desc: "Open-air patio shaded by native foliage, perfect for breezy morning pour-overs and evening conversations.",
    },
    {
      icon: Coffee,
      title: "Indoor Main Room",
      desc: "Climate-controlled space with rustic timber tables, ambient jazz, and full view of the espresso bar.",
    },
    {
      icon: BookOpen,
      title: "Library Work Nook",
      desc: "Quiet individual tables with high-speed Wi-Fi and dedicated power points for focused creative work.",
    },
  ];

  return (
    <div className="py-12 sm:py-16 bg-cream-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium uppercase tracking-wider text-terracotta-600 bg-cream-200/80 border border-espresso-900/10">
            <Sparkles className="w-3.5 h-3.5" />
            Hospitality &amp; Bookings
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-normal tracking-tight">
            Reserve a Table
          </h1>
          <p className="font-sans text-sm sm:text-base text-espresso-700 leading-relaxed">
            Planning a relaxed breakfast, an afternoon meeting, or an evening gathering?
            Send us your request and we will hold a table for you.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Seating Areas & Guidelines */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal">
                Choose your atmosphere
              </h2>
              <p className="font-sans text-sm text-espresso-700 leading-relaxed">
                Whether you desire dappled sunshine or quiet focus with your laptop, our three seating
                zones are designed for different rhythms of the day.
              </p>
            </div>

            <div className="space-y-4">
              {seatingAreas.map((area, i) => {
                const Icon = area.icon;
                return (
                  <div
                    key={i}
                    className="bg-cream-50 p-5 rounded-xl border border-espresso-900/10 shadow-subtle flex items-start gap-4"
                  >
                    <div className="p-2.5 rounded-lg bg-cream-200/60 text-terracotta-500 shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg text-espresso-950 font-semibold mb-1">
                        {area.title}
                      </h3>
                      <p className="font-sans text-xs text-espresso-700 leading-relaxed">
                        {area.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reservation Guidelines Box */}
            <div className="bg-sage-50 border border-sage-200 p-6 rounded-2xl space-y-3">
              <h4 className="font-serif text-base text-sage-900 font-semibold">
                Good to know before you visit
              </h4>
              <ul className="space-y-2 text-xs font-sans text-sage-800 leading-relaxed list-disc list-inside">
                <li>We hold reserved tables for up to 15 minutes past your booked time.</li>
                <li>Walk-ins are always welcomed on our verandah and patio bar.</li>
                <li>For parties larger than 8, please let us know at least 4 hours in advance.</li>
                <li>No cancellation fee — simply text us on WhatsApp if your plans change.</li>
              </ul>
            </div>

            <div className="pt-2 flex flex-col xs:flex-row xs:items-center justify-between text-xs font-sans text-espresso-700 border-t border-espresso-900/10 gap-2">
              <span>Prefer to book over phone?</span>
              <a
                href={`tel:${cafeConfig.phone}`}
                className="font-medium text-terracotta-600 hover:underline flex items-center gap-1.5 min-h-[36px] py-1"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>Call {cafeConfig.displayPhone}</span>
              </a>
            </div>
          </div>

          {/* Reservation Enquiry Form */}
          <div className="lg:col-span-6">
            <ReservationForm />
          </div>
        </div>
      </div>
    </div>
  );
}

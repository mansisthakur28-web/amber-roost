"use client";

import React, { useState } from "react";
import { cafeConfig } from "@/data/cafe";
import { createReservationWhatsAppLink } from "@/lib/whatsapp";
import { Calendar, Users, Clock, MessageSquare, Sparkles } from "lucide-react";

export function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "17:00",
    guests: "2 Guests",
    seating: "Garden Verandah",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) return;

    const fullNotes = `Seating: ${formData.seating}${formData.notes ? ` · Note: ${formData.notes}` : ""}`;
    const url = createReservationWhatsAppLink({
      name: formData.name,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      notes: fullNotes,
    });

    window.open(url, "_blank");
  };

  return (
    <div className="bg-cream-50 p-4 sm:p-10 rounded-2xl border border-espresso-900/10 shadow-card">
      <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-terracotta-600 font-semibold mb-2">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Table Availability</span>
      </div>
      <h3 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal mb-2">
        Request a Table
      </h3>
      <p className="text-xs sm:text-sm font-sans text-espresso-600 mb-6 leading-relaxed">
        We reserve a selection of tables for advance bookings while keeping walk-in tables open on
        the verandah. Table requests are confirmed directly on WhatsApp within 30 minutes.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="guest-name"
              className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
            >
              Your Name *
            </label>
            <input
              id="guest-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Ananya Roy"
              className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="guest-phone"
              className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
            >
              WhatsApp Number *
            </label>
            <input
              id="guest-phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98260 XXXXX"
              className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="res-date"
              className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
            >
              Date *
            </label>
            <input
              id="res-date"
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="res-time"
              className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
            >
              Time *
            </label>
            <input
              id="res-time"
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="res-guests"
              className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
            >
              Number of Guests
            </label>
            <select
              id="res-guests"
              value={formData.guests}
              onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
            >
              <option value="1 Guest">1 Guest (Solo / Work)</option>
              <option value="2 Guests">2 Guests</option>
              <option value="3-4 Guests">3 – 4 Guests</option>
              <option value="5-6 Guests">5 – 6 Guests</option>
              <option value="7+ Large Gathering">7+ (Party / Gathering)</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="seating-pref"
            className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
          >
            Seating Preference
          </label>
          <select
            id="seating-pref"
            value={formData.seating}
            onChange={(e) => setFormData({ ...formData, seating: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
          >
            <option value="Garden Verandah">Garden Verandah (Open-air &amp; Greenery)</option>
            <option value="Indoor Main Room">Indoor Main Room (Air-conditioned)</option>
            <option value="Quiet Library Corner">Quiet Library Corner (Work / Reading)</option>
            <option value="No Preference">First Available Table</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="res-notes"
            className="block text-xs uppercase tracking-wider font-semibold text-espresso-800 font-sans mb-1.5"
          >
            Special Requests / Dietary Notes (Optional)
          </label>
          <input
            id="res-notes"
            type="text"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="e.g. Birthday celebration, bringing pet dog, high chair needed"
            className="w-full px-4 py-2.5 rounded-lg border border-espresso-900/15 bg-cream-100 text-espresso-950 text-base sm:text-sm font-sans focus:outline-none focus:border-terracotta-500 focus:bg-cream-50 transition-colors"
          />
        </div>

        <div className="pt-3 space-y-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-espresso-900 text-cream-50 font-sans text-xs uppercase tracking-wider font-semibold hover:bg-terracotta-500 transition-colors shadow-sm min-h-[44px]"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Send Reservation Enquiry on WhatsApp</span>
          </button>
          <p className="text-[11px] text-center text-espresso-500 font-sans">
            Our team will confirm table status via WhatsApp. No advance deposit required.
          </p>
        </div>
      </form>
    </div>
  );
}

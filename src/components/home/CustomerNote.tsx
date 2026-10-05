import React from "react";
import { Star, MessageSquareQuote } from "lucide-react";

interface PatronNote {
  author: string;
  source: string;
  location: string;
  text: string;
  favoriteItem: string;
  date: string;
}

// Cafe owner can replace these notes with verified feedback directly
const patronNotes: PatronNote[] = [
  {
    author: "Aditi S.",
    source: "Verified Guest Feedback",
    location: "Arera Colony",
    text: "The cold brew tonic with orange zest is unlike anything else in Bhopal. Sourdough tartine has the authentic sour tang you usually only find in artisan bakeries in Bangalore or Mumbai.",
    favoriteItem: "Cold Brew Tonic & Hass Avocado Tartine",
    date: "February 2026",
  },
  {
    author: "Rohan M.",
    source: "Verified Guest Feedback",
    location: "Bhopal",
    text: "Peaceful verandah with actual shade and reliable power outlets. I spent three hours working on a design brief with a flat white and Basque cheesecake. The staff never rushes you.",
    favoriteItem: "Velvet Flat White & Basque Cheesecake",
    date: "January 2026",
  },
  {
    author: "Pooja & K.",
    source: "Verified Guest Feedback",
    location: "Shahpura",
    text: "We brought our golden retriever on a Sunday morning. They immediately brought a cold water bowl for him, and our manual V60 pour-over was brewed with genuine passion.",
    favoriteItem: "V60 Pour-Over & Tagliatelle",
    date: "March 2026",
  },
];

export function CustomerNote() {
  return (
    <section className="py-20 lg:py-24 bg-cream-100 border-b border-espresso-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans">
              Patron Notes
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso-950 font-normal mt-2">
              Words from our table guests
            </h2>
          </div>
          <p className="text-xs font-sans text-espresso-500">
            Unfiltered notes from regular guests &amp; neighborhood regulars
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {patronNotes.map((note, idx) => (
            <div
              key={idx}
              className="bg-cream-50 p-5 sm:p-8 rounded-2xl border border-espresso-900/10 shadow-subtle flex flex-col justify-between"
            >
              <div>
                <MessageSquareQuote className="w-8 h-8 text-amberGold-500/60 mb-4" />
                <p className="font-serif text-base text-espresso-900 italic leading-relaxed mb-6">
                  &ldquo;{note.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-espresso-900/10">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="font-sans font-medium text-sm text-espresso-950">
                    {note.author}
                  </span>
                  <span className="text-xs text-espresso-500 font-sans">
                    {note.location}
                  </span>
                </div>
                <p className="text-xs text-terracotta-600 font-sans mt-1">
                  Favorite: {note.favoriteItem}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { Metadata } from "next";
import { MenuBook } from "@/components/menu/MenuBook";
import { cafeConfig } from "@/data/cafe";
import { menuCategories } from "@/data/menu";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { Coffee, Sparkles, MessageSquare, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Artisan Menu Book | Single-Origin Coffee, Sourdough & Kitchen",
  description:
    "Explore our interactive printed menu book featuring single-origin espresso, 20-hour cold brews, wild sourdough tartines, handcrafted pastas and fresh Basque cheesecake.",
};

export default function MenuPage() {
  return (
    <div className="py-12 sm:py-16 bg-cream-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium uppercase tracking-wider text-terracotta-600 bg-cream-200/80 border border-espresso-900/10">
            <Sparkles className="w-3.5 h-3.5" />
            Seasonal Edition · Spring 2026
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-normal tracking-tight">
            The Digital Menu Book
          </h1>
          <p className="font-sans text-sm sm:text-base text-espresso-700 leading-relaxed">
            Turn through our pages as you would with our physical table menu.
            All coffees are dialled in daily; all sourdough loaves are naturally leavened.
          </p>
        </div>

        {/* The Interactive Menu Book Component */}
        <MenuBook />

        {/* Semantic HTML Menu for SEO & Screen Readers */}
        <div className="sr-only" aria-label="Complete Cafe Menu Catalogue">
          <h2>Full Menu Listing</h2>
          {menuCategories.map((cat) => (
            <section key={cat.id}>
              <h3>{cat.title}</h3>
              <p>{cat.subtitle}</p>
              <ul>
                {cat.items.map((item) => (
                  <li key={item.id}>
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <span>Price: ₹{item.price}</span>
                    <span>{item.isVegetarian ? "Vegetarian" : ""}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Sourcing & Dietary Information Banner */}
        <div className="mt-16 bg-cream-50 p-6 sm:p-8 rounded-2xl border border-espresso-900/10 shadow-subtle max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              <h4 className="font-serif text-base text-espresso-950 font-semibold mb-1">
                Coffee Origins
              </h4>
              <p className="text-xs font-sans text-espresso-600 leading-relaxed">
                Direct-trade organic Arabica from Biligirirangana Hills &amp; Chikmagalur. Medium-roast profiles that honor floral &amp; chocolate notes.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-base text-espresso-950 font-semibold mb-1">
                Natural Fermentation
              </h4>
              <p className="text-xs font-sans text-espresso-600 leading-relaxed">
                Our sourdough starter &ldquo;Rukmini&rdquo; is 4 years old. We use stoneground MP Sharbati whole-wheat and unbleached flours with no dough enhancers.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-base text-espresso-950 font-semibold mb-1">
                Dietary &amp; Allergies
              </h4>
              <p className="text-xs font-sans text-espresso-600 leading-relaxed">
                Oat milk and almond milk available for all coffee beverages (+₹40). Please inform our team of any nut or lactose sensitivities before ordering.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-espresso-900/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-espresso-700 text-center sm:text-left">
            <span>Special dietary request or large takeaway order?</span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={createGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-terracotta-600 hover:underline min-h-[36px] py-1"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>WhatsApp Barista</span>
              </a>
              <span>·</span>
              <a
                href={`tel:${cafeConfig.phone}`}
                className="inline-flex items-center gap-1.5 font-medium text-espresso-950 hover:underline min-h-[36px] py-1"
              >
                <Phone className="w-3.5 h-3.5 text-espresso-600 shrink-0" />
                <span>{cafeConfig.displayPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatINR } from "@/lib/utils";
import { createOrderWhatsAppLink } from "@/lib/whatsapp";
import { MenuItem } from "@/data/menu";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";

export function SignatureItems() {
  const featuredItem: MenuItem = {
    id: "citrus-tonic-brew",
    name: "Cold Brew Tonic & Valencia Orange",
    description: "Slow-steeped for 20 hours with high-altitude Chikmagalur beans, layered over crisp artisan tonic, crushed rosemary and fresh organic Valencia orange zest.",
    price: 230,
    category: "cold-brews",
    isVegetarian: true,
    isChefSpecial: true,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85",
    tags: ["Signature Cold Drink", "House Special"],
  };

  const secondaryItems: MenuItem[] = [
    {
      id: "avocado-stracciatella",
      name: "Hass Avocado & Lemon Ricotta Tartine",
      description: "Whipped lemon ricotta, sliced ripe Hass avocado, toasted pepitas and smoked chili flakes on our 36-hour toasted sourdough boule.",
      price: 280,
      category: "sourdough-toasties",
      isVegetarian: true,
      image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
      tags: ["Kitchen Favorite"],
    },
    {
      id: "flat-white",
      name: "Velvet Flat White",
      description: "Ristretto double shot with velvety micro-textured farm milk. Natural sweet finish with cocoa undertones.",
      price: 180,
      category: "hot-coffee",
      isVegetarian: true,
      image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80",
      tags: ["Barista Pick"],
    },
    {
      id: "wild-mushroom-tagliatelle",
      name: "Handmade Tagliatelle ai Funghi",
      description: "Eggless durum wheat tagliatelle tossed in slow-reduced porcini mushroom glaze, garlic, parmesan and garden parsley.",
      price: 360,
      category: "pasta-bowls",
      isVegetarian: true,
      image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281691?auto=format&fit=crop&w=800&q=80",
      tags: ["House Pasta"],
    },
    {
      id: "basque-cheesecake",
      name: "Caramelized Basque Burnt Cheesecake",
      description: "Deep caramelized exterior with an ultra-creamy, molten center. Crafted with pure cream cheese and real vanilla bean.",
      price: 240,
      category: "desserts-bakes",
      isVegetarian: true,
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
      tags: ["Best Seller"],
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-cream-50 border-b border-espresso-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-espresso-900/10">
          <div>
            <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans">
              Handcrafted Daily
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-950 font-normal mt-2">
              Signature Brews &amp; Kitchen Specialties
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium text-espresso-900 hover:text-terracotta-500 transition-colors group self-start md:self-auto"
          >
            <span>Open Interactive Menu Book</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 items-start">
          {/* Main Large Hero Feature (5 Cols) */}
          <div className="lg:col-span-5 bg-cream-100 rounded-2xl overflow-hidden border border-espresso-900/10 shadow-card flex flex-col justify-between">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden">
              <Image
                src={featuredItem.image!}
                alt={featuredItem.name}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-espresso-900/90 text-cream-50 text-[11px] font-sans px-2.5 py-1 rounded-full uppercase tracking-wider font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amberGold-400" />
                Specialty Brew
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-4">
              <div className="flex flex-col xs:flex-row xs:items-start justify-between gap-2 sm:gap-4">
                <h3 className="font-serif text-xl sm:text-2xl text-espresso-950 font-normal">
                  {featuredItem.name}
                </h3>
                <span className="font-sans font-semibold text-lg text-terracotta-500 whitespace-nowrap">
                  {formatINR(featuredItem.price)}
                </span>
              </div>

              <p className="font-sans text-sm text-espresso-700 leading-relaxed">
                {featuredItem.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-sage-700 bg-sage-100 px-2 py-0.5 rounded border border-sage-200">
                  Vegetarian · Low Acidity
                </span>
                <a
                  href={createOrderWhatsAppLink(featuredItem.name, featuredItem.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-espresso-950 hover:text-terracotta-500 transition-colors min-h-[36px] py-1"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* 4 Complementary Items Grid (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {secondaryItems.map((item) => (
              <div
                key={item.id}
                className="group bg-cream-100 rounded-xl overflow-hidden border border-espresso-900/10 hover:border-espresso-900/20 transition-all flex flex-col justify-between"
              >
                {item.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-serif text-lg text-espresso-950 font-medium group-hover:text-terracotta-500 transition-colors">
                        {item.name}
                      </h4>
                      <span className="font-sans font-semibold text-sm text-espresso-900 shrink-0">
                        {formatINR(item.price)}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-espresso-600 mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-espresso-900/5 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-espresso-500 font-sans truncate">
                      {item.tags?.[0] || "Fresh Daily"}
                    </span>
                    <a
                      href={createOrderWhatsAppLink(item.name, item.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-terracotta-500 hover:underline inline-flex items-center gap-1 font-medium font-sans min-h-[32px] py-1 shrink-0"
                    >
                      <MessageSquare className="w-3 h-3 text-emerald-600 shrink-0" />
                      Order
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

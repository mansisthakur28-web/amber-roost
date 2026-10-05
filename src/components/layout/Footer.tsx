import React from "react";
import Link from "next/link";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { MapPin, Phone, MessageSquare, Clock, ArrowUpRight, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-espresso-950 text-cream-100 pt-16 pb-24 md:pb-16 border-t border-espresso-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-14 border-b border-espresso-800/60">
          {/* Brand & Ethos */}
          <div className="space-y-4">
            <span className="font-serif text-3xl font-semibold text-cream-50 block tracking-tight">
              {cafeConfig.name}
            </span>
            <p className="text-sm font-sans text-cream-300/80 leading-relaxed max-w-sm">
              {cafeConfig.tagline} Single-origin roasts, wild cold-fermented sourdough, and honest
              hospitality in Arera Colony, Bhopal.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={cafeConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-cream-200/20 flex items-center justify-center text-cream-200 hover:text-terracotta-400 hover:border-terracotta-400 transition-colors"
                aria-label={`Follow ${cafeConfig.name} on Instagram`}
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={cafeConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-cream-200/20 flex items-center justify-center text-cream-200 hover:text-terracotta-400 hover:border-terracotta-400 transition-colors"
                aria-label={`Follow ${cafeConfig.name} on Facebook`}
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-amberGold-400 font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <Link href="/" className="text-cream-300/80 hover:text-cream-50 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-cream-300/80 hover:text-cream-50 transition-colors">
                  Interactive Menu Book
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-cream-300/80 hover:text-cream-50 transition-colors">
                  Atmosphere & Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-cream-300/80 hover:text-cream-50 transition-colors">
                  Our Coffee & Baking Philosophy
                </Link>
              </li>
              <li>
                <Link href="/reservations" className="text-cream-300/80 hover:text-cream-50 transition-colors">
                  Table Reservations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream-300/80 hover:text-cream-50 transition-colors">
                  Find & Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-amberGold-400 font-semibold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Opening Hours
            </h3>
            <div className="space-y-2 text-sm font-sans text-cream-300/85">
              {cafeConfig.hours.map((h, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-xs text-cream-400/60 font-medium">{h.days}</span>
                  <span className="text-cream-100 font-medium">{h.time}</span>
                </div>
              ))}
              <div className="pt-2">
                <span className="inline-block text-xs bg-sage-800 text-sage-200 px-2 py-0.5 rounded border border-sage-700">
                  Open all national holidays
                </span>
              </div>
            </div>
          </div>

          {/* Address & Quick Actions */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-amberGold-400 font-semibold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Location & Call
            </h3>
            <p className="text-sm font-sans text-cream-300/80 leading-relaxed">
              {cafeConfig.address.line1}, {cafeConfig.address.line2}
              <br />
              {cafeConfig.address.area}, {cafeConfig.address.city}, {cafeConfig.address.state} — {cafeConfig.address.postalCode}
            </p>
            <p className="text-xs text-amberGold-400/80 italic">
              {cafeConfig.address.landmark}
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={`tel:${cafeConfig.phone}`}
                className="inline-flex items-center gap-2 text-sm text-cream-200 hover:text-cream-50 transition-colors"
              >
                <Phone className="w-4 h-4 text-terracotta-400" />
                <span>{cafeConfig.displayPhone}</span>
              </a>
              <a
                href={createGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-cream-200 hover:text-cream-50 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: {cafeConfig.displayWhatsapp}</span>
              </a>
              <a
                href={cafeConfig.googleMaps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-amberGold-400 hover:underline pt-1"
              >
                <span>Get directions on Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-cream-400/50 gap-4 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {cafeConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            <span>Freshly roasted in Bhopal</span>
            <span className="hidden xs:inline">·</span>
            <span>Artisan Direct Trade</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

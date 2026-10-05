"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 24) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About" },
    { href: "/reservations", label: "Reserve" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#F7F4EE]/95 backdrop-blur-md shadow-subtle border-b border-espresso-900/10 py-3.5"
            : "bg-[#F7F4EE] border-b border-espresso-900/5 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo & Tagline */}
          <Link
            href="/"
            className="group flex flex-col focus:outline-none max-w-[230px] sm:max-w-none"
            aria-label={`${cafeConfig.name} - Home`}
          >
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl sm:text-2xl lg:text-3xl tracking-tight text-espresso-950 font-semibold group-hover:text-terracotta-500 transition-colors">
                {cafeConfig.name}
              </span>
              <span className="hidden sm:inline-block text-[10px] tracking-widest uppercase px-1.5 py-0.5 rounded border border-espresso-900/20 text-espresso-700 bg-cream-200/50">
                Estd 2022
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-sans text-espresso-600 tracking-wider uppercase font-medium truncate">
              Artisan Roastery &amp; Kitchen · Bhopal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm tracking-wide font-sans transition-colors relative py-1 ${
                    isActive
                      ? "text-espresso-950 font-semibold"
                      : "text-espresso-700 hover:text-espresso-950 font-medium"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-terracotta-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* WhatsApp CTA */}
            <a
              href={createGeneralWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium tracking-wide uppercase px-4 py-2.5 rounded-full bg-espresso-900 text-cream-50 hover:bg-terracotta-500 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 min-h-[44px]"
              aria-label="Order on WhatsApp"
            >
              <span>Order on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-lg text-espresso-900 hover:bg-espresso-900/5 focus:outline-none focus:ring-2 focus:ring-terracotta-500 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Down Navigation Panel */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-x-0 top-[65px] bottom-0 z-30 bg-[#F7F4EE] border-t border-espresso-900/10 flex flex-col justify-between p-5 sm:p-6 overflow-y-auto md:hidden animate-in fade-in slide-in-from-top-4 duration-200 pb-28"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex flex-col space-y-4 pt-2">
            <p className="text-xs uppercase tracking-widest text-espresso-600 font-semibold mb-2">
              Navigation
            </p>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-serif py-1 transition-colors ${
                    isActive ? "text-terracotta-500 font-bold" : "text-espresso-900 hover:text-terracotta-500"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-8 border-t border-espresso-900/10 space-y-4 pb-12">
            <div>
              <p className="text-xs uppercase tracking-widest text-espresso-600 font-semibold mb-1">
                Hours Today
              </p>
              <p className="text-sm font-sans text-espresso-900">
                8:00 AM – 10:30 PM · Verandah & Indoor
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-espresso-600 font-semibold mb-1">
                Location
              </p>
              <p className="text-sm font-sans text-espresso-800">
                {cafeConfig.address.line1}, {cafeConfig.address.area}, {cafeConfig.address.city}
              </p>
            </div>
            <a
              href={createGeneralWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-espresso-900 text-cream-50 font-medium text-sm hover:bg-terracotta-500 transition-colors shadow-sm min-h-[44px]"
            >
              <span>Order / Inquire on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}

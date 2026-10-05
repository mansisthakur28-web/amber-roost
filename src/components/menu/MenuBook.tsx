"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { cafeConfig } from "@/data/cafe";
import { menuCategories, menuBookPages, MenuItem, MenuBookPage } from "@/data/menu";
import { formatINR } from "@/lib/utils";
import { createOrderWhatsAppLink, createGeneralWhatsAppLink } from "@/lib/whatsapp";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  List,
  MessageSquare,
  Sparkles,
  X,
  Phone,
  ArrowRight,
  Coffee,
} from "lucide-react";

export function MenuBook() {
  const [currentPageIndex, setCurrentPageIndex] = useState(0); // 0 to 7
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [viewMode, setViewMode] = useState<"book" | "list">("book");
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev">("next");

  const totalPages = menuBookPages.length; // 8
  const bookContainerRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Navigate pages with animation state
  const goToNextPage = useCallback(() => {
    if (currentPageIndex < totalPages - 1 && !isFlipping) {
      setFlipDirection("next");
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPageIndex((prev) => prev + 1);
        setIsFlipping(false);
      }, 300);
    }
  }, [currentPageIndex, totalPages, isFlipping]);

  const goToPrevPage = useCallback(() => {
    if (currentPageIndex > 0 && !isFlipping) {
      setFlipDirection("prev");
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPageIndex((prev) => prev - 1);
        setIsFlipping(false);
      }, 300);
    }
  }, [currentPageIndex, isFlipping]);

  const jumpToPage = (index: number) => {
    if (index === currentPageIndex || isFlipping) return;
    setFlipDirection(index > currentPageIndex ? "next" : "prev");
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentPageIndex(index);
      setIsFlipping(false);
    }, 280);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedItem) {
        if (e.key === "Escape") setSelectedItem(null);
        return;
      }
      if (e.key === "ArrowRight") {
        goToNextPage();
      } else if (e.key === "ArrowLeft") {
        goToPrevPage();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNextPage, goToPrevPage, selectedItem]);

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToNextPage();
      } else {
        goToPrevPage();
      }
    }
    touchStartXRef.current = null;
  };

  const currentPage = menuBookPages[currentPageIndex];

  return (
    <div className="w-full">
      {/* View Mode & Category Quick Jump Tabs */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-espresso-900/10">
        {/* Quick Page / Category Navigation Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-2 md:pb-0 scrollbar-none">
          {menuBookPages.map((page, idx) => (
            <button
              key={page.pageNumber}
              type="button"
              onClick={() => jumpToPage(idx)}
              className={`px-3 py-1.5 rounded-full text-xs font-sans whitespace-nowrap transition-all ${
                currentPageIndex === idx
                  ? "bg-espresso-900 text-cream-50 font-medium shadow-sm"
                  : "bg-cream-200/50 text-espresso-700 hover:bg-cream-200 hover:text-espresso-950"
              }`}
            >
              {idx === 0
                ? "Cover"
                : idx === totalPages - 1
                ? "Origins"
                : page.categoryTitle.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* View Switcher: Interactive Book vs Classic Full List */}
        <div className="flex items-center gap-2 bg-cream-200/70 p-1 rounded-full border border-espresso-900/10">
          <button
            type="button"
            onClick={() => setViewMode("book")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans transition-all ${
              viewMode === "book"
                ? "bg-cream-50 text-espresso-950 font-semibold shadow-xs"
                : "text-espresso-600 hover:text-espresso-950"
            }`}
            aria-label="Switch to Menu Book View"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Menu Book</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans transition-all ${
              viewMode === "list"
                ? "bg-cream-50 text-espresso-950 font-semibold shadow-xs"
                : "text-espresso-600 hover:text-espresso-950"
            }`}
            aria-label="Switch to Complete List View"
          >
            <List className="w-3.5 h-3.5" />
            <span>Full List</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MODE 1: INTERACTIVE 3D/PAGE-TURN MENU BOOK              */}
      {/* ======================================================== */}
      {viewMode === "book" && (
        <div className="flex flex-col items-center">
          {/* Main Book Shell */}
          <div
            ref={bookContainerRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="w-full max-w-4xl min-h-[580px] sm:min-h-[640px] perspective-1500 relative flex justify-center items-center py-2"
          >
            {/* The Physical Page Leaf */}
            <div
              className={`w-full max-w-3xl rounded-xl sm:rounded-2xl transition-all duration-300 relative paper-texture paper-crease border border-espresso-900/15 shadow-book overflow-hidden flex flex-col justify-between ${
                isFlipping
                  ? flipDirection === "next"
                    ? "opacity-80 scale-[0.99] translate-x-1"
                    : "opacity-80 scale-[0.99] -translate-x-1"
                  : "opacity-100 scale-100 translate-x-0"
              }`}
            >
              {/* Spine Detail (Left side inner shadow on inside pages) */}
              {currentPageIndex > 0 && (
                <div className="absolute top-0 bottom-0 left-0 w-6 spine-shadow pointer-events-none z-10" />
              )}

              {/* Top Page Header Bar */}
              <div className="px-4 sm:px-10 pt-5 sm:pt-6 pb-3 sm:pb-4 border-b border-espresso-900/10 flex items-center justify-between">
                <span className="font-serif text-xs sm:text-sm tracking-widest text-espresso-700 uppercase font-semibold">
                  {cafeConfig.name}
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-espresso-500 font-mono">
                  PAGE 0{currentPage.pageNumber} / 0{totalPages}
                </span>
              </div>

              {/* Dynamic Page Content Based on Page Type */}
              <div className="p-4 sm:p-10 flex-1 flex flex-col justify-center">
                {/* 1. FRONT COVER */}
                {currentPage.type === "cover" && (
                  <div className="text-center py-8 sm:py-16 space-y-8 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-espresso-900/20 flex items-center justify-center mx-auto text-terracotta-500">
                      <Coffee className="w-8 h-8" />
                    </div>

                    <div className="space-y-3">
                      <span className="text-xs uppercase tracking-widest text-terracotta-600 font-semibold font-sans block">
                        Artisan Roastery &amp; Sourdough Kitchen
                      </span>
                      <h3 className="font-serif text-3xl sm:text-6xl text-espresso-950 font-normal tracking-tight">
                        {cafeConfig.name}
                      </h3>
                      <p className="text-sm font-serif italic text-espresso-700 max-w-sm mx-auto">
                        &ldquo;Slow roasts, unbleached sourdough &amp; honest conversations.&rdquo;
                      </p>
                    </div>

                    <div className="w-24 h-px bg-terracotta-500/40 mx-auto" />

                    <div className="space-y-4 pt-2">
                      <button
                        type="button"
                        onClick={goToNextPage}
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-espresso-900 text-cream-50 font-sans text-sm font-medium hover:bg-terracotta-500 transition-colors shadow-sm"
                      >
                        <span>Open Menu Book</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <p className="text-xs text-espresso-500 font-sans">
                        Press Next or use Arrow Keys to flip pages
                      </p>
                    </div>

                    <div className="pt-6 text-[11px] font-sans text-espresso-500 uppercase tracking-widest">
                      Season 2026 · Arera Colony, Bhopal
                    </div>
                  </div>
                )}

                {/* 2. MENU PAGES (Coffee, Cold Brews, Teas, Sourdough, Pasta, Desserts) */}
                {(currentPage.type === "menu" || currentPage.type === "specials") && (
                  <div className="space-y-6">
                    {/* Category Title & Subtitle */}
                    <div className="text-center pb-4 border-b border-espresso-900/10">
                      <h3 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal">
                        {currentPage.categoryTitle}
                      </h3>
                      {currentPage.categorySubtitle && (
                        <p className="text-xs sm:text-sm font-sans text-espresso-600 mt-1 italic">
                          {currentPage.categorySubtitle}
                        </p>
                      )}
                    </div>

                    {/* Menu Items List with Realistic Printed Menu Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-6">
                      {currentPage.items?.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setSelectedItem(item)}
                          className="group cursor-pointer p-2.5 sm:p-3 -mx-2 sm:-mx-3 rounded-lg hover:bg-cream-200/50 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-base sm:text-lg font-medium text-espresso-950 group-hover:text-terracotta-600 transition-colors">
                              {item.name}
                            </h4>
                            <span className="font-sans font-semibold text-sm text-espresso-900 shrink-0">
                              {formatINR(item.price)}
                            </span>
                          </div>

                          <p className="text-xs font-sans text-espresso-600 mt-1.5 leading-relaxed line-clamp-2">
                            {item.description}
                          </p>

                          <div className="mt-2 flex items-center justify-between text-[11px]">
                            <span className="text-sage-700 bg-sage-100 px-1.5 py-0.5 rounded text-[10px]">
                              {item.isVegan ? "Vegan" : item.isVegetarian ? "Vegetarian" : "Artisan"}
                            </span>
                            <span className="text-terracotta-600 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                              View detail / Order →
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Small page footer note */}
                    <div className="pt-4 text-center">
                      <p className="text-[11px] font-sans text-espresso-500 italic">
                        Click any item for details or to place a direct WhatsApp order.
                      </p>
                    </div>
                  </div>
                )}

                {/* 3. BACK COVER / ORIGINS */}
                {currentPage.type === "backcover" && (
                  <div className="text-center py-8 sm:py-12 space-y-6 flex flex-col items-center justify-center">
                    <span className="text-xs uppercase tracking-widest text-terracotta-600 font-semibold font-sans">
                      Our Promise &amp; Hospitality
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-espresso-950 font-normal">
                      Honest coffee from farm to cup.
                    </h3>
                    <p className="font-sans text-sm text-espresso-700 max-w-lg mx-auto leading-relaxed">
                      Every coffee roast is logged by bean moisture and origin elevation. Our milk is
                      delivered raw every morning from local grass-fed herds in Sehore. If something
                      isn&apos;t to your taste, our baristas will happily re-brew your cup.
                    </p>

                    <div className="w-20 h-px bg-espresso-900/15 mx-auto" />

                    <div className="space-y-2 text-xs font-sans text-espresso-800">
                      <p className="font-semibold text-espresso-950">{cafeConfig.name}</p>
                      <p>{cafeConfig.address.line1}, {cafeConfig.address.area}, {cafeConfig.address.city}</p>
                      <p>Phone: {cafeConfig.displayPhone}</p>
                    </div>

                    <div className="pt-4 flex flex-wrap justify-center gap-3">
                      <a
                        href={createGeneralWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-espresso-900 text-cream-50 text-xs font-medium hover:bg-terracotta-500 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => jumpToPage(0)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-espresso-900/20 text-espresso-900 text-xs font-medium hover:bg-cream-200/60 transition-colors"
                      >
                        <span>Return to Cover</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Page Controls Bar */}
              <div className="px-3 sm:px-10 py-3 sm:py-4 bg-cream-200/40 border-t border-espresso-900/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={goToPrevPage}
                  disabled={currentPageIndex === 0}
                  className={`inline-flex items-center gap-1 text-xs font-sans font-medium px-2.5 sm:px-3 py-2 rounded-md transition-all min-h-[44px] ${
                    currentPageIndex === 0
                      ? "opacity-30 cursor-not-allowed text-espresso-400"
                      : "text-espresso-900 hover:bg-cream-300/50"
                  }`}
                  aria-label="Previous Menu Page"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" />
                  <span className="hidden xs:inline">Previous Page</span>
                  <span className="xs:hidden">Prev</span>
                </button>

                <div className="text-xs font-mono text-espresso-600 whitespace-nowrap">
                  {currentPageIndex + 1} of {totalPages}
                </div>

                <button
                  type="button"
                  onClick={goToNextPage}
                  disabled={currentPageIndex === totalPages - 1}
                  className={`inline-flex items-center gap-1 text-xs font-sans font-medium px-2.5 sm:px-3 py-2 rounded-md transition-all min-h-[44px] ${
                    currentPageIndex === totalPages - 1
                      ? "opacity-30 cursor-not-allowed text-espresso-400"
                      : "text-espresso-900 hover:bg-cream-300/50"
                  }`}
                  aria-label="Next Menu Page"
                >
                  <span className="hidden xs:inline">Next Page</span>
                  <span className="xs:hidden">Next</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs text-espresso-500 font-sans mt-3 text-center">
            Tip: Use keyboard arrow keys or swipe horizontally on mobile to turn pages.
          </p>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODE 2: CLASSIC FULL CATEGORY LIST VIEW                  */}
      {/* ======================================================== */}
      {viewMode === "list" && (
        <div className="space-y-16">
          {menuCategories.map((category) => (
            <div key={category.id} className="scroll-mt-28" id={category.id}>
              {/* Category Header */}
              <div className="pb-4 border-b border-espresso-900/15 mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal">
                  {category.title}
                </h3>
                <p className="text-sm font-sans text-espresso-600 mt-1">
                  {category.subtitle}
                </p>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="group bg-cream-50 p-5 rounded-xl border border-espresso-900/10 hover:border-espresso-900/25 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="font-serif text-lg font-medium text-espresso-950 group-hover:text-terracotta-600 transition-colors">
                          {item.name}
                        </h4>
                        <span className="font-sans font-semibold text-base text-espresso-950 shrink-0">
                          {formatINR(item.price)}
                        </span>
                      </div>
                      <p className="text-xs font-sans text-espresso-600 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-3 border-t border-espresso-900/5 flex items-center justify-between">
                      <span className="text-[11px] text-sage-800 bg-sage-100 px-2 py-0.5 rounded font-sans">
                        {item.tags?.[0] || "Fresh"}
                      </span>
                      <span className="text-xs text-terracotta-600 font-medium font-sans group-hover:underline flex items-center gap-1">
                        <span>Details / Order</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ======================================================== */}
      {/* ITEM DETAIL MODAL & WHATSAPP ORDERING TRIGGER            */}
      {/* ======================================================== */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-espresso-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-cream-50 max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-float border border-espresso-900/20 relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-espresso-900/60 text-cream-50 hover:bg-espresso-900 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close details"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Optional Image */}
            {selectedItem.image && (
              <div className="relative aspect-[16/10] w-full shrink-0">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 500px"
                  className="object-cover"
                />
              </div>
            )}

            {/* Content Body */}
            <div className="p-5 sm:p-8 space-y-4 sm:space-y-5">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-xl sm:text-2xl text-espresso-950 font-normal">
                    {selectedItem.name}
                  </h3>
                  <span className="font-sans font-bold text-xl text-terracotta-500 whitespace-nowrap">
                    {formatINR(selectedItem.price)}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-wider text-espresso-500 font-sans mt-1">
                  {selectedItem.category.replace("-", " ")}
                </p>
              </div>

              <p className="font-sans text-sm text-espresso-700 leading-relaxed">
                {selectedItem.description}
              </p>

              {/* Tags & Dietary Markers */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-xs bg-sage-100 text-sage-800 px-2.5 py-1 rounded-full border border-sage-200">
                  {selectedItem.isVegan ? "100% Vegan" : selectedItem.isVegetarian ? "Vegetarian" : "Artisan Recipe"}
                </span>
                {selectedItem.isChefSpecial && (
                  <span className="text-xs bg-amberGold-300/40 text-espresso-900 px-2.5 py-1 rounded-full border border-amberGold-400">
                    Chef&apos;s Signature
                  </span>
                )}
                {selectedItem.tags?.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-cream-200 text-espresso-800 px-2.5 py-1 rounded-full border border-espresso-900/10"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* WhatsApp Ordering CTA */}
              <div className="pt-4 border-t border-espresso-900/10 space-y-2">
                <a
                  href={createOrderWhatsAppLink(selectedItem.name, selectedItem.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-espresso-900 text-cream-50 font-sans text-sm font-medium hover:bg-terracotta-500 transition-colors shadow-sm min-h-[44px] text-center"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Order this on WhatsApp ({formatINR(selectedItem.price)})</span>
                </a>
                <p className="text-[11px] text-center text-espresso-500 font-sans">
                  Opens WhatsApp with prefilled item details ready for you to send.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

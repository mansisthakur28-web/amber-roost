import React from "react";
import Link from "next/link";
import { Coffee, ArrowRight, Home } from "lucide-react";
import { cafeConfig } from "@/data/cafe";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-cream-100 px-4 py-20 text-center">
      <div className="max-w-md w-full space-y-6">
        <div className="w-16 h-16 rounded-full bg-cream-200/80 border border-espresso-900/15 flex items-center justify-center mx-auto text-terracotta-500">
          <Coffee className="w-8 h-8" />
        </div>

        <span className="text-xs font-mono uppercase tracking-widest text-espresso-500 font-semibold block">
          404 · Page Not Found
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl text-espresso-950 font-normal">
          Looks like this page wandered off for coffee.
        </h1>

        <p className="font-sans text-sm text-espresso-700 leading-relaxed">
          The link you followed doesn&apos;t exist, or has moved to another corner of the roost.
          Let&apos;s guide you back to warm brews and freshly baked sourdough.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-espresso-900 text-cream-50 font-sans text-xs uppercase tracking-wider font-semibold hover:bg-terracotta-500 transition-colors shadow-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-espresso-900/20 text-espresso-900 font-sans text-xs uppercase tracking-wider font-medium hover:bg-cream-200/60 transition-colors"
          >
            <span>Open Menu Book</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="text-xs text-espresso-500 font-sans pt-6">
          {cafeConfig.name} · {cafeConfig.address.area}, {cafeConfig.address.city}
        </p>
      </div>
    </div>
  );
}

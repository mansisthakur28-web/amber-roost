import React from "react";
import Link from "next/link";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { BookOpen, Phone, Navigation, MessageCircle } from "lucide-react";

export function MobileActionBar() {
  return (
    <aside
      aria-label="Quick Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-espresso-950/95 backdrop-blur-md border-t border-cream-200/10 px-2 xs:px-3 py-2 shadow-float"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-4 gap-1 xs:gap-1.5 max-w-md mx-auto">
        <Link
          href="/menu"
          className="flex flex-col items-center justify-center py-1 px-0.5 min-h-[44px] rounded-lg text-cream-200 hover:text-cream-50 hover:bg-espresso-900 transition-colors"
        >
          <BookOpen className="w-4 h-4 mb-0.5 text-amberGold-400" />
          <span className="text-[10px] xs:text-[11px] font-sans font-medium tracking-tight">Menu</span>
        </Link>

        <a
          href={`tel:${cafeConfig.phone}`}
          className="flex flex-col items-center justify-center py-1 px-0.5 min-h-[44px] rounded-lg text-cream-200 hover:text-cream-50 hover:bg-espresso-900 transition-colors"
        >
          <Phone className="w-4 h-4 mb-0.5 text-terracotta-400" />
          <span className="text-[10px] xs:text-[11px] font-sans font-medium tracking-tight">Call</span>
        </a>

        <a
          href={cafeConfig.googleMaps.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 px-0.5 min-h-[44px] rounded-lg text-cream-200 hover:text-cream-50 hover:bg-espresso-900 transition-colors"
        >
          <Navigation className="w-4 h-4 mb-0.5 text-sage-200" />
          <span className="text-[10px] xs:text-[11px] font-sans font-medium tracking-tight">Directions</span>
        </a>

        <a
          href={createGeneralWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 px-0.5 min-h-[44px] rounded-lg bg-emerald-700/80 text-cream-50 hover:bg-emerald-600 transition-colors"
        >
          <MessageCircle className="w-4 h-4 mb-0.5 text-cream-50" />
          <span className="text-[10px] xs:text-[11px] font-sans font-semibold tracking-tight">WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}

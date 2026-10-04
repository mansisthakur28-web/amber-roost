"use client";

import React, { useState } from "react";
import { cafeConfig } from "@/data/cafe";
import { createGeneralWhatsAppLink } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloatingButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-20 md:bottom-8 right-5 z-40 flex items-center gap-3">
      {/* Tooltip on hover */}
      {showTooltip && (
        <div className="hidden sm:block bg-espresso-900 text-cream-50 text-xs px-3 py-1.5 rounded-md shadow-card border border-espresso-700/60 whitespace-nowrap animate-in fade-in slide-in-from-right-2 duration-150">
          Chat with our barista on WhatsApp
        </div>
      )}

      <a
        href={createGeneralWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-float hover:scale-105 hover:bg-[#20ba5a] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
        aria-label={`Chat with ${cafeConfig.name} on WhatsApp`}
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current stroke-none" />
        
        {/* Subtle pulsing online indicator */}
        <span className="absolute top-1 right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cream-50 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
      </a>
    </div>
  );
}

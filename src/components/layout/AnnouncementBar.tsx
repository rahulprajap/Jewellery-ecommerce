"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Sparkles, Shield, Truck, Gift } from "lucide-react";

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside aria-label="Announcements" className="relative bg-onyx text-champagne-100 text-[11px] md:text-xs py-2 px-3 sm:px-6 border-b border-gold-900/40 select-none">
      <div className="container mx-auto flex items-center justify-between gap-4">
        {/* Left: BIS Hallmarking Assurance */}
        <div className="hidden md:flex items-center gap-1.5 text-gold-400">
          <Shield className="h-3.5 w-3.5 text-gold-400 shrink-0" />
          <span className="tracking-wide text-[11px]">100% BIS Hallmarked Pure Gold with HUID</span>
        </div>

        {/* Center: Luxury Message */}
        <div className="flex-1 text-center flex items-center justify-center gap-2">
          <span className="font-serif tracking-widest text-[11px] uppercase text-champagne-200">
            Complimentary Insured Armored Delivery Across India
          </span>
          <span className="text-gold-500 hidden sm:inline">&bull;</span>
          <Link
            href="/customizer"
            className="hidden sm:inline-flex items-center gap-1 text-[11px] text-gold-300 hover:text-white font-medium underline underline-offset-2 transition-colors"
          >
            <span>Bespoke Atelier Customizer</span>
            <Sparkles className="h-3 w-3 text-gold-400" />
          </Link>
        </div>

        {/* Right: Gold Coin Gift Guarantee + Dismiss */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-1.5 text-champagne-300/90 text-[11px]">
            <Gift className="h-3.5 w-3.5 text-gold-400 shrink-0" />
            <span>Complimentary 24k Gold Coin on Orders &gt; ₹1L</span>
          </div>

          <button
            onClick={() => setIsVisible(false)}
            aria-label="Dismiss announcement"
            className="p-1 text-champagne-300 hover:text-white transition-colors rounded-full hover:bg-white/10"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}

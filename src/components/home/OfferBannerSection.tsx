"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { mockOffers } from "@/mock/offers.mock";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Copy,
  Check,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function OfferBannerSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    days: 4,
    hours: 18,
    minutes: 42,
    seconds: 15,
  });

  const activeOffer = mockOffers[currentIndex];

  // Countdown timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % mockOffers.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + mockOffers.length) % mockOffers.length);
  };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-cream-50/70 via-gold-50/20 to-background relative overflow-hidden border-b border-border/80">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gold-200/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 space-y-8">
        {/* Section Header with Live Offer Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-border/70">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-600" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
                Atelier Privileges
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-onyx">
              Currently Running Exclusive Offers
            </h2>
          </div>

          {/* Offer Carousel Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous offer"
              className="h-9 w-9 rounded-full border border-border bg-white text-onyx hover:bg-gold-50 hover:border-gold-400 flex items-center justify-center transition-all shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-mono font-medium text-muted-foreground px-2">
              0{currentIndex + 1} / 0{mockOffers.length}
            </span>
            <button
              onClick={handleNext}
              aria-label="Next offer"
              className="h-9 w-9 rounded-full border border-border bg-white text-onyx hover:bg-gold-50 hover:border-gold-400 flex items-center justify-center transition-all shadow-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tab Selection Bar for All 4 Offers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
          {mockOffers.map((offer, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={offer.id}
                onClick={() => setCurrentIndex(idx)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all relative overflow-hidden",
                  isActive
                    ? "bg-white border-gold-400 shadow-md ring-1 ring-gold-400"
                    : "bg-white/60 border-border/80 hover:bg-white hover:border-gold-200"
                )}
              >
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
                )}
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-gold-600 mb-1">
                  <span>Offer 0{idx + 1}</span>
                  {isActive && <Sparkles className="h-3 w-3 text-gold-500" />}
                </div>
                <p className="font-serif text-xs sm:text-sm font-medium text-onyx line-clamp-1">
                  {offer.title}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                  {offer.discountText}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Highlighted Luxury Offer Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-onyx text-white border border-gold-800/50 shadow-2xl">
          {/* Subtle gold grid pattern background */}
          <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 relative z-10">
            {/* Left Content Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 md:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 text-[10px] font-semibold uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-gold-400" />
                    {activeOffer.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-champagne-200 text-[10px] font-medium uppercase tracking-wider">
                    {activeOffer.tag}
                  </span>
                </div>

                {/* Title and Headline */}
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white font-normal leading-tight">
                  {activeOffer.title}
                </h3>

                <p className="text-xs sm:text-sm text-champagne-200 leading-relaxed font-light max-w-xl">
                  {activeOffer.description}
                </p>
              </div>

              {/* Promo Code & Countdown Box */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  {/* Promo Code Box */}
                  <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-gold-400/30 flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <span className="text-[10px] uppercase tracking-wider text-champagne-300 font-semibold block">
                        Use Promo Code:
                      </span>
                      <span className="font-mono text-base font-bold text-gold-300 tracking-wider">
                        {activeOffer.code}
                      </span>
                    </div>

                    <Button
                      size="sm"
                      variant="gold"
                      onClick={() => handleCopyCode(activeOffer.code)}
                      className="h-8 px-3 text-xs font-semibold uppercase tracking-wider shadow-sm"
                    >
                      {copiedCode === activeOffer.code ? (
                        <span className="flex items-center gap-1 text-white">
                          <Check className="h-3.5 w-3.5 text-white" /> Copied
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Copy className="h-3 w-3" /> Copy
                        </span>
                      )}
                    </Button>
                  </div>

                  {/* Countdown Timer Box */}
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-champagne-300">
                      <Clock className="h-3.5 w-3.5 text-gold-400" />
                      <span className="text-[11px] uppercase tracking-wider font-medium">Ends in:</span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-xs font-bold text-white">
                      <div className="bg-black/40 px-1.5 py-1 rounded text-center">
                        <span>{String(timeLeft.days).padStart(2, "0")}</span>
                        <span className="block text-[8px] font-sans text-champagne-400 font-normal">d</span>
                      </div>
                      <span>:</span>
                      <div className="bg-black/40 px-1.5 py-1 rounded text-center">
                        <span>{String(timeLeft.hours).padStart(2, "0")}</span>
                        <span className="block text-[8px] font-sans text-champagne-400 font-normal">h</span>
                      </div>
                      <span>:</span>
                      <div className="bg-black/40 px-1.5 py-1 rounded text-center">
                        <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
                        <span className="block text-[8px] font-sans text-champagne-400 font-normal">m</span>
                      </div>
                      <span>:</span>
                      <div className="bg-black/40 px-1.5 py-1 rounded text-center">
                        <span className="text-gold-300">{String(timeLeft.seconds).padStart(2, "0")}</span>
                        <span className="block text-[8px] font-sans text-champagne-400 font-normal">s</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <Button
                    asChild
                    variant="gold-gradient"
                    size="lg"
                    className="w-full sm:w-auto text-xs font-semibold uppercase tracking-wider shadow-gold group"
                  >
                    <Link href={activeOffer.ctaLink} className="flex items-center gap-2">
                      <span>{activeOffer.ctaText}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>

                  <p className="text-[11px] text-champagne-400 font-light flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Applied automatically or via code at checkout</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual Image Column */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
              <Image
                src={activeOffer.image}
                alt={activeOffer.title}
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-onyx via-onyx/40 to-transparent" />

              {/* Floating perk badge */}
              <div className="absolute bottom-6 right-6 bg-white/95 text-onyx backdrop-blur-md p-3.5 rounded-2xl border border-gold-300 shadow-xl max-w-xs space-y-1">
                <div className="flex items-center gap-1.5 text-gold-700 text-xs font-bold uppercase tracking-wider">
                  <Gift className="h-4 w-4 text-gold-600" />
                  <span>{activeOffer.discountText}</span>
                </div>
                <p className="text-[11px] text-muted-foreground font-light leading-snug">
                  Handcrafted with signature velvet gift packaging & certificate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

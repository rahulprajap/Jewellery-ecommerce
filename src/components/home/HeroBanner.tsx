"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Gem,
  Award,
  ChevronLeft,
  ChevronRight,
  Lock,
  Coins,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CinematicSlide {
  id: string;
  tag: string;
  titleLight: string;
  titleBold: string;
  subtitle: string;
  image: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  hallmarkCode: string;
  metalPurity: string;
}

const cinematicSlides: CinematicSlide[] = [
  {
    id: "slide-1",
    tag: "Haute Joaillerie Necklace Edition",
    titleLight: "Imperial Grandeur.",
    titleBold: "Royal Diamond Necklaces.",
    subtitle:
      "Handcrafted in 100% BIS Hallmarked 22k & 18k solid gold with unique HUID laser seal, set with IGI-certified natural diamonds and cascading diamond tennis rivières.",
    image:
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1920&auto=format&fit=crop",
    primaryCtaText: "Explore Necklaces & Chokers",
    primaryCtaLink: "/categories/necklaces",
    secondaryCtaText: "Custom Necklace Studio",
    secondaryCtaLink: "/customizer",
    hallmarkCode: "Au916 BIS Hallmark",
    metalPurity: "22k & 18k Solid Gold",
  },
  {
    id: "slide-2",
    tag: "Royal Vivah Bridal Necklaces",
    titleLight: "Sacred Splendour.",
    titleBold: "Hand-Forged Bridal Malas.",
    subtitle:
      "Bespoke uncut Bikaner polki, Colombian emerald drops, and South Sea pearl rani haars forged by Jaipur and Kolkata master karigars for auspicious wedding celebrations.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1920&auto=format&fit=crop",
    primaryCtaText: "Shop Bridal Necklaces",
    primaryCtaLink: "/categories/high-jewellery",
    secondaryCtaText: "Book Salon Appointment",
    secondaryCtaLink: "/contact",
    hallmarkCode: "Au750 IGI Certified",
    metalPurity: "18k Solid Gold & Polki",
  },
  {
    id: "slide-3",
    tag: "Solid 22k & 24k Gold Vault",
    titleLight: "Investment Purity.",
    titleBold: "Solid 22k Gold Temple Haars.",
    subtitle:
      "Generational solid 22k yellow gold Nakshi malas and Kolkata filigree collar necklaces with zero touch guarantee, BIS 916 hallmarking, and live bullion spot pricing.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1920&auto=format&fit=crop",
    primaryCtaText: "Discover 22k Gold Necklaces",
    primaryCtaLink: "/categories/necklaces",
    secondaryCtaText: "Launch Live Customizer",
    secondaryCtaLink: "/customizer",
    hallmarkCode: "Au999 / Au916 Sealed",
    metalPurity: "22k Pure Bullion Gold",
  },
];

export function HeroBanner() {
  const [currentIdx, setCurrentIdx] = useState(0);

  // Auto-advance slide every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % cinematicSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = cinematicSlides[currentIdx];

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev === 0 ? cinematicSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % cinematicSlides.length);
  };

  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[88vh] bg-onyx text-white overflow-hidden flex items-center">
      {/* 1. Full-Bleed Background Images with Smooth Crossfade */}
      {cinematicSlides.map((s, idx) => (
        <div
          key={s.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            idx === currentIdx ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          )}
        >
          <Image
            src={s.image}
            alt={s.titleBold}
            fill
            priority={idx === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Multi-layered cinematic gradient overlays for pristine text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-black/60" />
        </div>
      ))}

      {/* 2. Atmospheric Ambient Golden Flare */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* 3. Main Hero Content Container */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 py-16 md:py-24 flex flex-col justify-between min-h-[75vh]">
        <div className="max-w-3xl space-y-6">
          {/* Top Tag & Hallmark Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-950/80 border border-gold-500/50 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] shadow-lg backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              <span>{slide.tag}</span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-champagne-200 text-xs font-mono backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>{slide.hallmarkCode}</span>
            </div>
          </div>

          {/* Grand Headline */}
          <div className="space-y-2">
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight leading-[1.08] text-white">
              <span className="block text-champagne-100 font-light">
                {slide.titleLight}
              </span>
              <span className="block text-gradient-gold font-bold">
                {slide.titleBold}
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-champagne-200/90 max-w-2xl leading-relaxed font-light">
            {slide.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <Button
              asChild
              variant="gold-gradient"
              size="lg"
              className="text-xs sm:text-sm font-semibold uppercase tracking-wider shadow-gold py-6 px-8 rounded-full text-onyx"
            >
              <Link href={slide.primaryCtaLink} className="flex items-center justify-center gap-2">
                <span>{slide.primaryCtaText}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-xs sm:text-sm font-semibold uppercase tracking-wider border-white/30 hover:bg-white/15 text-white py-6 px-8 rounded-full bg-white/5 backdrop-blur-md shadow-lg"
            >
              <Link href={slide.secondaryCtaLink} className="flex items-center justify-center gap-2">
                <Coins className="h-4 w-4 text-gold-400" />
                <span>{slide.secondaryCtaText}</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* 4. Bottom Row: Assurances & Slider Controls */}
        <div className="pt-12 mt-8 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full md:w-auto text-left">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>100% BIS Hallmarked</span>
              </div>
              <p className="text-[11px] text-champagne-300/80">6-Digit HUID Laser Seal</p>
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                <Gem className="h-3.5 w-3.5" />
                <span>IGI / SGL Certified</span>
              </div>
              <p className="text-[11px] text-champagne-300/80">Natural Ethical Diamonds</p>
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                <Award className="h-3.5 w-3.5" />
                <span>100% Lifetime Value</span>
              </div>
              <p className="text-[11px] text-champagne-300/80">Guaranteed Buyback Policy</p>
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                <Lock className="h-3.5 w-3.5" />
                <span>Armored Delivery</span>
              </div>
              <p className="text-[11px] text-champagne-300/80">Insured Pan-India Transit</p>
            </div>
          </div>

          {/* Slide Navigation Controls & Indicators */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2">
              {cinematicSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    currentIdx === idx
                      ? "w-8 bg-gold-400 shadow-sm"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                aria-label="Previous slide"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next slide"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

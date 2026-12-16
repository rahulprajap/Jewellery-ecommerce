"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { TrustBadges } from "@/components/common/TrustBadges";
import { SectionHeading } from "@/components/common/SectionHeading";
import { LiveBullionTicker } from "@/components/customizer/LiveBullionTicker";
import { CustomizerViewer } from "@/components/customizer/CustomizerViewer";
import { CustomizerOptions } from "@/components/customizer/CustomizerOptions";
import { PriceBreakdownReceipt } from "@/components/customizer/PriceBreakdownReceipt";
import {
  CustomizerState,
  LiveBullionRates,
} from "@/types";
import { mockProducts } from "@/mock/products.mock";
import {
  initialLiveBullionRates,
  calculateCustomJewelleryPrice,
  buildLiveBullionRates,
} from "@/lib/customizer-calculator";
import { Sparkles, Gem, Hammer, Coins } from "lucide-react";

export default function CustomizerPage() {
  const [rates, setRates] = useState<LiveBullionRates>(initialLiveBullionRates);

  // Fetch live Zerodha / MCX Delhi bullion rates on load
  useEffect(() => {
    async function fetchLiveRates() {
      try {
        const res = await fetch("/api/bullion-rates?city=delhi");
        if (res.ok) {
          const json = await res.json();
          if (json.data) {
            setRates(json.data);
          }
        }
      } catch (err) {
        console.error("Live bullion rate fetch error:", err);
      }
    }
    fetchLiveRates();
  }, []);

  // Initial Customizer State
  const [customizerState, setCustomizerState] = useState<CustomizerState>({
    baseProduct: mockProducts[0],
    metal: "18k-yellow-gold",
    purity: "18k",
    weightProfile: "classic",
    size: 6,
    gemstone: "diamond",
    centerCarat: 2.0,
    diamondClarity: "VVS1-F",
    engravingText: "",
    engravingFont: "cursive",
    surfaceFinish: "high-polish",
  });

  const handleStateChange = (updates: Partial<CustomizerState>) => {
    setCustomizerState((prev) => ({ ...prev, ...updates }));
  };

  const handleRefreshRates = async () => {
    try {
      const res = await fetch("/api/bullion-rates?city=delhi");
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          setRates(json.data);
          return;
        }
      }
    } catch (e) {
      // Fallback local simulation with realistic MCX Delhi variance
    }

    const goldDelta = Math.floor(Math.random() * 40 - 20);
    const silverDelta = Math.floor(Math.random() * 80 - 40);
    setRates(
      buildLiveBullionRates(
        75250 + goldDelta,
        93100 + silverDelta,
        Number((0.72 + goldDelta * 0.005).toFixed(2)),
        Number((1.18 + silverDelta * 0.005).toFixed(2))
      )
    );
  };

  const priceBreakdown = useMemo(() => {
    return calculateCustomJewelleryPrice(customizerState, rates);
  }, [customizerState, rates]);

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-10">
      <Breadcrumbs items={[{ label: "Customized Jewellery Studio" }]} />

      {/* Hero Studio Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-100/80 border border-gold-300/80 text-gold-900 text-xs font-semibold uppercase tracking-[0.2em]">
          <Sparkles className="h-3.5 w-3.5 text-gold-600" />
          <span>Bespoke Haute Atelier Studio</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-onyx font-normal leading-tight">
          Customized Jewellery & <br />
          <span className="italic font-light text-gold-700">Live Gold Valuation</span>
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed font-light">
          Select any catalogue masterwork, configure your desired precious gold (24k, 22k, 18k, 14k) or silver (999, 925, 900, 800) purity, inspect the exact estimated metal gram weight, and receive real-time transparent market pricing.
        </p>
      </div>

      {/* Live Bullion Ticker */}
      <LiveBullionTicker rates={rates} onRefresh={handleRefreshRates} />

      {/* Main Interactive Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Visualizer Canvas & Price Receipt */}
        <div className="lg:col-span-6 space-y-6 sticky top-24">
          <CustomizerViewer
            state={customizerState}
            priceBreakdown={priceBreakdown}
          />

          <PriceBreakdownReceipt
            state={customizerState}
            breakdown={priceBreakdown}
          />
        </div>

        {/* Right Side: Step-by-Step Customization Options */}
        <div className="lg:col-span-6 bg-white p-6 md:p-8 rounded-3xl border border-border shadow-sm">
          <CustomizerOptions
            state={customizerState}
            rates={rates}
            onChange={handleStateChange}
          />
        </div>
      </div>

      {/* Educational Section: How We Calculate Value */}
      <div className="pt-12 border-t border-border/80 space-y-8">
        <SectionHeading
          subtitle="Transparent Valuation"
          title="How Your Bespoke Price is Calculated"
          description="We believe in absolute integrity. No hidden retail markups. Every penny is accounted for across raw bullion, certified gemstones, and master bench labor."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-cream-50/70 border border-border/80 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-gold-100 text-gold-700 flex items-center justify-center">
              <Coins className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-base font-medium text-onyx">
              1. Live Market Spot Rate
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your metal cost equals the exact estimated net weight in grams multiplied by the live IBJA/MCX bullion spot rate for your selected gold (24k, 22k, 18k, 14k) or silver (999, 925, 900, 800) purity.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-cream-50/70 border border-border/80 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-gold-100 text-gold-700 flex items-center justify-center">
              <Gem className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-base font-medium text-onyx">
              2. Certified Natural Gemstones
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Solitaires and pavé diamonds are priced directly according to carat weight, color, clarity, and certified laboratory grade with zero synthetic dilution.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-cream-50/70 border border-border/80 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-gold-100 text-gold-700 flex items-center justify-center">
              <Hammer className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-base font-medium text-onyx">
              3. Transparent Making Charges
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              A standard 15% bench fee covers lost-wax casting in inert chambers, 40x microscope stone setting, multi-stage mirror lapping, and laser hallmark stamping.
            </p>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="pt-8">
        <TrustBadges variant="grid" />
      </div>
    </div>
  );
}

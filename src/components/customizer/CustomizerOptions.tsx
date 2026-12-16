"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  CustomizerState,
  LiveBullionRates,
  MetalType,
  MetalPurity,
  GemstoneType,
  WeightProfile,
  SurfaceFinish,
  EngravingFont,
  Product,
} from "@/types";
import { mockProducts } from "@/mock/products.mock";
import { Scale, Check, Sparkles, Gem, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomizerOptionsProps {
  state: CustomizerState;
  rates: LiveBullionRates;
  onChange: (updates: Partial<CustomizerState>) => void;
  className?: string;
}

const categoriesFilter = [
  { id: "all", label: "All Masterpieces" },
  { id: "high-jewellery", label: "High Jewellery" },
  { id: "rings", label: "Rings & Solitaires" },
  { id: "necklaces", label: "Necklaces" },
  { id: "earrings", label: "Earrings" },
  { id: "bracelets", label: "Bangles & Bracelets" },
];

const puritiesList: {
  id: MetalPurity;
  metal: MetalType;
  label: string;
  hallmark: string;
  rateKey: keyof Omit<LiveBullionRates, "lastUpdated">;
  description: string;
  accentBg: string;
}[] = [
  // 4 Gold Purities
  {
    id: "24k",
    metal: "18k-yellow-gold",
    label: "24k Pure Gold",
    hallmark: "Au999",
    rateKey: "gold24k",
    description: "99.9% Pure Investment Bullion",
    accentBg: "bg-amber-100 text-amber-900 border-amber-300",
  },
  {
    id: "22k",
    metal: "18k-yellow-gold",
    label: "22k Royal Gold",
    hallmark: "Au916",
    rateKey: "gold22k",
    description: "91.6% BIS Hallmarked Royal Gold",
    accentBg: "bg-yellow-100 text-yellow-900 border-yellow-300",
  },
  {
    id: "18k",
    metal: "18k-yellow-gold",
    label: "18k Fine Gold",
    hallmark: "Au750",
    rateKey: "gold18k",
    description: "75.0% Diamond Jewellery Standard",
    accentBg: "bg-gold-100 text-gold-900 border-gold-300",
  },
  {
    id: "14k",
    metal: "18k-yellow-gold",
    label: "14k Everyday Gold",
    hallmark: "Au585",
    rateKey: "gold14k",
    description: "58.5% Resilient Daily Wear",
    accentBg: "bg-champagne-100 text-champagne-900 border-champagne-300",
  },
  // 4 Silver Purities
  {
    id: "ag999",
    metal: "sterling-silver",
    label: "999 Fine Silver",
    hallmark: "Ag999",
    rateKey: "silver999",
    description: "99.9% Pure Silver Bullion",
    accentBg: "bg-slate-100 text-slate-900 border-slate-300",
  },
  {
    id: "ag925",
    metal: "sterling-silver",
    label: "925 Sterling Silver",
    hallmark: "Ag925",
    rateKey: "silver925",
    description: "92.5% Standard Sterling Hallmark",
    accentBg: "bg-gray-100 text-gray-900 border-gray-300",
  },
  {
    id: "ag900",
    metal: "sterling-silver",
    label: "900 Coin Silver",
    hallmark: "Ag900",
    rateKey: "silver900",
    description: "90.0% Traditional Coin Silver",
    accentBg: "bg-zinc-100 text-zinc-900 border-zinc-300",
  },
  {
    id: "ag800",
    metal: "sterling-silver",
    label: "800 German Silver",
    hallmark: "Ag800",
    rateKey: "silver800",
    description: "80.0% Heavy Artifacts & Ornaments",
    accentBg: "bg-neutral-100 text-neutral-900 border-neutral-300",
  },
];

const metalColors: { id: MetalType; label: string; previewClass: string }[] = [
  { id: "18k-yellow-gold", label: "Yellow Gold", previewClass: "bg-[#D4AF37]" },
  { id: "18k-white-gold", label: "White Gold", previewClass: "bg-[#E5E7EB]" },
  { id: "18k-rose-gold", label: "Rose Gold", previewClass: "bg-[#E8B4B8]" },
  { id: "sterling-silver", label: "Pure Silver", previewClass: "bg-[#CBD5E1]" },
];

const weightProfiles: { id: WeightProfile; label: string; desc: string; multiplier: string }[] = [
  { id: "delicate", label: "Delicate Profile", desc: "Lightweight (~0.78x)", multiplier: "-22% Gold Weight" },
  { id: "classic", label: "Classic Atelier", desc: "Standard (~1.00x)", multiplier: "Standard Benchmark" },
  { id: "heavyweight", label: "Substantial Heirloom", desc: "Heavy (~1.45x)", multiplier: "+45% Solid Gold" },
];

const gemstones: { id: GemstoneType; label: string; desc: string }[] = [
  { id: "diamond", label: "Certified Natural Diamond", desc: "IGI / GIA Triple-EX Diamond" },
  { id: "emerald", label: "Natural Emerald", desc: "Colombian Minor-Oil Royal Green" },
  { id: "sapphire", label: "Royal Sapphire", desc: "Ceylon Royal Blue Cushion" },
  { id: "ruby", label: "Burmese Ruby", desc: "Pigeon Blood Natural Crimson" },
  { id: "pearl", label: "South Sea Pearl", desc: "AAA Lustre Natural Pearl" },
  { id: "none", label: "Pure Metal (No Stones)", desc: "Solid Hallmarked Gold/Silver" },
];

const caratSizes = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0];

const surfaceFinishes: { id: SurfaceFinish; label: string; desc: string }[] = [
  { id: "high-polish", label: "High Mirror Polish", desc: "Ultra-reflective diamond paste sheen" },
  { id: "satin-matte", label: "Silk Satin Matte", desc: "Understated contemporary silk finish" },
  { id: "hand-hammered", label: "Hand Hammered", desc: "Artisanal micro-facets catching light" },
  { id: "florentine", label: "Florentine Crosshatch", desc: "Historic Italian hand-engraved texture" },
];

export function CustomizerOptions({
  state,
  rates,
  onChange,
  className,
}: CustomizerOptionsProps) {
  // Category Filter State
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return mockProducts;
    return mockProducts.filter((p) => p.categorySlug === selectedCategory);
  }, [selectedCategory]);

  const getRateForPurity = (rateKey: string): number => {
    const rateItem = (rates as unknown as Record<string, { pricePerGram?: number } | undefined>)[rateKey];
    return rateItem?.pricePerGram || 0;
  };

  const currentRateKey = puritiesList.find((p) => p.id === state.purity)?.rateKey || "gold18k";
  const currentSpotRate = getRateForPurity(currentRateKey);

  const handleMetalChange = (metal: MetalType) => {
    let purity: MetalPurity = state.purity;
    if (metal === "sterling-silver" && !purity.startsWith("ag")) {
      purity = "ag999";
    } else if (metal !== "sterling-silver" && purity.startsWith("ag")) {
      purity = "18k";
    }
    onChange({ metal, purity });
  };

  return (
    <div className={cn("space-y-8 text-onyx", className)}>
      {/* 1. Category Selection & Catalogue Design Grid */}
      <div className="space-y-4 pb-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full bg-gold-600 text-white flex items-center justify-center text-xs font-bold font-mono">
              1
            </span>
            <h3 className="font-serif text-base font-semibold text-onyx">
              Select Category & Base Design
            </h3>
          </div>
          <span className="text-xs font-medium text-gold-700 bg-gold-50 px-2.5 py-1 rounded-full border border-gold-200">
            {state.baseProduct.name}
          </span>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categoriesFilter.map((cat) => {
            const isCategoryActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                  isCategoryActive
                    ? "bg-onyx text-white shadow-sm font-semibold"
                    : "bg-white border border-border text-muted-foreground hover:text-onyx hover:bg-cream-50"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Catalogue Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {filteredProducts.map((product) => {
            const isSelected = state.baseProduct.id === product.id;
            return (
              <button
                key={product.id}
                onClick={() =>
                  onChange({
                    baseProduct: product,
                    gemstone: product.gemstone,
                  })
                }
                className={cn(
                  "p-2.5 rounded-2xl border text-left transition-all flex flex-col items-center gap-2 group relative overflow-hidden",
                  isSelected
                    ? "bg-gold-50/80 border-gold-500 ring-2 ring-gold-400 shadow-sm"
                    : "bg-white border-border hover:border-gold-300 hover:shadow-sm"
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 z-10 h-5 w-5 rounded-full bg-gold-600 text-white flex items-center justify-center shadow">
                    <Check className="h-3 w-3" />
                  </div>
                )}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-cream-50">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="w-full text-center space-y-0.5">
                  <span className="text-[11px] font-medium text-onyx line-clamp-1 block">
                    {product.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground block font-mono">
                    {product.category}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Precious Metal Purity & Color Finish */}
      <div className="space-y-4 pb-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full bg-gold-600 text-white flex items-center justify-center text-xs font-bold font-mono">
              2
            </span>
            <h3 className="font-serif text-base font-semibold text-onyx">
              Precious Metal & Purity
            </h3>
          </div>
          <span className="text-xs text-muted-foreground font-mono bg-cream-50 px-2.5 py-1 rounded-full border border-border">
            Spot Rate: <strong className="text-gold-800">₹{currentSpotRate.toLocaleString("en-IN")}/g</strong>
          </span>
        </div>

        {/* Metal Color Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {metalColors.map((m) => {
            const isSelected = state.metal === m.id;
            return (
              <button
                key={m.id}
                onClick={() => handleMetalChange(m.id)}
                className={cn(
                  "p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-2",
                  isSelected
                    ? "bg-gold-50 border-gold-500 ring-1 ring-gold-500 shadow-sm"
                    : "bg-white border-border hover:bg-cream-50"
                )}
              >
                <div
                  className={cn(
                    "h-6 w-6 rounded-full shadow-inner border border-black/10",
                    m.previewClass
                  )}
                />
                <span className="text-xs font-medium text-onyx">{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* 4 Gold & 4 Silver Purities List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          {puritiesList.map((p) => {
            const isSelected = state.purity === p.id;
            const spotRate = getRateForPurity(p.rateKey);

            return (
              <button
                key={p.id}
                onClick={() =>
                  onChange({
                    purity: p.id,
                    metal: p.metal,
                  })
                }
                className={cn(
                  "p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-3",
                  isSelected
                    ? "bg-gold-50 border-gold-500 ring-1 ring-gold-500 shadow-sm"
                    : "bg-white border-border hover:bg-cream-50"
                )}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs text-onyx">{p.label}</span>
                    <span
                      className={cn(
                        "text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border",
                        p.accentBg
                      )}
                    >
                      {p.hallmark}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">{p.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-xs font-bold text-onyx block">
                    ₹{spotRate.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[9px] text-muted-foreground">/ gram</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Weight Profile & Surface Finish */}
      <div className="space-y-4 pb-6 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-full bg-gold-600 text-white flex items-center justify-center text-xs font-bold font-mono">
            3
          </span>
          <h3 className="font-serif text-base font-semibold text-onyx">
            Weight Density & Surface Finish
          </h3>
        </div>

        {/* Weight Multiplier Profiles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {weightProfiles.map((w) => {
            const isSelected = state.weightProfile === w.id;
            return (
              <button
                key={w.id}
                onClick={() => onChange({ weightProfile: w.id })}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all space-y-1",
                  isSelected
                    ? "bg-gold-50 border-gold-500 ring-1 ring-gold-500 shadow-sm"
                    : "bg-white border-border hover:bg-cream-50"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-onyx">{w.label}</span>
                  <Scale className="h-3.5 w-3.5 text-gold-600" />
                </div>
                <p className="text-[10px] text-muted-foreground">{w.desc}</p>
                <span className="text-[10px] font-mono font-medium text-gold-800 block">
                  {w.multiplier}
                </span>
              </button>
            );
          })}
        </div>

        {/* Surface Finishes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
          {surfaceFinishes.map((f) => {
            const isSelected = state.surfaceFinish === f.id;
            return (
              <button
                key={f.id}
                onClick={() => onChange({ surfaceFinish: f.id })}
                className={cn(
                  "p-2.5 rounded-xl border text-center transition-all space-y-0.5",
                  isSelected
                    ? "bg-gold-50 border-gold-500 ring-1 ring-gold-500 font-semibold"
                    : "bg-white border-border hover:bg-cream-50"
                )}
              >
                <span className="text-xs text-onyx block">{f.label}</span>
                <span className="text-[9px] text-muted-foreground block line-clamp-1">{f.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Gemstone & Carats */}
      <div className="space-y-4 pb-6 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-full bg-gold-600 text-white flex items-center justify-center text-xs font-bold font-mono">
            4
          </span>
          <h3 className="font-serif text-base font-semibold text-onyx">
            Center Gemstone & Carats
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {gemstones.map((gem) => {
            const isSelected = state.gemstone === gem.id;
            return (
              <button
                key={gem.id}
                onClick={() => onChange({ gemstone: gem.id })}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all space-y-0.5",
                  isSelected
                    ? "bg-gold-50 border-gold-500 ring-1 ring-gold-500 shadow-sm"
                    : "bg-white border-border hover:bg-cream-50"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-onyx">{gem.label}</span>
                  <Gem className="h-3 w-3 text-gold-600" />
                </div>
                <p className="text-[10px] text-muted-foreground line-clamp-1">{gem.desc}</p>
              </button>
            );
          })}
        </div>

        {state.gemstone !== "none" && (
          <div className="pt-2 space-y-2">
            <label className="text-xs font-medium text-onyx flex items-center justify-between">
              <span>Center Stone Carat Weight:</span>
              <strong className="font-mono text-gold-800">{state.centerCarat} Carats</strong>
            </label>
            <div className="flex items-center gap-2">
              {caratSizes.map((c) => (
                <button
                  key={c}
                  onClick={() => onChange({ centerCarat: c })}
                  className={cn(
                    "flex-1 py-2 rounded-lg border text-xs font-mono font-medium transition-all",
                    state.centerCarat === c
                      ? "bg-onyx text-white border-onyx shadow-sm"
                      : "bg-white border-border hover:border-gold-300 text-onyx"
                  )}
                >
                  {c.toFixed(1)} ct
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 5. Custom Inscription & Size */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-full bg-gold-600 text-white flex items-center justify-center text-xs font-bold font-mono">
            5
          </span>
          <h3 className="font-serif text-base font-semibold text-onyx">
            Size & Custom Laser Inscription
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-onyx">Ring / Wrist Size</label>
            <select
              value={state.size}
              onChange={(e) => onChange({ size: Number(e.target.value) })}
              aria-label="Select ring or wrist size"
              className="w-full p-2.5 rounded-xl border border-border bg-white text-xs font-medium text-onyx focus:outline-none focus:ring-2 focus:ring-gold-500"
            >
              {[4, 5, 6, 7, 8, 9, 10, 11, 12].map((s) => (
                <option key={s} value={s}>
                  Size {s} (Standard Indian Bureau Scale)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-onyx">Laser Inscription Text</label>
            <input
              type="text"
              maxLength={20}
              placeholder="e.g. A & K 2026"
              value={state.engravingText}
              onChange={(e) => onChange({ engravingText: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-border bg-white text-xs text-onyx focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

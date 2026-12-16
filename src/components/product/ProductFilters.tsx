"use client";

import React, { useState } from "react";
import { FilterState, MetalType, GemstoneType, MetalPurity } from "@/types";
import { mockCategories } from "@/mock/categories.mock";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Star,
  X,
  SlidersHorizontal,
  Coins,
  ShieldCheck,
  Gem,
  Tag,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductFiltersProps {
  filters: FilterState;
  onCategoryChange: (slug?: string) => void;
  onToggleMetal: (metal: MetalType) => void;
  onTogglePurity: (purity: MetalPurity) => void;
  onToggleGemstone: (gemstone: GemstoneType) => void;
  onMinRatingChange?: (rating?: number) => void;
  onPriceRangeChange?: (range: [number, number]) => void;
  onToggleInStockOnly: () => void;
  onResetFilters: () => void;
  onRemoveFilter?: (key: keyof FilterState | "price" | "rating", value?: any) => void;
  className?: string;
  isCategoryFixed?: boolean;
}

const metalsList: { id: MetalType; label: string; color: string; ringColor: string }[] = [
  { id: "18k-yellow-gold", label: "Yellow Gold", color: "#D4AF37", ringColor: "#AA853D" },
  { id: "18k-white-gold", label: "White Gold", color: "#E5E7EB", ringColor: "#9CA3AF" },
  { id: "18k-rose-gold", label: "Rose Gold", color: "#E8B4B8", ringColor: "#B58287" },
  { id: "sterling-silver", label: "Fine Silver", color: "#D1D5DB", ringColor: "#6B7280" },
];

const puritiesList: {
  id: MetalPurity;
  label: string;
  hallmark: string;
  description: string;
  accentBg: string;
}[] = [
  {
    id: "24k",
    label: "24k Pure Gold",
    hallmark: "Au999",
    description: "99.9% Pure Investment Grade",
    accentBg: "bg-amber-100 text-amber-900 border-amber-300",
  },
  {
    id: "22k",
    label: "22k Royal Gold",
    hallmark: "Au916",
    description: "91.6% BIS Hallmarked Royal Gold",
    accentBg: "bg-yellow-100 text-yellow-900 border-yellow-300",
  },
  {
    id: "18k",
    label: "18k Fine Gold",
    hallmark: "Au750",
    description: "75.0% Diamond Jewellery Standard",
    accentBg: "bg-gold-100 text-gold-900 border-gold-300",
  },
  {
    id: "14k",
    label: "14k Everyday Gold",
    hallmark: "Au585",
    description: "58.5% Resilient Daily Wear",
    accentBg: "bg-champagne-100 text-champagne-900 border-champagne-300",
  },
  {
    id: "ag999",
    label: "999 Fine Silver",
    hallmark: "Ag999",
    description: "99.9% Pure Silver Bullion",
    accentBg: "bg-slate-100 text-slate-800 border-slate-300",
  },
  {
    id: "ag925",
    label: "925 Sterling Silver",
    hallmark: "Ag925",
    description: "92.5% Standard Sterling Hallmark",
    accentBg: "bg-gray-100 text-gray-800 border-gray-300",
  },
  {
    id: "ag900",
    label: "900 Coin Silver",
    hallmark: "Ag900",
    description: "90.0% Traditional Coin Silver",
    accentBg: "bg-zinc-100 text-zinc-800 border-zinc-300",
  },
  {
    id: "ag800",
    label: "800 German Silver",
    hallmark: "Ag800",
    description: "80.0% Heavy Artifacts & Ornaments",
    accentBg: "bg-neutral-100 text-neutral-800 border-neutral-300",
  },
];

const ratingTiers: { value: number; label: string; countText: string }[] = [
  { value: 5.0, label: "5.0 Stars", countText: "Flawless Reviews" },
  { value: 4.8, label: "4.8 & Above", countText: "Exceptional" },
  { value: 4.5, label: "4.5 & Above", countText: "Client Favorites" },
  { value: 4.0, label: "4.0 & Above", countText: "Highly Rated" },
];

const pricePresets: { label: string; range: [number, number] }[] = [
  { label: "Under ₹1,50,000", range: [0, 150000] },
  { label: "₹1.5L – ₹3.5L", range: [150000, 350000] },
  { label: "₹3.5L – ₹7.5L", range: [350000, 750000] },
  { label: "₹7.5L & Above", range: [750000, 1500000] },
];

const gemstonesList: { id: GemstoneType; label: string; color: string }[] = [
  { id: "diamond", label: "Certified Diamond", color: "#E0F2FE" },
  { id: "emerald", label: "Colombian Emerald", color: "#D1FAE5" },
  { id: "sapphire", label: "Royal Sapphire", color: "#DBEAFE" },
  { id: "ruby", label: "Burmese Ruby", color: "#FFE4E6" },
  { id: "pearl", label: "South Sea Golden Pearl", color: "#FEF3C7" },
  { id: "none", label: "All Gold (No Gemstones)", color: "#FDE68A" },
];

export function ProductFilters({
  filters,
  onCategoryChange,
  onToggleMetal,
  onTogglePurity,
  onToggleGemstone,
  onMinRatingChange,
  onPriceRangeChange,
  onToggleInStockOnly,
  onResetFilters,
  onRemoveFilter,
  className,
  isCategoryFixed = false,
}: ProductFiltersProps) {
  // Collapsible section state
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    price: true,
    rating: true,
    metals: true,
    purity: true,
    gemstones: false,
  });

  // Local price input state for smooth typing
  const [minPriceInput, setMinPriceInput] = useState<string>(
    filters.priceRange[0].toString()
  );
  const [maxPriceInput, setMaxPriceInput] = useState<string>(
    filters.priceRange[1].toString()
  );

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handlePriceApply = () => {
    const min = Math.max(0, parseInt(minPriceInput) || 0);
    const max = Math.min(1500000, Math.max(min, parseInt(maxPriceInput) || 1500000));
    if (onPriceRangeChange) {
      onPriceRangeChange([min, max]);
    }
  };

  const handlePresetPrice = (range: [number, number]) => {
    setMinPriceInput(range[0].toString());
    setMaxPriceInput(range[1].toString());
    if (onPriceRangeChange) {
      onPriceRangeChange(range);
    }
  };

  const isPriceFiltered =
    filters.priceRange[0] > 0 || filters.priceRange[1] < 1500000;

  return (
    <aside
      className={cn(
        "space-y-6 text-sm bg-white/60 p-5 rounded-2xl border border-border/80 shadow-sm backdrop-blur-sm",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-gold-100/70 border border-gold-300/60 flex items-center justify-center text-gold-700">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-serif text-base font-medium text-onyx leading-none">
              Refine Atelier
            </h3>
            <span className="text-[10px] text-muted-foreground font-sans">
              Precision fine jewellery filters
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={onResetFilters}
          className="text-xs text-muted-foreground hover:text-gold-700 hover:bg-gold-50 h-8 px-2.5 rounded-lg transition-colors"
        >
          <RotateCcw className="h-3 w-3 mr-1.5" /> Reset
        </Button>
      </div>

      {/* Active Filter Chips (if any) */}
      {(filters.category ||
        filters.metals.length > 0 ||
        filters.purities.length > 0 ||
        filters.gemstones.length > 0 ||
        isPriceFiltered ||
        filters.minRating ||
        filters.inStockOnly) && (
        <div className="space-y-2 pb-4 border-b border-border/60">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Active Filters</span>
            <button
              onClick={onResetFilters}
              className="text-[10px] lowercase text-gold-700 hover:underline"
            >
              clear all
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {/* Category Chip */}
            {filters.category && !isCategoryFixed && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-50 border border-gold-300 text-gold-900 text-xs font-medium">
                <span>
                  {mockCategories.find((c) => c.slug === filters.category)?.name ||
                    filters.category}
                </span>
                <button
                  onClick={() =>
                    onRemoveFilter ? onRemoveFilter("category") : onCategoryChange(undefined)
                  }
                  className="hover:text-gold-950 p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {/* Price Chip */}
            {isPriceFiltered && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-50 border border-gold-300 text-gold-900 text-xs font-medium">
                <span>
                  ₹{filters.priceRange[0].toLocaleString("en-IN")} – ₹
                  {filters.priceRange[1].toLocaleString("en-IN")}
                </span>
                <button
                  onClick={() =>
                    onRemoveFilter
                      ? onRemoveFilter("price")
                      : onPriceRangeChange?.([0, 1500000])
                  }
                  className="hover:text-gold-950 p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {/* Rating Chip */}
            {filters.minRating && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-medium">
                <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                <span>{filters.minRating}★ & Up</span>
                <button
                  onClick={() =>
                    onRemoveFilter
                      ? onRemoveFilter("rating")
                      : onMinRatingChange?.(undefined)
                  }
                  className="hover:text-amber-950 p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {/* Metals Chips */}
            {filters.metals.map((m) => {
              const metalInfo = metalsList.find((item) => item.id === m);
              return (
                <span
                  key={m}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border text-xs font-medium"
                >
                  <span
                    className="h-2 w-2 rounded-full border border-black/20"
                    style={{ backgroundColor: metalInfo?.color }}
                  />
                  <span>{metalInfo?.label || m}</span>
                  <button
                    onClick={() =>
                      onRemoveFilter
                        ? onRemoveFilter("metals", m)
                        : onToggleMetal(m)
                    }
                    className="hover:text-onyx p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })}

            {/* Purities Chips */}
            {filters.purities.map((p) => {
              const purityInfo = puritiesList.find((item) => item.id === p);
              return (
                <span
                  key={p}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-100 text-gold-900 border border-gold-300 text-xs font-medium"
                >
                  <span className="font-mono text-[10px] font-bold">
                    {purityInfo?.hallmark || p}
                  </span>
                  <span>{purityInfo?.label.split(" ")[0]}</span>
                  <button
                    onClick={() =>
                      onRemoveFilter
                        ? onRemoveFilter("purities", p)
                        : onTogglePurity(p)
                    }
                    className="hover:text-onyx p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })}

            {/* Gemstones Chips */}
            {filters.gemstones.map((g) => {
              const gemInfo = gemstonesList.find((item) => item.id === g);
              return (
                <span
                  key={g}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border text-xs font-medium"
                >
                  <span>{gemInfo?.label || g}</span>
                  <button
                    onClick={() =>
                      onRemoveFilter
                        ? onRemoveFilter("gemstones", g)
                        : onToggleGemstone(g)
                    }
                    className="hover:text-onyx p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })}

            {/* In Stock Chip */}
            {filters.inStockOnly && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-medium">
                <span>In Stock Only</span>
                <button
                  onClick={() =>
                    onRemoveFilter
                      ? onRemoveFilter("inStockOnly")
                      : onToggleInStockOnly()
                  }
                  className="hover:text-emerald-950 p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
          </div>
        </div>
      )}

      {/* 1. Category Filter Section */}
      {!isCategoryFixed && (
        <div className="space-y-3 pb-5 border-b border-border/70">
          <button
            onClick={() => toggleSection("categories")}
            className="flex items-center justify-between w-full text-left group"
          >
            <div className="flex items-center gap-2">
              <Tag className="h-3.5 w-3.5 text-gold-600" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-onyx group-hover:text-gold-700 transition-colors">
                Categories
              </h4>
            </div>
            {openSections.categories ? (
              <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            )}
          </button>

          {openSections.categories && (
            <div className="space-y-1.5 pt-1 animate-fadeIn">
              <button
                onClick={() => onCategoryChange(undefined)}
                className={cn(
                  "flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs transition-all",
                  !filters.category
                    ? "bg-gold-100/70 text-gold-900 font-semibold border border-gold-300/70"
                    : "text-muted-foreground hover:bg-gold-50/60 hover:text-onyx"
                )}
              >
                <span>All Collections</span>
                <span className="text-[10px] text-muted-foreground font-mono">
                  {mockCategories.reduce((acc, c) => acc + c.itemCount, 0)}
                </span>
              </button>

              {mockCategories.map((cat) => {
                const isSelected = filters.category === cat.slug;
                return (
                  <button
                    key={cat.id}
                    onClick={() => onCategoryChange(isSelected ? undefined : cat.slug)}
                    className={cn(
                      "flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs transition-all",
                      isSelected
                        ? "bg-gold-100/70 text-gold-900 font-semibold border border-gold-300/70"
                        : "text-muted-foreground hover:bg-gold-50/60 hover:text-onyx"
                    )}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {cat.itemCount}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 2. Price Filter Section */}
      <div className="space-y-3 pb-5 border-b border-border/70">
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full text-left group"
        >
          <div className="flex items-center gap-2">
            <Coins className="h-3.5 w-3.5 text-gold-600" />
            <h4 className="text-xs font-semibold uppercase tracking-wider text-onyx group-hover:text-gold-700 transition-colors">
              Price Range
            </h4>
          </div>
          {openSections.price ? (
            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </button>

        {openSections.price && (
          <div className="space-y-3 pt-1 animate-fadeIn">
            {/* Quick Price Preset Buttons */}
            <div className="grid grid-cols-2 gap-1.5">
              {pricePresets.map((preset) => {
                const isPresetActive =
                  filters.priceRange[0] === preset.range[0] &&
                  filters.priceRange[1] === preset.range[1];

                return (
                  <button
                    key={preset.label}
                    onClick={() => handlePresetPrice(preset.range)}
                    className={cn(
                      "px-2 py-1.5 rounded-lg text-[11px] font-medium border text-center transition-all",
                      isPresetActive
                        ? "bg-gold-600 text-white border-gold-600 shadow-sm"
                        : "bg-card border-border/80 text-onyx hover:border-gold-300 hover:bg-gold-50/50"
                    )}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Custom Min / Max Inputs */}
            <div className="flex items-center gap-2 pt-1">
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-mono">
                  ₹
                </span>
                <input
                  type="number"
                  placeholder="Min"
                  value={minPriceInput}
                  onChange={(e) => setMinPriceInput(e.target.value)}
                  className="w-full pl-6 pr-2 py-1.5 bg-background border border-border rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-gold-500"
                />
              </div>
              <span className="text-muted-foreground text-xs font-light">—</span>
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-mono">
                  ₹
                </span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPriceInput}
                  onChange={(e) => setMaxPriceInput(e.target.value)}
                  className="w-full pl-6 pr-2 py-1.5 bg-background border border-border rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-gold-500"
                />
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handlePriceApply}
                className="h-8 px-2.5 text-xs text-onyx hover:bg-gold-50 hover:text-gold-800 border-border"
              >
                Go
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Customer Rating Filter Section */}
      <div className="space-y-3 pb-5 border-b border-border/70">
        <button
          onClick={() => toggleSection("rating")}
          className="flex items-center justify-between w-full text-left group"
        >
          <div className="flex items-center gap-2">
            <Star className="h-3.5 w-3.5 text-gold-600 fill-gold-600/30" />
            <h4 className="text-xs font-semibold uppercase tracking-wider text-onyx group-hover:text-gold-700 transition-colors">
              Customer Rating
            </h4>
          </div>
          {openSections.rating ? (
            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </button>

        {openSections.rating && (
          <div className="space-y-1.5 pt-1 animate-fadeIn">
            {ratingTiers.map((tier) => {
              const isSelected = filters.minRating === tier.value;
              return (
                <button
                  key={tier.value}
                  onClick={() =>
                    onMinRatingChange?.(isSelected ? undefined : tier.value)
                  }
                  className={cn(
                    "flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs transition-all",
                    isSelected
                      ? "bg-amber-50 text-amber-950 font-semibold border border-amber-300"
                      : "text-onyx hover:bg-amber-50/40 hover:text-amber-900"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={cn(
                            "h-3 w-3",
                            star <= Math.floor(tier.value)
                              ? "fill-amber-400 text-amber-400"
                              : tier.value % 1 >= 0.5 && star === Math.ceil(tier.value)
                              ? "fill-amber-400/60 text-amber-400"
                              : "fill-transparent text-border"
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium">{tier.label}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-sans">
                    {tier.countText}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Precious Metal Types Filter Section */}
      <div className="space-y-3 pb-5 border-b border-border/70">
        <button
          onClick={() => toggleSection("metals")}
          className="flex items-center justify-between w-full text-left group"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            <h4 className="text-xs font-semibold uppercase tracking-wider text-onyx group-hover:text-gold-700 transition-colors">
              Precious Metal
            </h4>
          </div>
          {openSections.metals ? (
            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </button>

        {openSections.metals && (
          <div className="space-y-2 pt-1 animate-fadeIn">
            {metalsList.map((m) => {
              const isChecked = filters.metals.includes(m.id);
              return (
                <label
                  key={m.id}
                  className={cn(
                    "flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs transition-colors border",
                    isChecked
                      ? "bg-gold-50/80 border-gold-300 text-onyx font-medium"
                      : "border-transparent hover:bg-cream-50 text-onyx"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <Checkbox
                      checked={isChecked}
                      onCheckedChange={() => onToggleMetal(m.id)}
                    />
                    <span
                      className="h-3.5 w-3.5 rounded-full border shadow-sm shrink-0"
                      style={{
                        backgroundColor: m.color,
                        borderColor: m.ringColor,
                      }}
                    />
                    <span>{m.label}</span>
                  </div>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. Gold & Metal Purity Filter Section */}
      <div className="space-y-3 pb-5 border-b border-border/70">
        <button
          onClick={() => toggleSection("purity")}
          className="flex items-center justify-between w-full text-left group"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-gold-600" />
            <h4 className="text-xs font-semibold uppercase tracking-wider text-onyx group-hover:text-gold-700 transition-colors">
              Gold & Metal Purity
            </h4>
          </div>
          {openSections.purity ? (
            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </button>

        {openSections.purity && (
          <div className="space-y-2 pt-1 animate-fadeIn">
            {puritiesList.map((p) => {
              const isChecked = filters.purities.includes(p.id);
              return (
                <label
                  key={p.id}
                  className={cn(
                    "flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs transition-colors border",
                    isChecked
                      ? "bg-gold-50 border-gold-300 text-onyx font-medium"
                      : "border-border/40 hover:bg-cream-50/70 text-onyx"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <Checkbox
                      checked={isChecked}
                      onCheckedChange={() => onTogglePurity(p.id)}
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-onyx">{p.label}</span>
                      <span className="text-[10px] text-muted-foreground">
                        {p.description}
                      </span>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border",
                      p.accentBg
                    )}
                  >
                    {p.hallmark}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 6. Gemstones Filter Section */}
      <div className="space-y-3 pb-5 border-b border-border/70">
        <button
          onClick={() => toggleSection("gemstones")}
          className="flex items-center justify-between w-full text-left group"
        >
          <div className="flex items-center gap-2">
            <Gem className="h-3.5 w-3.5 text-gold-600" />
            <h4 className="text-xs font-semibold uppercase tracking-wider text-onyx group-hover:text-gold-700 transition-colors">
              Gemstone Selection
            </h4>
          </div>
          {openSections.gemstones ? (
            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </button>

        {openSections.gemstones && (
          <div className="space-y-2 pt-1 animate-fadeIn">
            {gemstonesList.map((g) => {
              const isChecked = filters.gemstones.includes(g.id);
              return (
                <label
                  key={g.id}
                  className={cn(
                    "flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs transition-colors border",
                    isChecked
                      ? "bg-gold-50 border-gold-300 text-onyx font-medium"
                      : "border-transparent hover:bg-cream-50 text-onyx"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <Checkbox
                      checked={isChecked}
                      onCheckedChange={() => onToggleGemstone(g.id)}
                    />
                    <span>{g.label}</span>
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: g.color }}
                  />
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 7. Ready to Ship (In Stock Only) */}
      <div className="pt-2">
        <label className="flex items-center justify-between p-2.5 rounded-xl cursor-pointer text-xs bg-cream-50/90 border border-border/80 hover:border-gold-300 transition-colors">
          <div className="flex items-center gap-2.5">
            <Checkbox
              checked={filters.inStockOnly}
              onCheckedChange={onToggleInStockOnly}
            />
            <div className="flex flex-col">
              <span className="font-medium text-onyx">Ready to Ship</span>
              <span className="text-[10px] text-muted-foreground">
                In stock at our atelier
              </span>
            </div>
          </div>
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        </label>
      </div>
    </aside>
  );
}

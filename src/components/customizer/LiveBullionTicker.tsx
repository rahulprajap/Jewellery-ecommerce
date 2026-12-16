"use client";

import React, { useState } from "react";
import { LiveBullionRates } from "@/types";
import { Sparkles, TrendingUp, TrendingDown, RefreshCw, Activity, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface LiveBullionTickerProps {
  rates: LiveBullionRates;
  onRefresh?: () => void;
  className?: string;
}

export function LiveBullionTicker({
  rates,
  onRefresh,
  className,
}: LiveBullionTickerProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshClick = () => {
    setIsRefreshing(true);
    if (onRefresh) onRefresh();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  const gold = rates.gold24k;
  const silver = rates.silver999;

  return (
    <div
      className={cn(
        "rounded-2xl bg-gradient-to-r from-onyx via-onyx to-[#1A1815] text-white p-5 md:p-6 border border-gold-800/60 shadow-2xl relative overflow-hidden",
        className
      )}
    >
      {/* Background ambient gold/silver glowing flares */}
      <div className="absolute top-0 left-1/4 w-96 h-full bg-gradient-to-r from-gold-500/10 via-amber-500/5 to-transparent pointer-events-none blur-2xl" />
      <div className="absolute top-0 right-10 w-80 h-full bg-gradient-to-l from-slate-400/10 to-transparent pointer-events-none blur-2xl" />

      <div className="relative z-10 space-y-4">
        {/* Top Header Bar with Live Exchange Badge & Sync Info */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-300 shadow-inner">
              <Activity className="h-4 w-4 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-serif font-bold uppercase tracking-wider text-gold-300">
                  Zerodha & MCX Live Bullion Feed (Delhi Benchmark)
                </span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-semibold bg-emerald-950/60 border border-emerald-700/50 px-1.5 py-0.5 rounded">
                  DELHI CITY SPOT
                </span>
              </div>
              <p className="text-[11px] text-champagne-300/80 font-light">
                Live 24k Gold & 999 Silver rates for Delhi (NCR / Chandni Chowk) synced with Zerodha Fund House & MCX
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex text-[11px] font-mono text-champagne-300/70 items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
              <span>IBJA / MCX Verified</span>
            </span>

            <button
              onClick={handleRefreshClick}
              aria-label="Refresh live bullion rates"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-champagne-200 hover:text-white transition-all border border-white/10 text-xs font-medium"
              title="Sync with Zerodha / MCX Live Rates"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", isRefreshing && "animate-spin text-gold-400")}
              />
              <span>{isRefreshing ? "Syncing..." : "Sync Live Rate"}</span>
            </button>
          </div>
        </div>

        {/* The 2 Primary Benchmark Commodity Cards: 24k Gold & 999 Silver ONLY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: 24k Pure Gold (Au 999.9) */}
          <div className="bg-gradient-to-br from-gold-950/40 via-white/5 to-white/5 p-4 sm:p-5 rounded-xl border border-gold-500/40 hover:border-gold-400 transition-all space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-24 w-24 bg-gold-500/10 rounded-full blur-xl pointer-events-none" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-gold-400 shadow-sm" />
                <h4 className="font-serif text-base sm:text-lg font-bold text-white tracking-wide">
                  24k Pure Gold (Au 999)
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/40">
                MCX GOLD (99.9% Pure)
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold text-white">
                    ₹{gold.pricePerGram.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-champagne-300 font-sans font-medium">
                    / 1 Gram
                  </span>
                </div>
                <div className="text-xs text-gold-300/80 font-mono mt-0.5">
                  10 Grams Benchmark:{" "}
                  <strong className="text-white">
                    ₹{(gold.pricePer10g || gold.pricePerGram * 10).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              <div className="text-right">
                <div
                  className={cn(
                    "inline-flex items-center text-xs font-mono font-bold px-2 py-1 rounded-md",
                    gold.change24h >= 0
                      ? "bg-emerald-950/80 text-emerald-400 border border-emerald-700/60"
                      : "bg-rose-950/80 text-rose-400 border border-rose-700/60"
                  )}
                >
                  {gold.change24h >= 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {gold.change24h >= 0 ? "+" : ""}
                  {gold.change24h}% (24h)
                </div>

                {gold.high24h && gold.low24h && (
                  <div className="text-[10px] text-muted-foreground font-mono mt-1">
                    H: ₹{gold.high24h.toLocaleString("en-IN")} | L: ₹{gold.low24h.toLocaleString("en-IN")}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Card 2: 999 Fine Silver (Ag 999.0) */}
          <div className="bg-gradient-to-br from-slate-900/50 via-white/5 to-white/5 p-4 sm:p-5 rounded-xl border border-slate-500/40 hover:border-slate-400 transition-all space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-24 w-24 bg-slate-400/10 rounded-full blur-xl pointer-events-none" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 shadow-sm" />
                <h4 className="font-serif text-base sm:text-lg font-bold text-white tracking-wide">
                  999 Fine Silver (Ag 999)
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-500/20 text-slate-200 border border-slate-400/40">
                MCX SILVER (99.9% Pure)
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold text-white">
                    ₹{silver.pricePerGram.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-xs text-slate-300 font-sans font-medium">
                    / 1 Gram
                  </span>
                </div>
                <div className="text-xs text-slate-300/80 font-mono mt-0.5">
                  1 Kilogram Benchmark:{" "}
                  <strong className="text-white">
                    ₹{(silver.pricePerKg || Math.round(silver.pricePerGram * 1000)).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              <div className="text-right">
                <div
                  className={cn(
                    "inline-flex items-center text-xs font-mono font-bold px-2 py-1 rounded-md",
                    silver.change24h >= 0
                      ? "bg-emerald-950/80 text-emerald-400 border border-emerald-700/60"
                      : "bg-rose-950/80 text-rose-400 border border-rose-700/60"
                  )}
                >
                  {silver.change24h >= 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {silver.change24h >= 0 ? "+" : ""}
                  {silver.change24h}% (24h)
                </div>

                {silver.high24h && silver.low24h && (
                  <div className="text-[10px] text-muted-foreground font-mono mt-1">
                    H: ₹{silver.high24h.toLocaleString("en-IN")} | L: ₹{silver.low24h.toLocaleString("en-IN")}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CustomizerState, PriceBreakdown } from "@/types";
import { Sparkles, Scale, ShieldCheck, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomizerViewerProps {
  state: CustomizerState;
  priceBreakdown: PriceBreakdown;
  className?: string;
}

export function CustomizerViewer({
  state,
  priceBreakdown,
  className,
}: CustomizerViewerProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const { baseProduct, metal, purity, engravingText, engravingFont, surfaceFinish, gemstone, centerCarat } = state;

  React.useEffect(() => {
    setActiveImageIdx(0);
  }, [baseProduct.id]);

  const metalGlowMap: Record<string, string> = {
    "18k-yellow-gold": "rgba(212, 175, 55, 0.25)",
    "18k-white-gold": "rgba(229, 231, 235, 0.35)",
    "18k-rose-gold": "rgba(232, 180, 184, 0.30)",
    "sterling-silver": "rgba(209, 213, 219, 0.30)",
  };

  const currentGlow = metalGlowMap[metal] || "rgba(212, 175, 55, 0.25)";

  return (
    <div
      className={cn(
        "flex flex-col rounded-3xl bg-white border border-border/80 p-6 md:p-8 shadow-luxury relative overflow-hidden space-y-6",
        className
      )}
    >
      {/* Dynamic Metal Ambient Background Aura */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-all duration-700"
        style={{ backgroundColor: currentGlow }}
      />

      {/* Top Meta Badges Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
        {/* Estimated Metal Weight Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-50 border border-gold-300 text-gold-900 text-xs font-semibold shadow-sm">
          <Scale className="h-3.5 w-3.5 text-gold-700" />
          <span>
            Est. Net Metal:{" "}
            <strong className="font-mono text-onyx">
              {priceBreakdown.estimatedNetGoldGrams}g
            </strong>{" "}
            ({purity.toUpperCase()})
          </span>
        </div>

        {/* Purity Hallmark Stamp */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-100 border border-border text-xs font-medium text-onyx">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span className="font-mono font-bold uppercase text-gold-800">
            {purity === "24k"
              ? "Au999 Pure (24k)"
              : purity === "22k"
              ? "Au916 Hallmark (22k)"
              : purity === "18k"
              ? "Au750 Fine (18k)"
              : purity === "14k"
              ? "Au585 Solid (14k)"
              : purity === "ag999"
              ? "Ag999 Fine Silver"
              : purity === "ag925"
              ? "Ag925 Sterling Silver"
              : purity === "ag900"
              ? "Ag900 Coin Silver"
              : "Ag800 German Silver"}
          </span>
        </div>
      </div>

      {/* Main Interactive Studio Preview Canvas */}
      <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gradient-to-b from-cream-50/50 via-white to-cream-50/80 border border-border/60 flex items-center justify-center p-4">
        {baseProduct.images.length > 0 && (
          <Image
            src={baseProduct.images[activeImageIdx] || baseProduct.images[0]}
            alt={baseProduct.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-contain p-6 transition-all duration-700 hover:scale-105"
          />
        )}

        {/* Live Engraving Simulation Overlay */}
        {engravingText.trim().length > 0 && (
          <div className="absolute bottom-4 inset-x-6 bg-onyx/85 backdrop-blur-md text-gold-300 p-3 rounded-xl border border-gold-500/40 shadow-xl flex items-center justify-between text-xs animate-fadeIn">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              <span className="text-[10px] uppercase font-semibold text-champagne-300">
                Inside Laser Inscription:
              </span>
            </div>
            <span
              className={cn(
                "text-sm font-semibold tracking-widest text-gold-200",
                engravingFont === "cursive"
                  ? "italic font-serif"
                  : engravingFont === "serif"
                  ? "font-serif"
                  : "font-mono"
              )}
            >
              &ldquo;{engravingText}&rdquo;
            </span>
          </div>
        )}

        {/* Floating Spec Tag */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm border border-border/80 text-[10px] font-semibold text-onyx uppercase tracking-wider shadow-sm">
            {surfaceFinish.replace("-", " ")} Finish
          </span>
          {gemstone !== "none" && (
            <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm border border-border/80 text-[10px] font-semibold text-gold-800 uppercase tracking-wider shadow-sm">
              {centerCarat.toFixed(2)} ct {gemstone}
            </span>
          )}
        </div>
      </div>

      {/* Angle Thumbnails */}
      {baseProduct.images.length > 1 && (
        <div className="flex items-center gap-2 pt-2">
          <span className="text-xs text-muted-foreground mr-1 flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> Angles:
          </span>
          {baseProduct.images.map((img, idx) => (
            <button
              key={img}
              onClick={() => setActiveImageIdx(idx)}
              className={cn(
                "relative h-12 w-12 rounded-xl overflow-hidden bg-cream-50 border transition-all",
                activeImageIdx === idx
                  ? "border-gold-500 ring-2 ring-gold-400/40 shadow-sm"
                  : "border-border opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={img}
                alt={`${baseProduct.name} angle ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

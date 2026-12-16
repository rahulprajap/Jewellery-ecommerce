"use client";

import React, { useState } from "react";
import { CustomizerState, PriceBreakdown } from "@/types";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  ShoppingBag,
  Check,
  ShieldCheck,
  FileText,
  PhoneCall,
  Scale,
  Coins,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PriceBreakdownReceiptProps {
  state: CustomizerState;
  breakdown: PriceBreakdown;
  className?: string;
}

export function PriceBreakdownReceipt({
  state,
  breakdown,
  className,
}: PriceBreakdownReceiptProps) {
  const [isAdded, setIsAdded] = useState(false);
  const [showFullDetails, setShowFullDetails] = useState(true);
  const { addItem } = useCart();

  const handleAddCustomToBag = () => {
    // Generate a bespoke variant representation
    const bespokeVariant = {
      id: `custom-${state.baseProduct.id}-${Date.now()}`,
      name: `${state.purity.toUpperCase()} Bespoke Custom (${breakdown.estimatedNetGoldGrams}g)`,
      metal: state.metal,
      metalLabel: `${state.purity.toUpperCase()} Custom ${state.metal.replace("-", " ")}`,
      purity: state.purity,
      colorHex:
          state.metal === "18k-yellow-gold"
            ? "#D4AF37"
            : state.metal === "18k-rose-gold"
            ? "#E8B4B8"
            : state.metal === "sterling-silver"
            ? "#CBD5E1"
            : "#E5E7EB",
      price: breakdown.totalPrice,
      sku: `AUR-BESPOKE-${state.purity.toUpperCase()}`,
      inStock: true,
      carat: state.centerCarat,
    };

    addItem(state.baseProduct, bespokeVariant, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div
      className={cn(
        "rounded-3xl bg-white border border-gold-300 shadow-luxury p-6 md:p-8 space-y-6 relative overflow-hidden",
        className
      )}
    >
      {/* Top Gold Border Ribbon */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-gradient" />

      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border/80">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-600 block">
            Transparent Atelier Ledger
          </span>
          <h3 className="font-serif text-lg font-medium text-onyx">
            Live Valuation Receipt
          </h3>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider block">
            Estimated Total (Incl. 3% GST)
          </span>
          <span className="font-serif text-2xl md:text-3xl font-bold text-onyx">
            ₹{breakdown.totalPrice.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Itemized Calculation Ledger */}
      <div className="space-y-3">
        <button
          onClick={() => setShowFullDetails(!showFullDetails)}
          className="flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-onyx"
        >
          <span>Financial Itemization & GST Breakup</span>
          {showFullDetails ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>

        {showFullDetails && (
          <div className="space-y-2.5 pt-1 text-xs animate-fadeIn font-sans">
            {/* 1. Raw Metal Bullion Calculation */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-cream-50/80 border border-border/60">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 font-medium text-onyx">
                  <Coins className="h-3.5 w-3.5 text-gold-600" />
                  <span>
                    Raw Precious Metal ({breakdown.estimatedNetGoldGrams}g @ ₹{breakdown.liveRatePerGram.toLocaleString("en-IN")}/g)
                  </span>
                </div>
                <span className="text-[10px] text-muted-foreground">
                  Solid {state.purity.toUpperCase()} Gold Bullion Content
                </span>
              </div>
              <span className="font-mono font-bold text-onyx">
                ₹{breakdown.rawMetalValue.toLocaleString("en-IN")}
              </span>
            </div>

            {/* 2. Gemstones Value */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-cream-50/80 border border-border/60">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 font-medium text-onyx">
                  <Sparkles className="h-3.5 w-3.5 text-gold-600" />
                  <span>
                    {state.gemstone === "none"
                      ? "No Gemstones (Pure Solid Metal)"
                      : `${state.centerCarat.toFixed(2)} ct ${state.gemstone.toUpperCase()}`}
                  </span>
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {state.gemstone === "diamond"
                    ? `${state.diamondClarity} Certified Natural Diamond`
                    : "Certified Natural Gemstone"}
                </span>
              </div>
              <span className="font-mono font-bold text-onyx">
                ₹{breakdown.gemstoneValue.toLocaleString("en-IN")}
              </span>
            </div>

            {/* 3. Artisan Making Charges (V.A.) */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-cream-50/80 border border-border/60">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 font-medium text-onyx">
                  <Scale className="h-3.5 w-3.5 text-gold-600" />
                  <span>Artisan Making Charges / V.A. ({breakdown.makingPercentage}%)</span>
                </div>
                <span className="text-[10px] text-muted-foreground">
                  Crucible casting, 40x microscope setting & hand lapping
                </span>
              </div>
              <span className="font-mono font-bold text-onyx">
                ₹{breakdown.artisanMakingCharge.toLocaleString("en-IN")}
              </span>
            </div>

            {/* 4. BIS Hallmarking & Laser Engraving */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-cream-50/80 border border-border/60">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 font-medium text-onyx">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-600" />
                  <span>BIS Hallmarking (HUID) & Inscription</span>
                </div>
                <span className="text-[10px] text-muted-foreground">
                  Official 6-digit BIS HUID seal + laser inscription
                </span>
              </div>
              <span className="font-mono font-bold text-onyx">
                ₹
                {(
                  breakdown.hallmarkingAndCertificationFee +
                  breakdown.engravingFee
                ).toLocaleString("en-IN")}
              </span>
            </div>

            {/* 5. 3% Indian GST */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-gold-50/80 border border-gold-300/70">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 font-medium text-gold-950">
                  <span>Precious Jewellery GST ({breakdown.gstPercentage || 3}%)</span>
                </div>
                <span className="text-[10px] text-gold-700">
                  Applicable Indian Goods and Services Tax
                </span>
              </div>
              <span className="font-mono font-bold text-gold-900">
                ₹{(breakdown.gstAmount || Math.round(breakdown.totalPrice * 0.03)).toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <Button
          onClick={handleAddCustomToBag}
          variant="gold-gradient"
          size="lg"
          className="w-full text-xs font-semibold uppercase tracking-wider shadow-gold py-6"
        >
          {isAdded ? (
            <span className="flex items-center gap-2 text-white">
              <Check className="h-4 w-4" /> Added Bespoke Piece to Bag
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" /> Order Bespoke Creation (₹
              {breakdown.totalPrice.toLocaleString("en-IN")})
            </span>
          )}
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="text-xs text-onyx border-border hover:bg-gold-50"
          >
            <a
              href="https://wa.me/919820012345?text=Hello%20Aurelia%20Concierge,%20I%20am%20customizing%20a%20piece%20and%20need%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5"
            >
              <PhoneCall className="h-3.5 w-3.5 text-gold-600" />
              <span>WhatsApp Stylist</span>
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="sm"
            className="text-xs text-onyx border-border hover:bg-gold-50"
          >
            <a href="/contact" className="flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-gold-600" />
              <span>Salon Inquiries</span>
            </a>
          </Button>
        </div>
      </div>

      {/* Trust & Guarantee Notes */}
      <div className="pt-3 border-t border-border/70 space-y-1.5 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2 text-emerald-800 font-medium">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>Locked in at prevailing IBJA/MCX live spot rate on order placement.</span>
        </div>
        <p className="text-[10px] text-muted-foreground leading-snug">
          Includes official 6-digit BIS HUID certificate, SGL/IGI diamond report, royal velvet casket, and insured armored delivery across India.
        </p>
      </div>
    </div>
  );
}

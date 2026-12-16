"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CartSummary } from "@/types";
import { formatCurrency } from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ShieldCheck, Gift, ArrowRight, Tag } from "lucide-react";

interface CartSummaryCardProps {
  summary: CartSummary;
  isCheckoutPage?: boolean;
}

export function CartSummaryCard({
  summary,
  isCheckoutPage = false,
}: CartSummaryCardProps) {
  const [promoCode, setPromoCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode) return;
    const upper = promoCode.toUpperCase();
    if (upper === "DHANTERAS10K" || upper === "SHUBH2026" || upper === "AURELIA10K") {
      setDiscountApplied(true);
      toast.success("Shubh Festive Privilege Applied!", {
        description: "₹10,000 festive privilege deducted.",
      });
    } else {
      toast.error("Invalid Privilege Code", {
        description: "Try 'DHANTERAS10K' for ₹10,000 off your heirloom piece.",
      });
    }
  };

  const discountAmount = discountApplied ? 10000 : 0;
  const finalTotal = Math.max(0, summary.total - discountAmount);

  return (
    <div className="rounded-xl border border-border/80 bg-card p-6 shadow-sm space-y-6">
      <h3 className="font-serif text-xl font-normal text-onyx pb-3 border-b border-border">
        Order Summary & GST Breakdown
      </h3>

      {/* Line Items */}
      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Net Precious Metal & Gem Value ({summary.itemCount} pieces)</span>
          <span className="font-medium text-onyx">
            {formatCurrency(summary.subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between text-muted-foreground">
          <span>Applicable Indian GST (3%)</span>
          <span className="font-medium text-onyx">
            {formatCurrency(summary.tax || Math.round(summary.subtotal * 0.03))}
          </span>
        </div>

        <div className="flex items-center justify-between text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-gold-600" />
            <span>Pan-India Insured Armored Delivery</span>
          </span>
          <span className="font-medium text-onyx">
            {summary.shipping === 0 ? (
              <span className="text-emerald-700 font-semibold">Complimentary</span>
            ) : (
              formatCurrency(summary.shipping)
            )}
          </span>
        </div>

        {discountApplied && (
          <div className="flex items-center justify-between text-emerald-800 bg-emerald-50 p-2 rounded-md font-medium">
            <span>Festive Privilege Code</span>
            <span>-{formatCurrency(discountAmount)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Gift className="h-4 w-4 text-gold-600" />
            <span>Signature Royal Velvet Box & Certificates</span>
          </span>
          <span className="text-emerald-700 font-semibold">Complimentary</span>
        </div>
      </div>

      {/* Promo Code Input */}
      {!isCheckoutPage && (
        <form onSubmit={handleApplyPromo} className="pt-2">
          <div className="flex gap-2">
            <Input
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Privilege Code (e.g. DHANTERAS10K)"
              className="text-xs uppercase h-10 bg-white"
            />
            <Button type="submit" variant="outline" size="sm" className="shrink-0 h-10 text-xs">
              <Tag className="h-3.5 w-3.5 mr-1" /> Apply
            </Button>
          </div>
        </form>
      )}

      {/* Grand Total */}
      <div className="pt-4 border-t border-border flex items-baseline justify-between">
        <div>
          <span className="text-base font-semibold text-onyx">Total Payable</span>
          <p className="text-[10px] text-muted-foreground">Includes 100% BIS Hallmarking, HUID & 3% GST</p>
        </div>
        <span className="text-2xl font-serif font-semibold text-onyx">
          {formatCurrency(finalTotal)}
        </span>
      </div>

      {/* Proceed Button */}
      {!isCheckoutPage && (
        <Button
          asChild
          variant="gold-gradient"
          size="lg"
          className="w-full font-semibold uppercase tracking-wider text-xs shadow-gold group"
        >
          <Link href="/checkout" className="flex items-center justify-center gap-2">
            <span>Proceed to Secure Checkout</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      )}
    </div>
  );
}

"use client";

import React from "react";
import { ProductVariant } from "@/types";
import { cn } from "@/lib/utils";

interface ProductVariantSelectorProps {
  variants: ProductVariant[];
  selectedVariant: ProductVariant;
  onSelectVariant: (variant: ProductVariant) => void;
  className?: string;
}

export function ProductVariantSelector({
  variants,
  selectedVariant,
  onSelectVariant,
  className,
}: ProductVariantSelectorProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-onyx">
          Precious Metal:
        </span>
        <span className="text-xs font-medium text-gold-700">
          {selectedVariant.metalLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {variants.map((variant) => {
          const isSelected = selectedVariant.id === variant.id;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelectVariant(variant)}
              className={cn(
                "flex items-center gap-2.5 p-3 rounded-lg border text-left transition-all",
                isSelected
                  ? "border-gold-500 bg-gold-50/70 shadow-sm ring-1 ring-gold-500"
                  : "border-border/80 hover:border-gold-300 bg-white"
              )}
            >
              <span
                className="h-4 w-4 rounded-full border border-black/20 shrink-0 shadow-inner"
                style={{ backgroundColor: variant.colorHex }}
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-onyx truncate">
                  {variant.metalLabel}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {variant.inStock ? "In Atelier" : "Made to Order"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

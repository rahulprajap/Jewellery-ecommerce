"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CartItem } from "@/types";
import { formatCurrency } from "@/lib/formatters";
import { Trash2, Plus, Minus } from "lucide-react";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
}

export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  return (
    <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/70 last:border-b-0">
      <div className="flex items-center gap-4 min-w-0">
        <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-cream-50 shrink-0 border border-border/80">
          <Image
            src={item.product.images[0]}
            alt={item.product.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>

        <div className="space-y-1 min-w-0">
          <span className="text-[10px] uppercase font-semibold tracking-wider text-gold-600">
            {item.product.category}
          </span>
          <Link
            href={`/product/${item.product.slug}`}
            className="block text-sm sm:text-base font-serif font-medium text-onyx hover:text-gold-700 transition-colors"
          >
            {item.product.name}
          </Link>
          <p className="text-xs text-muted-foreground">
            Metal: <span className="text-onyx font-medium">{item.variant.metalLabel}</span>
            {item.selectedSize && (
              <span> • Ring Size: <span className="text-onyx font-medium">{item.selectedSize}</span></span>
            )}
          </p>
          {item.engravingText && (
            <p className="text-[11px] text-gold-700 italic">
              Complimentary Engraving: &ldquo;{item.engravingText}&rdquo;
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0">
        {/* Quantity Controls */}
        <div className="flex items-center border border-border rounded-md bg-white">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            aria-label="Decrease quantity"
            className="p-2 text-muted-foreground hover:text-onyx transition-colors"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="px-3 text-xs font-semibold">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            aria-label="Increase quantity"
            className="p-2 text-muted-foreground hover:text-onyx transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Total Price for item */}
        <div className="text-right min-w-[100px]">
          <p className="text-base font-semibold text-onyx">
            {formatCurrency(item.variant.price * item.quantity)}
          </p>
          {item.quantity > 1 && (
            <p className="text-[11px] text-muted-foreground">
              {formatCurrency(item.variant.price)} each
            </p>
          )}
        </div>

        {/* Remove Button */}
        <button
          onClick={() => onRemove(item.id)}
          aria-label="Remove item"
          className="text-muted-foreground/60 hover:text-destructive transition-colors p-1"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

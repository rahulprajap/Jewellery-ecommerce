"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { formatCurrency } from "@/lib/formatters";
import { Trash2, Plus, Minus, ShoppingBag, Shield, ArrowRight } from "lucide-react";

export function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    summary,
    isCartOpen,
    closeCart,
  } = useCart();

  const progressPercentage = Math.min(
    100,
    (summary.subtotal / summary.freeShippingThreshold) * 100
  );

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="flex flex-col w-full sm:max-w-md p-0 bg-background border-l border-gold-200">
        <SheetHeader className="p-6 border-b border-border/80 bg-background/50">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-serif text-2xl font-normal text-onyx flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-gold-600" />
              <span>Your Shopping Bag</span>
            </SheetTitle>
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-700 bg-gold-50 px-2.5 py-1 rounded-full border border-gold-200">
              {summary.itemCount} {summary.itemCount === 1 ? "Item" : "Items"}
            </span>
          </div>

          {/* Free Shipping Progress */}
          <div className="mt-4 pt-3 border-t border-border/60">
            {summary.amountUntilFreeShipping > 0 ? (
              <p className="text-xs text-muted-foreground">
                Add{" "}
                <span className="font-semibold text-gold-700">
                  {formatCurrency(summary.amountUntilFreeShipping)}
                </span>{" "}
                more for complimentary insured express shipping.
              </p>
            ) : (
              <p className="text-xs font-medium text-emerald-800 flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-emerald-600" />
                <span>You unlocked complimentary insured courier delivery!</span>
              </p>
            )}
            <div className="w-full bg-secondary h-1.5 rounded-full overflow-hidden mt-2">
              <div
                className="bg-gold-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </SheetHeader>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-6 divide-y divide-border/60">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="h-16 w-16 rounded-full bg-secondary/80 flex items-center justify-center text-muted-foreground">
                <ShoppingBag className="h-8 w-8 text-gold-600" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-medium text-onyx">
                  Your bag is empty
                </h3>
                <p className="text-xs text-muted-foreground max-w-xs">
                  Discover our timeless solitaires, tennis rivières, and solid gold heirlooms.
                </p>
              </div>
              <Button
                variant="gold"
                size="sm"
                onClick={closeCart}
                asChild
                className="mt-2"
              >
                <Link href="/shop">Explore Collections</Link>
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="py-4 flex gap-4 first:pt-0">
                <div className="relative h-20 w-20 rounded-md overflow-hidden bg-secondary shrink-0 border border-border/80">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={closeCart}
                        className="text-xs md:text-sm font-medium text-onyx hover:text-gold-600 transition-colors line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground/60 hover:text-destructive transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {item.variant.metalLabel}
                      {item.selectedSize && ` • Size ${item.selectedSize}`}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-border rounded-md bg-white">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-muted-foreground hover:text-onyx"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-muted-foreground hover:text-onyx"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-xs md:text-sm font-semibold text-onyx">
                      {formatCurrency(item.variant.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <SheetFooter className="p-6 border-t border-border/80 bg-background/50 flex flex-col space-y-4">
            <div className="space-y-2 w-full">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-sm font-semibold text-onyx">
                  {formatCurrency(summary.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Insured Shipping</span>
                <span className="text-xs font-medium text-onyx">
                  {summary.shipping === 0 ? "Complimentary" : formatCurrency(summary.shipping)}
                </span>
              </div>
            </div>

            <div className="w-full space-y-2 pt-2">
              <Button
                asChild
                variant="gold-gradient"
                size="lg"
                className="w-full font-semibold uppercase tracking-wider text-xs group"
                onClick={closeCart}
              >
                <Link href="/checkout" className="flex items-center justify-center gap-2">
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="w-full text-xs font-medium"
                onClick={closeCart}
              >
                <Link href="/cart">View Full Bag Details</Link>
              </Button>
            </div>

            <p className="text-[10px] text-center text-muted-foreground">
              Guaranteed secure checkout with 256-bit SSL encryption
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

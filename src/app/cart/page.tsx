"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { CartSummaryCard } from "@/components/cart/CartSummaryCard";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ArrowLeft, ShieldCheck, Sparkles, Gift } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, summary } = useCart();

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
      <Breadcrumbs items={[{ label: "Shopping Bag" }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-border/80">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
            Order Review
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-onyx mt-1">
            Your Shopping Bag
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            {summary.itemCount} {summary.itemCount === 1 ? "piece" : "pieces"} awaiting your acquisition
          </p>
        </div>

        {items.length > 0 && (
          <Button
            onClick={clearCart}
            variant="outline"
            size="sm"
            className="text-xs self-start sm:self-auto"
          >
            Empty Bag
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-8 w-8" />}
          title="Your shopping bag is empty"
          description="Begin discovering our handcrafted diamond solitaires, tennis rivières, and solid gold heirlooms."
          actionLabel="Discover Haute Jewellery"
          actionHref="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-xl border border-border/80 bg-white p-6 shadow-sm">
              <div className="divide-y divide-border/70">
                {items.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </div>

            {/* Back to Shop & Guarantees */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <Link
                href="/shop"
                className="text-xs font-semibold text-gold-700 hover:text-gold-900 inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Continue Browsing Collections
              </Link>
            </div>

            {/* Packaging & Service Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-lg bg-cream-50/70 border border-gold-200/80 flex items-start gap-3">
                <Gift className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <p className="font-semibold text-onyx">Royal Velvet Casket</p>
                  <p className="text-muted-foreground">Complimentary festive silk packaging</p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-cream-50/70 border border-gold-200/80 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <p className="font-semibold text-onyx">100% BIS Hallmarked</p>
                  <p className="text-muted-foreground">Unique 6-digit HUID laser seal</p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-cream-50/70 border border-gold-200/80 flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <p className="font-semibold text-onyx">Complimentary Sizing</p>
                  <p className="text-muted-foreground">Free Indian ring standard resizing</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cart Summary Card */}
          <div className="lg:col-span-4 sticky top-24">
            <CartSummaryCard summary={summary} />
          </div>
        </div>
      )}
    </div>
  );
}

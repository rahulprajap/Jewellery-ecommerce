"use client";

import React from "react";
import { useWishlist } from "@/context/wishlist-context";
import { useCart } from "@/context/cart-context";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlist();
  const { addItem } = useCart();

  const handleMoveAllToBag = () => {
    items.forEach((item) => {
      addItem(item);
    });
    toast.success("All wishlist pieces added to your shopping bag");
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
      <Breadcrumbs items={[{ label: "Saved Wishlist" }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-border/80">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
            Personal Curations
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-onyx mt-1">
            Saved Jewellery Pieces
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            {items.length} {items.length === 1 ? "creation" : "creations"} in your private vault
          </p>
        </div>

        {items.length > 0 && (
          <div className="flex items-center gap-3">
            <Button
              onClick={handleMoveAllToBag}
              variant="gold-gradient"
              size="sm"
              className="text-xs font-semibold uppercase tracking-wider gap-2"
            >
              <ShoppingBag className="h-4 w-4" /> Move All to Bag
            </Button>
            <Button
              onClick={clearWishlist}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              Clear Wishlist
            </Button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-8 w-8" />}
          title="Your wishlist is currently empty"
          description="Explore our haute joaillerie collections and click the heart icon to save your favorite heirlooms."
          actionLabel="Explore Collections"
          actionHref="/shop"
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "@/components/common/PriceDisplay";
import { RatingStars } from "@/components/common/RatingStars";
import { ProductBadge } from "@/components/common/ProductBadge";
import { Product, ProductVariant } from "@/types";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { Heart, ShoppingBag, Check, ShieldCheck, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({
  product,
  isOpen,
  onClose,
}: QuickViewModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    null
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]);
      setActiveImageIndex(0);
      setQuantity(1);
    }
  }, [product]);

  if (!product || !selectedVariant) return null;

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 800);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-3xl p-0 overflow-hidden bg-white">
        <DialogHeader className="sr-only">
          <DialogTitle>{product.name}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Images */}
          <div className="p-6 bg-cream-50/50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-border/80">
            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-white border border-border/60">
              <Image
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute top-3 left-3">
                <ProductBadge
                  isNew={product.isNew}
                  isBestseller={product.isBestseller}
                />
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    onClick={() => setActiveImageIndex(idx)}
                    className={cn(
                      "relative h-14 w-14 rounded-md overflow-hidden bg-white border transition-all shrink-0",
                      activeImageIndex === idx
                        ? "border-gold-500 ring-1 ring-gold-500"
                        : "border-border/80 opacity-70 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumb ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Actions */}
          <div className="p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-gold-600">
                  {product.category}
                </span>
                <h2 className="font-serif text-xl font-normal text-onyx mt-0.5">
                  {product.name}
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  {product.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <RatingStars
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                  size="sm"
                />
                <span className="text-border">•</span>
                <span className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  100% BIS Hallmarked (HUID)
                </span>
              </div>

              <PriceDisplay
                price={selectedVariant.price}
                compareAtPrice={selectedVariant.compareAtPrice}
                size="lg"
              />

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {product.description}
              </p>

              {/* Metal Variant Options */}
              {product.variants.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-border/60">
                  <label className="text-xs font-medium text-onyx block">
                    Precious Metal: <span className="font-normal text-muted-foreground">{selectedVariant.metalLabel}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs border transition-all",
                          selectedVariant.id === v.id
                            ? "border-gold-500 bg-gold-50/60 font-medium text-onyx"
                            : "border-border/80 hover:border-gold-300"
                        )}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/20"
                          style={{ backgroundColor: v.colorHex }}
                        />
                        <span>{v.metalLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-border/60">
              <div className="flex items-center gap-3">
                <Button
                  onClick={handleAddToCart}
                  variant="gold-gradient"
                  size="lg"
                  className="flex-1 text-xs font-semibold uppercase tracking-wider"
                >
                  {isAdded ? (
                    <span className="flex items-center gap-2">
                      <Check className="h-4 w-4" /> Added to Bag
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4" /> Add to Shopping Bag
                    </span>
                  )}
                </Button>

                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  className={cn(
                    "h-12 w-12 rounded-md border flex items-center justify-center transition-colors",
                    isWishlisted
                      ? "border-rose-300 bg-rose-50 text-rose-600"
                      : "border-border hover:border-gold-400 text-onyx"
                  )}
                >
                  <Heart
                    className={cn("h-5 w-5", isWishlisted && "fill-rose-600")}
                  />
                </button>
              </div>

              <div className="text-center">
                <Link
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="text-xs text-gold-700 hover:text-gold-900 font-medium inline-flex items-center gap-1"
                >
                  <span>View Full Piece Specifications & Atelier Story</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

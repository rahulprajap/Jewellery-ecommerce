"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, ProductVariant } from "@/types";
import { PriceDisplay } from "@/components/common/PriceDisplay";
import { ProductBadge } from "@/components/common/ProductBadge";
import { RatingStars } from "@/components/common/RatingStars";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { Heart, Eye, ShoppingBag, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  className?: string;
}

export function ProductCard({
  product,
  onQuickView,
  className,
}: ProductCardProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0]
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isWishlisted = isInWishlist(product.id);
  const hasSecondaryImage = product.images.length > 1;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, selectedVariant, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    }
  };

  const discountPercentage =
    selectedVariant.compareAtPrice &&
    selectedVariant.compareAtPrice > selectedVariant.price
      ? Math.round(
          ((selectedVariant.compareAtPrice - selectedVariant.price) /
            selectedVariant.compareAtPrice) *
            100
        )
      : undefined;

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-lg bg-card border border-border/70 overflow-hidden transition-all duration-300 hover:border-gold-300/80 hover:shadow-luxury",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame */}
      <div className="relative aspect-square w-full overflow-hidden bg-cream-50/60">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          {/* Primary Image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover transition-all duration-700 ease-out",
              hasSecondaryImage && isHovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
            )}
          />

          {/* Secondary Image for Hover Transition */}
          {hasSecondaryImage && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                "object-cover transition-all duration-700 ease-out absolute inset-0",
                isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
              )}
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          <ProductBadge
            isNew={product.isNew}
            isBestseller={product.isBestseller}
            isFeatured={product.isFeatured}
            discountPercentage={discountPercentage}
          />
        </div>

        {/* Action Buttons: Wishlist & Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            onClick={handleWishlistToggle}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm transition-all duration-200 hover:scale-110",
              isWishlisted
                ? "text-rose-600 bg-white"
                : "text-onyx/70 hover:text-rose-600"
            )}
          >
            <Heart
              className={cn("h-4 w-4", isWishlisted && "fill-rose-600")}
            />
          </button>

          {onQuickView && (
            <button
              onClick={handleQuickViewClick}
              aria-label="Quick view product details"
              className="hidden md:flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-onyx/70 shadow-sm transition-all duration-200 hover:scale-110 hover:text-gold-600 opacity-0 group-hover:opacity-100"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Quick Add Overlay on Desktop */}
        <div className="absolute bottom-3 inset-x-3 z-10 hidden md:block opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Button
            onClick={handleQuickAdd}
            variant="gold"
            size="sm"
            className="w-full shadow-md text-xs font-semibold uppercase tracking-wider"
          >
            {isAdded ? (
              <span className="flex items-center gap-1.5 text-white">
                <Check className="h-3.5 w-3.5" /> Added to Bag
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <ShoppingBag className="h-3.5 w-3.5" /> Quick Add
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 md:p-5 flex flex-col flex-1 justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-gold-600">
              {product.category}
            </span>
            <RatingStars
              rating={product.rating}
              reviewCount={product.reviewCount}
              showCount={false}
              size="sm"
            />
          </div>

          <Link href={`/product/${product.slug}`} className="block group-hover:text-gold-700 transition-colors">
            <h3 className="font-serif text-sm md:text-base font-medium text-onyx line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-muted-foreground line-clamp-1">
            {product.subtitle}
          </p>
        </div>

        {/* Metal Variants Swatches */}
        {product.variants.length > 1 && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                title={v.metalLabel}
                aria-label={v.metalLabel}
                className={cn(
                  "h-4 w-4 rounded-full border transition-transform hover:scale-110",
                  selectedVariant.id === v.id
                    ? "ring-1 ring-gold-500 ring-offset-1 scale-110"
                    : "border-border/80"
                )}
                style={{ backgroundColor: v.colorHex }}
              />
            ))}
            <span className="text-[10px] text-muted-foreground ml-1">
              {selectedVariant.metalLabel.split(" ")[1] || selectedVariant.metalLabel}
            </span>
          </div>
        )}

        {/* Price & Mobile Add Button */}
        <div className="pt-2 border-t border-border/50 flex items-center justify-between">
          <PriceDisplay
            price={selectedVariant.price}
            compareAtPrice={selectedVariant.compareAtPrice}
            size="sm"
          />

          <button
            onClick={handleQuickAdd}
            aria-label="Add to bag"
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-full bg-gold-50 text-gold-700 border border-gold-300"
          >
            {isAdded ? <Check className="h-4 w-4 text-emerald-600" /> : <ShoppingBag className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

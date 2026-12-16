"use client";

import React, { useState } from "react";
import { notFound } from "next/navigation";
import { mockProducts } from "@/mock/products.mock";
import { ProductVariant } from "@/types";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductVariantSelector } from "@/components/product/ProductVariantSelector";
import { PriceDisplay } from "@/components/common/PriceDisplay";
import { RatingStars } from "@/components/common/RatingStars";
import { TrustBadges } from "@/components/common/TrustBadges";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import {
  Heart,
  ShoppingBag,
  Check,
  ShieldCheck,
  Truck,
  Sparkles,
  RotateCcw,
  Ruler,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

const ringSizes = ["10", "12", "14", "16", "18", "20", "22", "24"];

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = mockProducts.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0]
  );
  const [selectedSize, setSelectedSize] = useState<string>("14");
  const [engraving, setEngraving] = useState<string>("");
  const [isAdded, setIsAdded] = useState(false);

  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isWishlisted = isInWishlist(product.id);
  const isRing = product.categorySlug === "rings";
  const relatedProducts = mockProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, selectedVariant, 1, isRing ? selectedSize : undefined, engraving || undefined);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          { label: product.category, href: `/categories/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7">
          <ProductGallery
            images={product.images}
            productName={product.name}
            isNew={product.isNew}
            isBestseller={product.isBestseller}
            isFeatured={product.isFeatured}
          />
        </div>

        {/* Right: Product Purchase Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-b border-border/80 pb-5">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-semibold tracking-widest text-gold-600">
                {product.collection || product.category}
              </span>
              <RatingStars
                rating={product.rating}
                reviewCount={product.reviewCount}
                size="sm"
              />
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-onyx leading-tight">
              {product.name}
            </h1>

            <p className="text-xs sm:text-sm text-muted-foreground">
              {product.subtitle}
            </p>

            <div className="pt-2">
              <PriceDisplay
                price={selectedVariant.price}
                compareAtPrice={selectedVariant.compareAtPrice}
                size="xl"
              />
            </div>
          </div>

          {/* Description Snippet */}
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          {/* Metal Variant Selector */}
          <ProductVariantSelector
            variants={product.variants}
            selectedVariant={selectedVariant}
            onSelectVariant={setSelectedVariant}
          />

          {/* Ring Sizing if Applicable */}
          {isRing && (
            <div className="space-y-2 pt-2 border-t border-border/60">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-onyx flex items-center gap-1.5">
                  <Ruler className="h-3.5 w-3.5 text-gold-600" />
                  <span>Select Ring Size (Indian Standard):</span>
                </span>
                <span className="text-xs text-gold-700 font-medium cursor-pointer hover:underline">
                  Indian Ring Chart & Free Resizing
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {ringSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 text-xs rounded-md border text-center transition-all ${
                      selectedSize === size
                        ? "border-gold-500 bg-gold-50 font-semibold text-onyx ring-1 ring-gold-500"
                        : "border-border/80 hover:border-gold-300 bg-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Complimentary Bespoke Engraving */}
          <div className="space-y-2 pt-2 border-t border-border/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-onyx flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold-600" />
                <span>Complimentary Bespoke Laser Engraving</span>
              </span>
              <span className="text-[10px] text-muted-foreground">Optional</span>
            </div>
            <Input
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              placeholder="e.g. Shubh Vivah A&R • 2026 (Max 24 chars)"
              maxLength={24}
              className="text-xs bg-white"
            />
          </div>

          {/* CTAs */}
          <div className="space-y-3 pt-4 border-t border-border/80">
            <div className="flex items-center gap-3">
              <Button
                onClick={handleAddToCart}
                variant="gold-gradient"
                size="lg"
                className="flex-1 font-semibold uppercase tracking-wider text-xs shadow-gold group h-12"
              >
                {isAdded ? (
                  <span className="flex items-center gap-2">
                    <Check className="h-4 w-4" /> Added to Shopping Bag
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
                className={`h-12 w-12 rounded-lg border flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? "border-rose-300 bg-rose-50 text-rose-600"
                    : "border-border hover:border-gold-400 text-onyx bg-white"
                }`}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? "fill-rose-600" : ""}`} />
              </button>
            </div>
          </div>

          {/* Guarantees List */}
          <div className="p-4 rounded-xl bg-cream-50/70 border border-gold-200/80 space-y-2.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 text-gold-600 shrink-0" />
              <span>Complimentary insured armored courier across India (Sequel/BVC Logistics with OTP handover)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-gold-600 shrink-0" />
              <span>100% BIS Hallmarked (with unique 6-digit laser HUID) & IGI/SGL certified natural diamonds</span>
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="h-4 w-4 text-gold-600 shrink-0" />
              <span>100% Lifetime Gold Exchange Value & complimentary first ring resizing at all salons</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Specifications, Atelier Story, Care & Cleaning, Reviews */}
      <div className="pt-10 border-t border-border/80">
        <Tabs defaultValue="specs" className="w-full">
          <div className="flex justify-center">
            <TabsList className="grid w-full max-w-xl grid-cols-3 bg-cream-100 p-1">
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="story">Atelier Story</TabsTrigger>
              <TabsTrigger value="reviews">Collector Reviews ({product.reviewCount})</TabsTrigger>
            </TabsList>
          </div>

          {/* Specs Content */}
          <TabsContent value="specs" className="mt-8">
            <div className="max-w-3xl mx-auto rounded-xl bg-white border border-border/80 p-6 md:p-8">
              <h3 className="font-serif text-xl font-medium text-onyx mb-4">
                Gemological Specifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between p-3 rounded-lg bg-cream-50/50 border border-border/60 text-xs"
                  >
                    <span className="text-muted-foreground font-medium">{spec.label}</span>
                    <span className="text-onyx font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Story Content */}
          <TabsContent value="story" className="mt-8">
            <div className="max-w-3xl mx-auto rounded-xl bg-white border border-border/80 p-6 md:p-8 space-y-4">
              <h3 className="font-serif text-xl font-medium text-onyx">
                The Heritage of This Piece
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.story || product.description}
              </p>
              {product.careInstructions && (
                <div className="pt-4 border-t border-border/60 space-y-2">
                  <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-onyx">
                    Care & Atelier Preservation
                  </h4>
                  <ul className="space-y-1.5 text-xs text-muted-foreground list-disc pl-5">
                    {product.careInstructions.map((inst, i) => (
                      <li key={i}>{inst}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Reviews Content */}
          <TabsContent value="reviews" className="mt-8">
            <div className="max-w-3xl mx-auto space-y-4">
              {product.reviews && product.reviews.length > 0 ? (
                product.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-6 rounded-xl bg-white border border-border/80 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif text-base font-semibold text-onyx">{rev.title}</h4>
                      <RatingStars rating={rev.rating} showCount={false} size="sm" />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                    <p className="text-[11px] text-gold-700 font-medium pt-2">
                      — {rev.author} (Verified Buyer)
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-center py-8 text-xs text-muted-foreground">
                  Be the first to review this masterwork.
                </p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Pieces */}
      {relatedProducts.length > 0 && (
        <div className="pt-12 border-t border-border/80 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
              Harmonious Complements
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-onyx">
              You May Also Admire
            </h2>
          </div>
          <ProductGrid products={relatedProducts} columns={4} />
        </div>
      )}
    </div>
  );
}

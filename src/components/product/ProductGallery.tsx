"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProductBadge } from "@/components/common/ProductBadge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  isNew?: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  className?: string;
}

export function ProductGallery({
  images,
  productName,
  isNew,
  isBestseller,
  isFeatured,
  className,
}: ProductGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Main Image Stage */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-cream-50/70 border border-border/80 group">
        <Image
          src={images[currentIndex] || images[0]}
          alt={`${productName} view ${currentIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
          <ProductBadge
            isNew={isNew}
            isBestseller={isBestseller}
            isFeatured={isFeatured}
          />
        </div>

        {/* Navigation Arrows (if multiple images) */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm shadow-md flex items-center justify-center text-onyx hover:bg-white transition-opacity opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextImage}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm shadow-md flex items-center justify-center text-onyx hover:bg-white transition-opacity opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Bar */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
          {images.map((img, index) => (
            <button
              key={img}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                "relative aspect-square rounded-lg overflow-hidden border bg-cream-50 transition-all",
                currentIndex === index
                  ? "border-gold-500 ring-2 ring-gold-400 ring-offset-2"
                  : "border-border/80 opacity-70 hover:opacity-100 hover:border-gold-300"
              )}
            >
              <Image
                src={img}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

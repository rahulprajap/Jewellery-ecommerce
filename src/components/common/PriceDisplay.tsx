import React from "react";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function PriceDisplay({
  price,
  compareAtPrice,
  size = "md",
  className,
}: PriceDisplayProps) {
  const isDiscounted = compareAtPrice && compareAtPrice > price;

  const sizeClasses = {
    sm: "text-sm",
    md: "text-base font-medium",
    lg: "text-xl font-medium",
    xl: "text-2xl md:text-3xl font-semibold",
  }[size];

  const compareSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
    xl: "text-lg",
  }[size];

  return (
    <div className={cn("inline-flex items-baseline gap-2", className)}>
      <span className={cn("tracking-tight text-onyx", sizeClasses)}>
        {formatCurrency(price)}
      </span>
      {isDiscounted && (
        <span
          className={cn(
            "text-muted-foreground/80 line-through font-normal",
            compareSizes
          )}
        >
          {formatCurrency(compareAtPrice)}
        </span>
      )}
    </div>
  );
}

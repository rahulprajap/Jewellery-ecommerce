import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProductBadgeProps {
  isNew?: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  discountPercentage?: number;
  className?: string;
}

export function ProductBadge({
  isNew,
  isBestseller,
  isFeatured,
  discountPercentage,
  className,
}: ProductBadgeProps) {
  if (discountPercentage && discountPercentage > 0) {
    return (
      <Badge
        variant="destructive"
        className={cn("bg-rose-800 text-[10px] tracking-widest uppercase font-semibold", className)}
      >
        {discountPercentage}% Off
      </Badge>
    );
  }

  if (isNew) {
    return (
      <Badge
        variant="new"
        className={cn("text-[10px] tracking-widest uppercase font-semibold", className)}
      >
        New In
      </Badge>
    );
  }

  if (isBestseller) {
    return (
      <Badge
        variant="gold"
        className={cn("text-[10px] tracking-widest uppercase font-semibold", className)}
      >
        Bestseller
      </Badge>
    );
  }

  if (isFeatured) {
    return (
      <Badge
        variant="outline"
        className={cn("bg-background/90 text-[10px] tracking-widest uppercase font-medium", className)}
      >
        Haute Atelier
      </Badge>
    );
  }

  return null;
}

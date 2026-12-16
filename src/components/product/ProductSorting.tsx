"use client";

import React from "react";
import { FilterState, SortOption } from "@/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowUpDown } from "lucide-react";

interface ProductSortingProps {
  sortBy: FilterState["sortBy"];
  onSortChange: (value: FilterState["sortBy"]) => void;
  totalCount: number;
}

const sortOptions: SortOption[] = [
  { label: "Curated & Featured", value: "featured" },
  { label: "Newest Arrivals", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Customer Rated", value: "rating" },
];

export function ProductSorting({
  sortBy,
  onSortChange,
  totalCount,
}: ProductSortingProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-b border-border/80">
      <p className="text-xs text-muted-foreground">
        Showing <span className="font-semibold text-onyx">{totalCount}</span>{" "}
        haute creations
      </p>

      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
          <ArrowUpDown className="h-3 w-3 text-gold-600" /> Sort by:
        </span>
        <Select
          value={sortBy}
          onValueChange={(val) => onSortChange(val as FilterState["sortBy"])}
        >
          <SelectTrigger className="w-[190px] h-9 text-xs bg-white border-border/80">
            <SelectValue placeholder="Sort order" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            {sortOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="text-xs">
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

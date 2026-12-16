import { MetalType, GemstoneType, MetalPurity } from "./product";

export interface FilterState {
  category?: string;
  metals: MetalType[];
  gemstones: GemstoneType[];
  purities: MetalPurity[];
  priceRange: [number, number];
  minRating?: number;
  inStockOnly: boolean;
  sortBy: "featured" | "newest" | "price-asc" | "price-desc" | "rating";
  searchQuery?: string;
}

export type SortOption = {
  label: string;
  value: FilterState["sortBy"];
};


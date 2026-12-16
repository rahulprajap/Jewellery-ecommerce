"use client";

import { useState, useTransition, useCallback, useMemo } from "react";
import { FilterState, MetalType, GemstoneType, MetalPurity } from "@/types";

const defaultFilters: FilterState = {
  category: undefined,
  metals: [],
  gemstones: [],
  purities: [],
  priceRange: [0, 1500000],
  minRating: undefined,
  inStockOnly: false,
  sortBy: "featured",
  searchQuery: "",
};

export function useProductFilters(initialState?: Partial<FilterState>) {
  const [filters, setFilters] = useState<FilterState>({
    ...defaultFilters,
    ...initialState,
  });
  const [isPending, startTransition] = useTransition();

  const setCategory = useCallback((category?: string) => {
    startTransition(() => {
      setFilters((prev) => ({ ...prev, category }));
    });
  }, []);

  const toggleMetal = useCallback((metal: MetalType) => {
    startTransition(() => {
      setFilters((prev) => {
        const exists = prev.metals.includes(metal);
        return {
          ...prev,
          metals: exists
            ? prev.metals.filter((m) => m !== metal)
            : [...prev.metals, metal],
        };
      });
    });
  }, []);

  const toggleGemstone = useCallback((gemstone: GemstoneType) => {
    startTransition(() => {
      setFilters((prev) => {
        const exists = prev.gemstones.includes(gemstone);
        return {
          ...prev,
          gemstones: exists
            ? prev.gemstones.filter((g) => g !== gemstone)
            : [...prev.gemstones, gemstone],
        };
      });
    });
  }, []);

  const togglePurity = useCallback((purity: MetalPurity) => {
    startTransition(() => {
      setFilters((prev) => {
        const exists = prev.purities.includes(purity);
        return {
          ...prev,
          purities: exists
            ? prev.purities.filter((p) => p !== purity)
            : [...prev.purities, purity],
        };
      });
    });
  }, []);

  const setMinRating = useCallback((minRating?: number) => {
    startTransition(() => {
      setFilters((prev) => ({
        ...prev,
        minRating: prev.minRating === minRating ? undefined : minRating,
      }));
    });
  }, []);

  const setPriceRange = useCallback((range: [number, number]) => {
    startTransition(() => {
      setFilters((prev) => ({ ...prev, priceRange: range }));
    });
  }, []);

  const toggleInStockOnly = useCallback(() => {
    startTransition(() => {
      setFilters((prev) => ({ ...prev, inStockOnly: !prev.inStockOnly }));
    });
  }, []);

  const setSortBy = useCallback((sortBy: FilterState["sortBy"]) => {
    startTransition(() => {
      setFilters((prev) => ({ ...prev, sortBy }));
    });
  }, []);

  const setSearchQuery = useCallback((searchQuery: string) => {
    startTransition(() => {
      setFilters((prev) => ({ ...prev, searchQuery }));
    });
  }, []);

  const resetFilters = useCallback(() => {
    startTransition(() => {
      setFilters(defaultFilters);
    });
  }, []);

  const removeFilter = useCallback((key: keyof FilterState | "price" | "rating", value?: any) => {
    startTransition(() => {
      setFilters((prev) => {
        if (key === "category") {
          return { ...prev, category: undefined };
        }
        if (key === "metals" && value) {
          return { ...prev, metals: prev.metals.filter((m) => m !== value) };
        }
        if (key === "gemstones" && value) {
          return { ...prev, gemstones: prev.gemstones.filter((g) => g !== value) };
        }
        if (key === "purities" && value) {
          return { ...prev, purities: prev.purities.filter((p) => p !== value) };
        }
        if (key === "price") {
          return { ...prev, priceRange: [0, 1500000] };
        }
        if (key === "rating") {
          return { ...prev, minRating: undefined };
        }
        if (key === "inStockOnly") {
          return { ...prev, inStockOnly: false };
        }
        if (key === "searchQuery") {
          return { ...prev, searchQuery: "" };
        }
        return prev;
      });
    });
  }, []);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.category) count += 1;
    if (filters.metals.length > 0) count += filters.metals.length;
    if (filters.gemstones.length > 0) count += filters.gemstones.length;
    if (filters.purities.length > 0) count += filters.purities.length;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1500000) count += 1;
    if (filters.minRating !== undefined && filters.minRating > 0) count += 1;
    if (filters.inStockOnly) count += 1;
    if (filters.searchQuery) count += 1;
    return count;
  }, [filters]);

  const hasActiveFilters = activeFiltersCount > 0;

  return {
    filters,
    isPending,
    setCategory,
    toggleMetal,
    toggleGemstone,
    togglePurity,
    setMinRating,
    setPriceRange,
    toggleInStockOnly,
    setSortBy,
    setSearchQuery,
    resetFilters,
    removeFilter,
    hasActiveFilters,
    activeFiltersCount,
  };
}

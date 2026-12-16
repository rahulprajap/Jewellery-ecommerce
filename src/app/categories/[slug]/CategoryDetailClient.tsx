"use client";

import React, { useMemo } from "react";
import { Category, Product } from "@/types";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductSorting } from "@/components/product/ProductSorting";
import { ProductGrid } from "@/components/product/ProductGrid";
import { EmptyState } from "@/components/common/EmptyState";
import { useProductFilters } from "@/hooks/use-product-filters";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

interface CategoryDetailClientProps {
  category: Category;
  initialProducts: Product[];
  allProducts: Product[];
}

export function CategoryDetailClient({
  category,
  allProducts,
}: CategoryDetailClientProps) {
  const {
    filters,
    setCategory,
    toggleMetal,
    togglePurity,
    toggleGemstone,
    setMinRating,
    setPriceRange,
    toggleInStockOnly,
    setSortBy,
    resetFilters,
    removeFilter,
    hasActiveFilters,
    activeFiltersCount,
  } = useProductFilters({
    category: category.slug,
  });

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Category filter
    const activeCategory = filters.category || category.slug;
    result = result.filter(
      (p) => p.categorySlug.toLowerCase() === activeCategory.toLowerCase()
    );

    // Metals filter
    if (filters.metals.length > 0) {
      result = result.filter((p) =>
        p.variants.some((v) => filters.metals.includes(v.metal))
      );
    }

    // Purities filter
    if (filters.purities.length > 0) {
      result = result.filter((p) =>
        (p.purity && filters.purities.includes(p.purity)) ||
        (p.purities && p.purities.some((pur) => filters.purities.includes(pur))) ||
        p.variants.some((v) => v.purity && filters.purities.includes(v.purity))
      );
    }

    // Gemstones filter
    if (filters.gemstones.length > 0) {
      result = result.filter((p) => filters.gemstones.includes(p.gemstone));
    }

    // Price Range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      result = result.filter((p) => p.price >= min && p.price <= max);
    }

    // Minimum Rating filter
    if (filters.minRating !== undefined && filters.minRating > 0) {
      result = result.filter((p) => p.rating >= filters.minRating!);
    }

    // In Stock filter
    if (filters.inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // Search query filter
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sorting
    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return result;
  }, [allProducts, filters, category.slug]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Desktop Sidebar Filters */}
      <div className="hidden lg:block lg:col-span-1">
        <div className="sticky top-24">
          <ProductFilters
            filters={filters}
            onCategoryChange={setCategory}
            onToggleMetal={toggleMetal}
            onTogglePurity={togglePurity}
            onToggleGemstone={toggleGemstone}
            onMinRatingChange={setMinRating}
            onPriceRangeChange={setPriceRange}
            onToggleInStockOnly={toggleInStockOnly}
            onResetFilters={resetFilters}
            onRemoveFilter={removeFilter}
            isCategoryFixed={false}
          />
        </div>
      </div>

      {/* Product Catalog Content */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile Filter Trigger Sheet */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 text-xs border-gold-300">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-gold-600" />
                  <span>Filter & Refine</span>
                  {hasActiveFilters && (
                    <span className="h-5 px-1.5 rounded-full bg-gold-600 text-white text-[10px] flex items-center justify-center font-bold">
                      {activeFiltersCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[90vw] max-w-sm overflow-y-auto p-4 sm:p-6">
                <SheetHeader className="text-left pb-4 border-b border-border">
                  <SheetTitle className="font-serif text-lg text-onyx">
                    Filter {category.name}
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-4">
                  <ProductFilters
                    filters={filters}
                    onCategoryChange={setCategory}
                    onToggleMetal={toggleMetal}
                    onTogglePurity={togglePurity}
                    onToggleGemstone={toggleGemstone}
                    onMinRatingChange={setMinRating}
                    onPriceRangeChange={setPriceRange}
                    onToggleInStockOnly={toggleInStockOnly}
                    onResetFilters={resetFilters}
                    onRemoveFilter={removeFilter}
                    isCategoryFixed={false}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex-1">
            <ProductSorting
              sortBy={filters.sortBy}
              onSortChange={setSortBy}
              totalCount={filteredProducts.length}
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            title="No pieces match your selected filters"
            description="Try loosening your price, rating, metal, or purity criteria to explore other pieces in this collection."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <ProductGrid products={filteredProducts} columns={3} />
        )}
      </div>
    </div>
  );
}

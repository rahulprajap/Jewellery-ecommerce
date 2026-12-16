"use client";

import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductSorting } from "@/components/product/ProductSorting";
import { ProductGrid } from "@/components/product/ProductGrid";
import { EmptyState } from "@/components/common/EmptyState";
import { useProductFilters } from "@/hooks/use-product-filters";
import { mockProducts } from "@/mock/products.mock";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, Sparkles } from "lucide-react";

export default function ShopPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || undefined;
  const initialSearch = searchParams.get("search") || undefined;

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
    category: initialCategory,
    searchQuery: initialSearch,
  });

  const filteredProducts = useMemo(() => {
    let result = [...mockProducts];

    // 1. Category filter
    if (filters.category) {
      result = result.filter(
        (p) => p.categorySlug.toLowerCase() === filters.category?.toLowerCase()
      );
    }

    // 2. Metals filter
    if (filters.metals.length > 0) {
      result = result.filter((p) =>
        p.variants.some((v) => filters.metals.includes(v.metal))
      );
    }

    // 3. Purities filter
    if (filters.purities.length > 0) {
      result = result.filter((p) =>
        (p.purity && filters.purities.includes(p.purity)) ||
        (p.purities && p.purities.some((pur) => filters.purities.includes(pur))) ||
        p.variants.some((v) => v.purity && filters.purities.includes(v.purity))
      );
    }

    // 4. Gemstones filter
    if (filters.gemstones.length > 0) {
      result = result.filter((p) => filters.gemstones.includes(p.gemstone));
    }

    // 5. Price Range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      result = result.filter((p) => p.price >= min && p.price <= max);
    }

    // 6. Minimum Rating filter
    if (filters.minRating !== undefined && filters.minRating > 0) {
      result = result.filter((p) => p.rating >= filters.minRating!);
    }

    // 7. In Stock filter
    if (filters.inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // 8. Search query filter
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
  }, [filters]);

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10">
      <Breadcrumbs items={[{ label: "Shop All Collections" }]} />

      {/* Catalog Banner */}
      <div className="py-6 border-b border-border/80 mb-8">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
          <Sparkles className="h-3.5 w-3.5" />
          <span>The Aurelia Vault</span>
        </div>
        <h1 className="font-serif text-3xl md:text-5xl text-onyx mt-1">
          Complete Fine Jewellery Catalog
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground max-w-2xl mt-2 leading-relaxed">
          Explore our complete collection of ethically sourced certified solitaires, diamond tennis necklaces, hand-sculpted 18k and 22k solid gold bands, and rare high jewellery heirlooms.
        </p>
      </div>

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
                      Filter Atelier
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
              title="No pieces match your criteria"
              description="Try adjusting your metal, purity, rating, price range, or category filter selections to discover other creations."
              actionLabel="Reset All Filters"
              onAction={resetFilters}
            />
          ) : (
            <ProductGrid products={filteredProducts} columns={3} />
          )}
        </div>
      </div>
    </div>
  );
}

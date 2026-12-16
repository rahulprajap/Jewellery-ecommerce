"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { mockProducts } from "@/mock/products.mock";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function BestsellersSection() {
  const [activeTab, setActiveTab] = useState<"featured" | "bestsellers" | "new">("featured");

  const filteredProducts: Product[] = React.useMemo(() => {
    switch (activeTab) {
      case "bestsellers":
        return mockProducts.filter((p) => p.isBestseller);
      case "new":
        return mockProducts.filter((p) => p.isNew);
      case "featured":
      default:
        return mockProducts.filter((p) => p.isFeatured || p.isBestseller);
    }
  }, [activeTab]);

  return (
    <section className="py-16 md:py-24 bg-cream-50/50 border-y border-border/70">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          subtitle="Timeless Craftsmanship"
          title="Most Coveted Creations"
          description="Iconic solitaires, glittering tennis rivières, and solid gold heirlooms beloved by discerning collectors worldwide."
        />

        {/* Tab Filters */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-full bg-white border border-gold-200/80 shadow-sm">
            <button
              onClick={() => setActiveTab("featured")}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === "featured"
                  ? "bg-onyx text-white shadow-sm"
                  : "text-muted-foreground hover:text-onyx"
              }`}
            >
              Curated Highlights
            </button>
            <button
              onClick={() => setActiveTab("bestsellers")}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === "bestsellers"
                  ? "bg-onyx text-white shadow-sm"
                  : "text-muted-foreground hover:text-onyx"
              }`}
            >
              Bestsellers
            </button>
            <button
              onClick={() => setActiveTab("new")}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === "new"
                  ? "bg-onyx text-white shadow-sm"
                  : "text-muted-foreground hover:text-onyx"
              }`}
            >
              New Debuts
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts.slice(0, 8)} columns={4} />

        {/* Catalog CTA */}
        <div className="mt-12 text-center">
          <Button
            asChild
            variant="luxury"
            size="lg"
            className="font-semibold uppercase tracking-wider text-xs px-8 group"
          >
            <Link href="/shop" className="flex items-center gap-2">
              <span>View Full Jewellery Catalog</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

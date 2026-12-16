"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { mockProducts } from "@/mock/products.mock";
import { Product } from "@/types";
import { formatCurrency } from "@/lib/formatters";
import { Search, Sparkles, ArrowRight, Tag } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const trendingSearches = [
  "Emerald Cut Solitaire",
  "Tennis Rivière",
  "18k Gold Huggie Hoops",
  "Bridal Bands",
  "South Sea Pearls",
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const filtered = mockProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
    setResults(filtered);
  }, [query]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl p-0 overflow-hidden bg-white border border-gold-200">
        <DialogHeader className="p-4 border-b border-border/80 bg-background/50">
          <DialogTitle className="sr-only">Search Aurelia Fine Jewellery</DialogTitle>
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 h-5 w-5 text-gold-600 pointer-events-none" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search diamonds, rings, tennis necklaces, gemstones..."
              className="pl-11 pr-4 h-12 text-base border-none shadow-none focus-visible:ring-0 bg-transparent placeholder:text-muted-foreground/60"
              autoFocus
            />
          </div>
        </DialogHeader>

        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-6">
          {/* Trending Searches */}
          {!query && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-gold-500" />
                <span>Trending Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((item) => (
                  <button
                    key={item}
                    onClick={() => setQuery(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-secondary hover:bg-gold-100 hover:text-gold-900 transition-colors"
                  >
                    <Tag className="h-3 w-3 text-gold-600" />
                    <span>{item}</span>
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-border">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Curated Highlights
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {mockProducts.slice(0, 2).map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/product/${prod.slug}`}
                      onClick={onClose}
                      className="group flex items-center gap-3 p-2 rounded-lg border border-border/60 hover:border-gold-300 hover:bg-gold-50/30 transition-all"
                    >
                      <div className="relative h-14 w-14 rounded-md overflow-hidden bg-secondary shrink-0">
                        <Image
                          src={prod.images[0]}
                          alt={prod.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                          sizes="60px"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-onyx truncate group-hover:text-gold-700">
                          {prod.name}
                        </p>
                        <p className="text-xs text-gold-600 font-semibold mt-0.5">
                          {formatCurrency(prod.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Search Results */}
          {query && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Found {results.length} piece{results.length === 1 ? "" : "s"}
                </span>
                {results.length > 0 && (
                  <Link
                    href={`/shop?search=${encodeURIComponent(query)}`}
                    onClick={onClose}
                    className="text-gold-600 hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>View all in catalog</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>

              {results.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <p className="text-sm font-medium text-onyx">
                    No matching jewellery pieces found
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Try searching for &quot;solitaire&quot;, &quot;emerald&quot;, &quot;tennis necklace&quot;, or &quot;18k gold&quot;.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={onClose}
                      className="group flex items-center justify-between p-3 rounded-lg hover:bg-gold-50/50 border border-transparent hover:border-gold-200 transition-all"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="relative h-14 w-14 rounded-md overflow-hidden bg-secondary shrink-0 border border-border/60">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                            sizes="60px"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-wider text-gold-600 font-semibold">
                            {product.category}
                          </span>
                          <h4 className="text-sm font-medium text-onyx truncate group-hover:text-gold-700">
                            {product.name}
                          </h4>
                          <p className="text-xs text-muted-foreground truncate">
                            {product.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <span className="text-sm font-semibold text-onyx">
                          {formatCurrency(product.price)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

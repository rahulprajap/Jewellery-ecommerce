import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { CategoryService } from "@/services/category.service";
import { ProductService } from "@/services/product.service";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { TrustBadges } from "@/components/common/TrustBadges";
import { CategoryDetailClient } from "./CategoryDetailClient";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = await CategoryService.getCategoryBySlug(params.slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.name} | Collections`,
    description: category.description,
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const category = await CategoryService.getCategoryBySlug(params.slug);
  if (!category) {
    notFound();
  }

  const [categoryProducts, allProducts] = await Promise.all([
    ProductService.getProducts({ category: category.slug }),
    ProductService.getProducts(),
  ]);

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-10">
      <Breadcrumbs
        items={[
          { label: "Categories", href: "/categories" },
          { label: category.name },
        ]}
      />

      {/* Category Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-onyx text-white p-8 md:p-14 border border-gold-900/40 shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-400">
            Aurelia Atelier Collection
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-normal leading-tight">
            {category.name}
          </h1>
          <p className="text-xs md:text-sm text-champagne-200 leading-relaxed font-light">
            {category.description}
          </p>
        </div>

        <div className="absolute inset-0 opacity-30">
          <Image
            src={category.image}
            alt={category.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Interactive Filter and Product Catalog */}
      <CategoryDetailClient
        category={category}
        initialProducts={categoryProducts}
        allProducts={allProducts}
      />

      {/* Trust Badges */}
      <div className="pt-10">
        <TrustBadges variant="compact" />
      </div>
    </div>
  );
}

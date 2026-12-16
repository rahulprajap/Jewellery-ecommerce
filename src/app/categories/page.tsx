import React from "react";
import Image from "next/image";
import Link from "next/link";
import { mockCategories } from "@/mock/categories.mock";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Categories & Collections",
  description: "Browse Aurelia fine jewellery collections by category.",
};

export default function CategoriesPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10">
      <Breadcrumbs items={[{ label: "Categories" }]} />

      <div className="py-6 border-b border-border/80 mb-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
          The Collections
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-onyx mt-1">
          Explore by Category
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground max-w-2xl mt-2 leading-relaxed">
          From certified diamond engagement rings to royal high jewellery masterworks, explore our distinct categories.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockCategories.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.slug}`}
            className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-border/80 hover:border-gold-400 shadow-sm hover:shadow-luxury transition-all duration-300"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-100">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold">
                  {cat.itemCount} Designs
                </span>
                <h3 className="font-serif text-xl font-normal">{cat.name}</h3>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {cat.description}
              </p>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-700 uppercase tracking-wider group-hover:text-gold-900 transition-colors">
                <span>View {cat.name}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

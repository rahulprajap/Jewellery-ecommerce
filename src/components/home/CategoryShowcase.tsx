import React from "react";
import Image from "next/image";
import Link from "next/link";
import { mockCategories } from "@/mock/categories.mock";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ArrowRight } from "lucide-react";

export function CategoryShowcase() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          subtitle="Curated Collections"
          title="Discover by Category"
          description="Explore our bespoke jewellery creations, from radiant solitaires to cascading diamond rivières."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {mockCategories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative flex flex-col rounded-xl overflow-hidden bg-cream-50 border border-border/80 transition-all duration-300 hover:border-gold-400 hover:shadow-luxury"
            >
              {/* Category Image */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream-100">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="text-[10px] uppercase font-semibold tracking-widest text-gold-300">
                    {category.itemCount} Designs
                  </span>
                  <h3 className="font-serif text-lg font-normal">
                    {category.name}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] text-white/80 font-medium group-hover:text-gold-300 transition-colors pt-1">
                    <span>Explore Collection</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

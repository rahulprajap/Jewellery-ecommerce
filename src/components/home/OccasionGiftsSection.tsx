"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface OccasionItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  tag: string;
}

const occasions: OccasionItem[] = [
  {
    id: "anniversary",
    title: "Anniversary",
    subtitle: "Celebrate timeless love with eternity solitaires & diamond rivières.",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1000&auto=format&fit=crop",
    href: "/categories/rings",
    tag: "Eternity Bands",
  },
  {
    id: "personal-milestone",
    title: "Personal Milestone",
    subtitle: "Honor personal achievements with everyday gold and solitaire studs.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop",
    href: "/categories/earrings",
    tag: "Self-Celebration",
  },
  {
    id: "wedding",
    title: "Wedding",
    subtitle: "Imperial uncut Polki & 22k temple sets for the royal bride.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop",
    href: "/categories/high-jewellery",
    tag: "Royal Vivah",
  },
  {
    id: "new-beginnings",
    title: "New Beginnings",
    subtitle: "Mark engagements, new ventures, and auspicious milestones.",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop",
    href: "/categories/necklaces",
    tag: "Auspicious Heirlooms",
  },
  {
    id: "festive",
    title: "Festive Celebrations",
    subtitle: "Akshaya Tritiya, Diwali & Dhanteras solid gold & silver gifting.",
    image: "https://images.unsplash.com/photo-1611591475102-53a83dcc1ca8?q=80&w=1000&auto=format&fit=crop",
    href: "/categories/bracelets",
    tag: "Solid 22k Gold",
  },
  {
    id: "bespoke-gift",
    title: "Bespoke Customizer",
    subtitle: "Custom-forged creations with live Zerodha spot rates & laser engraving.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop",
    href: "/customizer",
    tag: "Personalized",
  },
];

export function OccasionGiftsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -360 : 360;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white border-t border-border/80 relative">
      <div className="container mx-auto px-4 md:px-6 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-onyx font-normal tracking-tight">
            Extraordinary Gifts for Every Occasion
          </h2>
          <p className="text-sm md:text-base text-muted-foreground font-light leading-relaxed">
            Unique gifts crafted for every celebration.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative group/carousel">
          {/* Left Arrow Button */}
          <button
            onClick={() => handleScroll("left")}
            aria-label="Scroll occasions left"
            className="absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/95 text-onyx shadow-xl border border-border flex items-center justify-center hover:bg-gold-50 hover:text-gold-700 hover:scale-105 transition-all focus:outline-none"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={() => handleScroll("right")}
            aria-label="Scroll occasions right"
            className="absolute right-2 md:-right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/95 text-onyx shadow-xl border border-border flex items-center justify-center hover:bg-gold-50 hover:text-gold-700 hover:scale-105 transition-all focus:outline-none"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
          </button>

          {/* Scrollable Track */}
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-4 sm:gap-6 overflow-x-auto scrollbar-none scroll-smooth pb-4 px-2"
          >
            {occasions.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group relative flex-none w-[260px] sm:w-[300px] md:w-[320px] rounded-3xl overflow-hidden bg-cream-50 border border-border/80 hover:border-gold-300 transition-all duration-300 hover:shadow-luxury flex flex-col"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 320px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Floating Bottom Occasion Pill Badge */}
                  <div className="absolute bottom-5 inset-x-5 text-center z-10">
                    <div className="inline-block w-full py-2.5 px-4 rounded-xl bg-[#F6EFE6]/95 hover:bg-white text-onyx border border-gold-200/80 shadow-md font-serif text-sm font-semibold tracking-wide transition-all group-hover:bg-white group-hover:shadow-lg group-hover:text-gold-800">
                      {item.title}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

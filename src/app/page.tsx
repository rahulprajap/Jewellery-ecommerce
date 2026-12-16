import React from "react";
import { HeroBanner } from "@/components/home/HeroBanner";
import { OfferBannerSection } from "@/components/home/OfferBannerSection";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { OccasionGiftsSection } from "@/components/home/OccasionGiftsSection";
import { BestsellersSection } from "@/components/home/BestsellersSection";
import { CraftsmanshipStory } from "@/components/home/CraftsmanshipStory";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { InstagramShowcase } from "@/components/home/InstagramShowcase";
import { TrustBadges } from "@/components/common/TrustBadges";
import { SectionHeading } from "@/components/common/SectionHeading";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Showcase */}
      <HeroBanner />

      {/* 2. Currently Running Offers & Seasonal Privileges Banner */}
      <OfferBannerSection />

      {/* 3. Curated Categories */}
      <CategoryShowcase />

      {/* 4. Extraordinary Gifts for Every Occasion */}
      <OccasionGiftsSection />

      {/* 5. Coveted Bestsellers & New Debuts (Interactive) */}
      <BestsellersSection />

      {/* 6. Atelier Craftsmanship & Ethical Heritage */}
      <CraftsmanshipStory />

      {/* 7. Luxury Guarantees & Concierge Perks */}
      <section className="py-16 md:py-24 bg-cream-50/50 border-t border-border/70">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="The Aurelia Promise"
            title="Exceptional Standards in Every Creation"
            description="Every acquisition is backed by our lifelong commitment to ethical excellence, master craftsmanship, and bespoke concierge service."
          />
          <TrustBadges variant="grid" />
        </div>
      </section>

      {/* 8. Press Endorsements & Client Testimonials */}
      <TestimonialsSection />

      {/* 9. Social Atelier Lookbook */}
      <InstagramShowcase />
    </div>
  );
}

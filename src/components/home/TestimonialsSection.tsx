import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RatingStars } from "@/components/common/RatingStars";
import { mockReviews } from "@/mock/reviews.mock";
import { Quote, Sparkles } from "lucide-react";

const pressMentions = [
  { name: "VOGUE", quote: "“The quintessential definition of modern American haute joaillerie.”" },
  { name: "HARPER'S BAZAAR", quote: "“Flawless proportions and ethical diamond transparency.”" },
  { name: "ELLE", quote: "“Heirlooms crafted to outlive generations.”" },
  { name: "ROBB REPORT", quote: "“Top 5 High Fine Jewellery Ateliers to Watch.”" },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-cream-50/70 border-t border-border/80">
      <div className="container mx-auto px-4 md:px-6">
        {/* Press Quotes */}
        <div className="pb-16 mb-16 border-b border-border/80">
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-muted-foreground mb-8">
            As Featured In
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center items-center">
            {pressMentions.map((press) => (
              <div key={press.name} className="space-y-2 px-2">
                <span className="font-serif text-lg md:text-xl font-bold tracking-[0.2em] text-onyx/80">
                  {press.name}
                </span>
                <p className="text-xs text-muted-foreground italic leading-relaxed">
                  {press.quote}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Reviews */}
        <SectionHeading
          subtitle="Collector Stories"
          title="Celebrated by Our Patrons"
          description="Read genuine experiences from clients who entrusted Aurelia with their most precious life celebrations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockReviews.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-xl bg-white p-6 border border-border/80 shadow-sm hover:shadow-luxury hover:border-gold-300 transition-all duration-300"
            >
              <div className="space-y-3">
                <Quote className="h-6 w-6 text-gold-400 opacity-60" />
                <RatingStars rating={rev.rating} showCount={false} size="sm" />
                <h4 className="font-serif text-base font-semibold text-onyx">
                  {rev.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 mt-4 border-t border-border/50">
                {rev.avatar && (
                  <div className="relative h-9 w-9 rounded-full overflow-hidden border border-gold-200 shrink-0">
                    <Image
                      src={rev.avatar}
                      alt={rev.author}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold text-onyx">{rev.author}</p>
                  <p className="text-[10px] text-gold-700 flex items-center gap-1 font-medium">
                    <Sparkles className="h-2.5 w-2.5" /> Verified Collector
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

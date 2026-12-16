import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, ShieldCheck, Gem, Hammer, ArrowRight } from "lucide-react";

export function CraftsmanshipStory() {
  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Atelier Images Grid */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-border/80">
                  <Image
                    src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop"
                    alt="Master jeweller hand-setting precious diamonds"
                    fill
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 rounded-2xl bg-cream-50 border border-gold-200 text-center space-y-1">
                  <p className="font-serif text-3xl font-normal text-gold-700">45+ Hrs</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    Hand-Fabrication Per Piece
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="p-5 rounded-2xl bg-onyx text-white text-center space-y-1">
                  <Sparkles className="h-6 w-6 text-gold-400 mx-auto mb-1" />
                  <p className="font-serif text-xl font-normal">D-F Color</p>
                  <p className="text-[10px] text-white/70 uppercase tracking-widest">
                    Exceptional Diamond Grading
                  </p>
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-border/80">
                  <Image
                    src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop"
                    alt="Flawless solid gold diamond engagement ring"
                    fill
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Story */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
                Atelier Heritage & Standards
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-onyx leading-[1.15]">
                The Fine Art of <br />
                <span className="italic font-light text-gold-700">Uncompromising Beauty</span>
              </h2>
            </div>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Every Aurelia creation unites centuries of royal Indian karigar heritage with modern haute aesthetics. From the intricate Jadau and Meenakari workshops of Jaipur to the master gold filigree artisans of Kolkata and diamond ateliers of Mumbai, every piece is stamped with the government-certified BIS HUID hallmark seal.
            </p>

            {/* Core Pillars */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-medium text-onyx">
                    100% BIS Hallmarking with HUID
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                    Official Bureau of Indian Standards 6-digit laser hallmark guarantee on every gram of gold.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200">
                  <Gem className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-medium text-onyx">
                    IGI & SGL Certified Natural Diamonds
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                    Individual grading reports with optical brilliance verification and zero synthetic dilution.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200">
                  <Hammer className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-medium text-onyx">
                    Solid 22k (916) & 18k (750) Pure Cast
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                    Generational heirloom weight. 100% lifetime exchange value across all Indian salons.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button asChild variant="gold" size="lg" className="group">
                <Link href="/about" className="flex items-center gap-2">
                  <span>Read Our Full Atelier Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

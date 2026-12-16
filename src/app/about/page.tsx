import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TrustBadges } from "@/components/common/TrustBadges";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Gem,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Flame,
  Scale,
} from "lucide-react";

export const metadata = {
  title: "About Our Atelier & Heritage | Aurelia Haute Joaillerie India",
  description:
    "Discover the royal Indian heritage of Aurelia Haute Joaillerie, master karigars of Jaipur and Mumbai, 100% BIS Hallmarking with HUID, and natural certified diamonds.",
};

const milestones = [
  {
    year: "1994",
    title: "Atelier Founded in Zaveri Bazaar & Jaipur",
    description:
      "Aurelia was established as a bespoke royal jewellery house uniting traditional Rajasthani Jadau artisans with master diamond cutters in Mumbai.",
  },
  {
    year: "2006",
    title: "100% Certified Ethical Sourcing",
    description:
      "Pioneered certified natural diamond sourcing and strict Kimberley Process protocols with zero synthetic dilution across all high jewellery collections.",
  },
  {
    year: "2014",
    title: "Royal Vivah & Polki Debut",
    description:
      "Unveiled our signature Royal Vivah bridal suite featuring museum-grade Syndicate uncut polki, Colombian emeralds, and hand-painted Meenakari enamel.",
  },
  {
    year: "2021",
    title: "BIS 6-Digit HUID Hallmarking",
    description:
      "Became one of India's earliest fine jewellery maisons to implement government 6-digit laser HUID hallmarking on 100% of 22k (916) and 18k (750) creations.",
  },
  {
    year: "2026",
    title: "Pan-India Digital Atelier & Salons",
    description:
      "Connecting royal karigar heritage with live IBJA/MCX spot bullion rates, WhatsApp VIP styling, and insured armored door-to-door delivery across 19,000+ Indian PIN codes.",
  },
];

const pillars = [
  {
    icon: Flame,
    title: "Solid Precious Metals Only",
    description:
      "We never use hollow casts, flash plating, or vermeil. Every ring, necklace, and bangle is forged from substantial 24k, 22k, 18k, 14k solid gold and fine 999/925 silver.",
  },
  {
    icon: Gem,
    title: "GIA & Gübelin Certified Gems",
    description:
      "Every diamond and precious gemstone is individually selected for supreme cut, fire, and natural purity, backed by independent GIA or Gübelin lab certificates.",
  },
  {
    icon: Scale,
    title: "Microscope Bench Setting",
    description:
      "Our master setters average over 25 years at the jeweler's bench, hand-positioning micro-pavé diamonds under 40x magnification for lifetime security.",
  },
  {
    icon: HeartHandshake,
    title: "Lifetime Concierge Care",
    description:
      "Your acquisition is backed by complimentary annual ultrasonic cleaning, prong tightening, rhodium refresh, and insured atelier inspections.",
  },
];

const craftingSteps = [
  {
    step: "01",
    name: "Architectural Sketch & Wax Sculpting",
    description:
      "Every piece begins with hand-drawn proportions, followed by micro-sculpting in lost-wax to ensure perfect structural balance.",
  },
  {
    step: "02",
    name: "Crucible Casting in Solid Gold & Silver",
    description:
      "Solid 24k/22k/18k/14k gold or 999/925 silver is melted in inert induction chambers to prevent porosity, producing a dense, luxurious feel.",
  },
  {
    step: "03",
    name: "Microscope Hand-Setting",
    description:
      "Gems are seated into hand-cut seats and secured with sculpted prongs and beads under high-powered optical microscopes.",
  },
  {
    step: "04",
    name: "Hand Lapping & Mirror Finish",
    description:
      "Master polishers use diamond paste and soft cotton mops across multiple stages to achieve our signature mirror-like luster.",
  },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-16 md:space-y-24">
      <Breadcrumbs items={[{ label: "About Aurelia" }]} />

      {/* 1. Hero Narrative Header */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-100/80 border border-gold-300/80 text-gold-900 text-xs font-semibold uppercase tracking-[0.2em]">
          <Sparkles className="h-3.5 w-3.5 text-gold-600" />
          <span>The Aurelia Legacy Since 1998</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-onyx font-normal leading-[1.15]">
          A Quarter-Century of <br />
          <span className="italic font-light text-gold-700">Artisanal Mastery & Pure Brilliance</span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed font-light max-w-2xl mx-auto">
          Founded in New York with old-world European bench traditions, Aurelia crafts high fine jewellery engineered for lifetime endurance, uncompromising beauty, and ethical provenance.
        </p>
      </section>

      {/* 2. Hero Visual Showcase with Floating Stats */}
      <section className="relative">
        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl overflow-hidden shadow-2xl border border-border/80 bg-onyx">
          <Image
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1400&auto=format&fit=crop"
            alt="Aurelia master artisan hand-crafting fine jewellery at the bench"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/30 to-transparent" />

          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 text-white flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-gold-400">
                The Manhattan Atelier
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-normal">
                Where Raw Noble Metals Become Living Heirlooms
              </h3>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
              <div className="text-center">
                <p className="font-serif text-xl sm:text-2xl font-bold text-gold-300">28+</p>
                <p className="text-[10px] text-champagne-200 uppercase tracking-wider">Years of Mastery</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-xl sm:text-2xl font-bold text-gold-300">100%</p>
                <p className="text-[10px] text-champagne-200 uppercase tracking-wider">Conflict-Free</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-xl sm:text-2xl font-bold text-gold-300">40k+</p>
                <p className="text-[10px] text-champagne-200 uppercase tracking-wider">Pieces Crafted</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-xl sm:text-2xl font-bold text-gold-300">5.0 ★</p>
                <p className="text-[10px] text-champagne-200 uppercase tracking-wider">Client Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The 4 Pillars of Aurelia Craftsmanship */}
      <section className="space-y-10">
        <SectionHeading
          subtitle="Our Foundation"
          title="The Four Pillars of Aurelia Joaillerie"
          description="Every design that leaves our atelier adheres to non-negotiable principles of metallurgical integrity and artistic refinement."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-white border border-border/80 hover:border-gold-400 hover:shadow-luxury transition-all duration-300 space-y-4 group"
              >
                <div className="h-12 w-12 rounded-xl bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-700 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg text-onyx font-medium">
                  {pillar.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Split Story: Old World Goldsmithing vs. Fast Fashion */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-cream-50/60 p-8 sm:p-12 md:p-16 rounded-3xl border border-border/80">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
             metallurgical Integrity
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-onyx font-normal leading-snug">
            Why Weight, Fluidity, and Substantial Solid Gold Matter
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            In an era where the jewellery industry has largely pivoted to hollow stamping, electroplated brass, and lab-created shortcuts, Aurelia remains stubbornly devoted to the heavy solid gold standard.
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            When you pick up an Aurelia solitaire or bracelet, you immediately feel the difference: substantial density, silk-smooth interior comfort bands, and prongs with enough gold to be safely polished and passed down to future generations.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-xs text-onyx font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Solid 18k (750), 22k (916), and 24k (999) hallmarked gold alloys</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-onyx font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Hand-alloyed in our atelier to achieve our signature warm champagne and rose tones</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-onyx font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Pure 999 Fine Bullion & 925 Sterling Silver for lustrous, hypoallergenic durability</span>
            </div>
          </div>

          <div className="pt-4">
            <Button asChild variant="gold-gradient" size="lg" className="shadow-gold">
              <Link href="/shop" className="gap-2 text-xs font-semibold uppercase tracking-wider">
                <span>Explore The Atelier Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border/80">
          <Image
            src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop"
            alt="Hand-forged 18k solid gold diamond solitaire ring"
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover"
          />
        </div>
      </section>

      {/* 5. The Step-by-Step Crafting Journey */}
      <section className="space-y-10">
        <SectionHeading
          subtitle="Atelier Process"
          title="From Noble Ore to Handcrafted Masterpiece"
          description="A look behind the bench at how an Aurelia jewel comes to life through rigorous artisanal discipline."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {craftingSteps.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-white border border-border/80 hover:border-gold-300 shadow-sm hover:shadow-luxury transition-all space-y-3 relative overflow-hidden"
            >
              <div className="text-4xl font-serif font-light text-gold-300">
                {step.step}
              </div>
              <h3 className="font-serif text-base font-medium text-onyx">
                {step.name}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Milestone Timeline (1998 - 2026) */}
      <section className="space-y-10 bg-onyx text-white p-8 sm:p-12 md:p-16 rounded-3xl border border-gold-900/40 shadow-2xl">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-400">
            Chronology of Excellence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal">
            Key Milestones in Our Journey
          </h2>
          <p className="text-xs sm:text-sm text-champagne-300 font-light">
            Over two decades of shaping timeless high fine jewellery for private collectors worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 pt-6 border-t border-gold-800/40">
          {milestones.map((m, idx) => (
            <div key={m.year} className="space-y-2 relative">
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-bold text-gold-400">
                  {m.year}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              </div>
              <h3 className="font-serif text-sm font-medium text-white">
                {m.title}
              </h3>
              <p className="text-xs text-champagne-300/80 leading-relaxed font-light">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Bespoke Private Consultation Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gold-900 via-onyx to-onyx text-white p-8 sm:p-12 md:p-14 border border-gold-700/50 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-400">
              Private Commission & Concierge
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-normal leading-tight">
              Create a Bespoke One-of-a-Kind Heirloom
            </h2>
            <p className="text-xs sm:text-sm text-champagne-200 leading-relaxed font-light max-w-xl">
              Collaborate directly with our master jeweller to select rare certified center stones, custom-engrave family crests, or design a custom engagement solitaire from scratch.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
            <Button asChild variant="gold-gradient" size="lg" className="w-full text-xs font-semibold uppercase tracking-wider shadow-gold">
              <Link href="/contact">Book Private Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full text-xs text-white border-gold-400 hover:bg-gold-500/20">
              <Link href="/shop">Browse Ready Heirlooms</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 8. Trust Badges Guarantee Grid */}
      <section className="space-y-8 pt-8 border-t border-border/80">
        <SectionHeading
          subtitle="The Aurelia Guarantee"
          title="Lifelong Confidence in Every Acquisition"
          description="Every jewel is accompanied by official GIA / Gübelin reports, hallmarked purity seals, and lifetime atelier maintenance."
        />
        <TrustBadges variant="grid" />
      </section>
    </div>
  );
}

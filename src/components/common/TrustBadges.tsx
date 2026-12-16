import React from "react";
import { ShieldCheck, Sparkles, Gift, Truck, RotateCcw, Award } from "lucide-react";
import { luxuryTrustPerks } from "@/constants/luxury-features";
import { cn } from "@/lib/utils";

const iconMap = {
  ShieldCheck,
  Sparkles,
  Gift,
  Truck,
  RotateCcw,
  Award,
};

interface TrustBadgesProps {
  variant?: "horizontal" | "grid" | "compact";
  className?: string;
}

export function TrustBadges({ variant = "grid", className }: TrustBadgesProps) {
  if (variant === "compact") {
    return (
      <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-border", className)}>
        {luxuryTrustPerks.slice(0, 4).map((perk) => {
          const Icon = iconMap[perk.icon as keyof typeof iconMap] || Sparkles;
          return (
            <div key={perk.title} className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-onyx">{perk.title}</h4>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",
        className
      )}
    >
      {luxuryTrustPerks.map((perk) => {
        const Icon = iconMap[perk.icon as keyof typeof iconMap] || Sparkles;
        return (
          <div
            key={perk.title}
            className="group relative rounded-lg border border-border/70 bg-card p-6 transition-all duration-300 hover:border-gold-300 hover:shadow-luxury"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200 transition-colors group-hover:bg-gold-500 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-base font-medium text-onyx">
                  {perk.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {perk.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

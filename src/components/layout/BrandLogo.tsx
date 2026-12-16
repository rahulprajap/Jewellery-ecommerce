import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ className, size = "md" }: BrandLogoProps) {
  const sizeConfig = {
    sm: {
      text: "text-lg tracking-[0.25em]",
      subtext: "text-[8px] tracking-[0.35em]",
      icon: "h-3.5 w-3.5",
    },
    md: {
      text: "text-2xl md:text-3xl tracking-[0.25em]",
      subtext: "text-[9px] md:text-[10px] tracking-[0.4em]",
      icon: "h-4 w-4",
    },
    lg: {
      text: "text-3xl md:text-4xl tracking-[0.3em]",
      subtext: "text-[11px] tracking-[0.45em]",
      icon: "h-5 w-5",
    },
  }[size];

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex flex-col items-center justify-center text-center transition-opacity hover:opacity-90",
        className
      )}
    >
      <div className="flex items-center gap-1.5">
        <span
          className={cn(
            "font-serif font-normal text-onyx uppercase leading-none select-none",
            sizeConfig.text
          )}
        >
          AURELIA
        </span>
        <Sparkles
          className={cn(
            "text-gold-500 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110",
            sizeConfig.icon
          )}
        />
      </div>
      <span
        className={cn(
          "font-sans uppercase text-gold-700/80 font-medium mt-1 select-none",
          sizeConfig.subtext
        )}
      >
        Haute Joaillerie &bull; Atelier
      </span>
    </Link>
  );
}

import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  alignment?: "center" | "left" | "right";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  subtitle,
  title,
  description,
  alignment = "center",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const alignClass = {
    center: "text-center mx-auto",
    left: "text-left",
    right: "text-right ml-auto",
  }[alignment];

  return (
    <div className={cn("max-w-2xl space-y-3 mb-10 md:mb-14", alignClass, className)}>
      {subtitle && (
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
          {subtitle}
        </span>
      )}
      <h2
        className={cn(
          "font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-onyx leading-[1.15]",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
      <div
        className={cn(
          "h-[2px] w-12 bg-gold-400 mt-4",
          alignment === "center" ? "mx-auto" : alignment === "right" ? "ml-auto" : ""
        )}
      />
    </div>
  );
}

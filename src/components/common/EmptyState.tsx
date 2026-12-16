import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel = "Explore Collections",
  actionHref = "/shop",
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-16 px-4 max-w-md mx-auto space-y-4",
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200">
        {icon || <Sparkles className="h-8 w-8" />}
      </div>
      <div className="space-y-2">
        <h3 className="font-serif text-2xl font-medium text-onyx">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
      {(actionLabel && actionHref) || onAction ? (
        <div className="pt-2">
          {actionHref ? (
            <Button asChild variant="gold" size="lg">
              <Link href={actionHref}>{actionLabel}</Link>
            </Button>
          ) : (
            <Button variant="gold" size="lg" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}

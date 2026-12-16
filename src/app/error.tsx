"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4 max-w-md mx-auto">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-600 border border-rose-200">
        <AlertCircle className="h-8 w-8" />
      </div>

      <div className="space-y-2">
        <h2 className="font-serif text-2xl md:text-3xl text-onyx">
          An Unexpected Error Occurred
        </h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Our concierge system encountered an issue while loading this page. Please attempt to refresh or return to the main gallery.
        </p>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button onClick={() => reset()} variant="gold" size="sm">
          <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Try Again
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link href="/">Return to Home</Link>
        </Button>
      </div>
    </div>
  );
}

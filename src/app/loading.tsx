import React from "react";
import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
      <div className="relative flex items-center justify-center">
        <div className="h-16 w-16 rounded-full border-2 border-gold-200 border-t-gold-500 animate-spin" />
        <Sparkles className="absolute h-6 w-6 text-gold-500 animate-pulse" />
      </div>
      <div className="text-center space-y-1">
        <p className="font-serif text-lg text-onyx tracking-widest uppercase">
          AURELIA
        </p>
        <p className="text-xs text-muted-foreground tracking-wider uppercase">
          Preparing Fine Jewellery Atelier...
        </p>
      </div>
    </div>
  );
}

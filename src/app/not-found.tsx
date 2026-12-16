import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 space-y-6 max-w-lg mx-auto">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200">
        <Sparkles className="h-10 w-10" />
      </div>

      <div className="space-y-2">
        <span className="text-xs uppercase font-semibold tracking-[0.3em] text-gold-600">
          Error 404
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-onyx">
          Piece Not Found
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          The fine jewellery piece, collection, or salon page you are looking for is no longer in our current vault.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <Button asChild variant="gold-gradient" size="lg" className="w-full sm:w-auto text-xs uppercase tracking-wider font-semibold">
          <Link href="/shop" className="gap-2">
            <span>Explore Vault</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-xs">
          <Link href="/">Return to Home</Link>
        </Button>
      </div>
    </div>
  );
}

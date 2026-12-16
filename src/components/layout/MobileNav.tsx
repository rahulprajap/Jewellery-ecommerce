"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrandLogo } from "./BrandLogo";
import { pageNavItems, categoryNavItems } from "@/constants/navigation";
import { Menu, Phone, Mail, Sparkles, Heart, ShoppingBag, ArrowRight, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCategoriesExpanded, setIsCategoriesExpanded] = useState(true);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          aria-label="Open mobile navigation menu"
          className="p-2 text-onyx/80 hover:text-gold-600 lg:hidden transition-colors focus:outline-none"
        >
          <Menu className="h-6 w-6" />
        </button>
      </SheetTrigger>

      <SheetContent side="left" className="w-[85vw] max-w-sm p-0 flex flex-col bg-background">
        <SheetHeader className="p-6 border-b border-border/80 text-center items-center">
          <SheetTitle className="sr-only">Aurelia Mobile Navigation</SheetTitle>
          <BrandLogo size="sm" />
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* 1. Main Page Navigation Links */}
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground pb-1">
              Menu
            </p>
            {pageNavItems.map((item) => (
              <div key={item.title} className="border-b border-border/40 py-1">
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-2 font-serif text-base font-medium text-onyx hover:text-gold-600 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span>{item.title}</span>
                    {item.badge && (
                      <span className="text-[9px] font-bold tracking-widest px-1.5 py-0.5 rounded-full bg-gold-100 text-gold-800 border border-gold-300">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              </div>
            ))}
          </div>

          {/* 2. Product Categories Section */}
          <div className="space-y-2 pt-2 border-t border-border/60">
            <button
              onClick={() => setIsCategoriesExpanded(!isCategoriesExpanded)}
              className="w-full flex items-center justify-between py-1 font-serif text-sm font-semibold text-onyx hover:text-gold-600 transition-colors text-left"
            >
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground">
                Shop By Category
              </span>
              <ChevronRight
                className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                  isCategoriesExpanded ? "rotate-90 text-gold-600" : ""
                }`}
              />
            </button>

            {isCategoriesExpanded && (
              <div className="pl-2 space-y-1 pt-1">
                {categoryNavItems.map((cat) => (
                  <Link
                    key={cat.title}
                    href={cat.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between py-1.5 text-xs text-muted-foreground hover:text-gold-700 transition-colors"
                  >
                    <span>{cat.title}</span>
                    <ArrowRight className="h-3 w-3 text-muted-foreground/50" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* 3. Quick Access Links */}
          <div className="space-y-2 pt-2 border-t border-border/60">
            <Link
              href="/wishlist"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-xs font-medium text-onyx py-2 px-3 rounded-xl hover:bg-gold-50 transition-colors"
            >
              <Heart className="h-4 w-4 text-gold-600" />
              <span>Saved Wishlist</span>
            </Link>
            <Link
              href="/cart"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-xs font-medium text-onyx py-2 px-3 rounded-xl hover:bg-gold-50 transition-colors"
            >
              <ShoppingBag className="h-4 w-4 text-gold-600" />
              <span>Shopping Bag</span>
            </Link>
          </div>

          {/* VIP Concierge Box */}
          <div className="pt-4 border-t border-border/80 space-y-2 text-xs text-muted-foreground">
            <p className="font-semibold uppercase tracking-wider text-onyx text-[10px]">
              VIP Client Concierge
            </p>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-gold-600" />
              <span>{siteConfig.contact.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-gold-600" />
              <span>{siteConfig.contact.conciergeEmail}</span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { PageNavigationMenu, CategorySubNav } from "./NavigationMenu";
import { MobileNav } from "./MobileNav";
import { SearchModal } from "./SearchModal";
import { CartDrawer } from "./CartDrawer";
import { UserMenu } from "./UserMenu";
import { AnnouncementBar } from "./AnnouncementBar";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { Search, Heart, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { summary, openCart } = useCart();
  const { itemCount: wishlistCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />

      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300 border-b bg-white shadow-sm border-border",
          isScrolled ? "py-0" : "py-0"
        )}
      >
        {/* Main Header Row: Left Pages (Home, Shop, Customization, About, Contact) | Center Logo | Right Icons */}
        <div className="container mx-auto px-4 md:px-6 py-3 sm:py-3.5">
          <div className="flex items-center justify-between gap-4">
            {/* Left: Mobile Nav Drawer & Main Page Links (Home, Shop, Customization, About, Contact) */}
            <div className="flex items-center gap-2 xl:gap-3 flex-1 justify-start">
              <MobileNav />
              <PageNavigationMenu />
            </div>

            {/* Center: Prominent Brand Logo */}
            <div className="flex items-center justify-center text-center shrink-0">
              <BrandLogo size={isScrolled ? "sm" : "md"} />
            </div>

            {/* Right: Actions (Search, Wishlist, User, Shopping Bag) */}
            <div className="flex items-center gap-1 sm:gap-2 justify-end flex-1">
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search jewellery collection"
                className="p-2 text-onyx/80 hover:text-gold-600 transition-colors rounded-full hover:bg-gold-50/60"
                title="Search (⌘K)"
              >
                <Search className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </button>

              <Link
                href="/wishlist"
                aria-label="View saved wishlist"
                className="relative p-2 text-onyx/80 hover:text-gold-600 transition-colors rounded-full hover:bg-gold-50/60"
                title="Saved Wishlist"
              >
                <Heart className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[9px] font-bold text-white shadow-sm">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <UserMenu />

              <button
                onClick={openCart}
                aria-label="Open shopping bag"
                className="relative p-2 text-onyx/80 hover:text-gold-600 transition-colors focus:outline-none rounded-full hover:bg-gold-50/60"
                title="Shopping Bag"
              >
                <ShoppingBag className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                {summary.itemCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[9px] font-bold text-white shadow-sm animate-pulse">
                    {summary.itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sub-Header Categories Bar: Displayed Below the Main Header */}
        <CategorySubNav />
      </header>

      {/* Global Modals */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer />
    </>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pageNavItems, categoryNavItems } from "@/constants/navigation";
import { cn } from "@/lib/utils";

// Main Page Navigation Links (Home, Shop, Customization, About, Contact) - Left of Logo
export function PageNavigationMenu() {
  const pathname = usePathname();

  return (
    <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
      {pageNavItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.title}
            href={item.href}
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 rounded-md relative group whitespace-nowrap",
              isActive
                ? "text-gold-700 font-bold"
                : "text-onyx/80 hover:text-gold-600 hover:bg-gold-50/50"
            )}
          >
            <span>{item.title}</span>
            {item.badge && (
              <span className="text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-gold-100 text-gold-800 border border-gold-300">
                {item.badge}
              </span>
            )}
            {isActive && (
              <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-gold-600 rounded-full" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

// Categories Sub-Navigation Bar - Displayed Below the Main Header
export function CategorySubNav() {
  const pathname = usePathname();

  return (
    <div className="w-full bg-[#FAF8F5] border-t border-border py-2.5 px-4">
      <div className="container mx-auto flex items-center justify-center space-x-4 sm:space-x-6 md:space-x-8 overflow-x-auto scrollbar-none">
        {categoryNavItems.map((cat) => {
          const isActive = pathname === cat.href;

          return (
            <Link
              key={cat.title}
              href={cat.href}
              className={cn(
                "text-[11px] sm:text-xs font-serif font-medium tracking-wider uppercase transition-colors whitespace-nowrap relative py-0.5",
                isActive
                  ? "text-gold-700 font-semibold"
                  : "text-onyx/75 hover:text-gold-600"
              )}
            >
              <span>{cat.title}</span>
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-500 rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

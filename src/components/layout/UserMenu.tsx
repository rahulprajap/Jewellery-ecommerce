"use client";

import React from "react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/auth-context";
import { User, Package, Heart, LogOut, LogIn, Sparkles } from "lucide-react";

export function UserMenu() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="User account"
          className="relative p-2 text-onyx/80 hover:text-gold-600 transition-colors focus:outline-none"
        >
          <User className="h-5 w-5" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56 p-2 bg-white">
        {isAuthenticated && user ? (
          <>
            <DropdownMenuLabel className="font-normal py-2">
              <div className="flex flex-col space-y-1">
                <p className="text-xs font-semibold text-onyx">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {user.email}
                </p>
                {user.vipTier && (
                  <div className="flex items-center gap-1 mt-1 text-[10px] font-semibold text-gold-700 bg-gold-50 px-2 py-0.5 rounded-full border border-gold-200 w-fit">
                    <Sparkles className="h-3 w-3 text-gold-500" />
                    <span>{user.vipTier} Member</span>
                  </div>
                )}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/account/profile" className="flex items-center gap-2 cursor-pointer">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>My Profile</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/account/orders" className="flex items-center gap-2 cursor-pointer">
                <Package className="h-4 w-4 text-muted-foreground" />
                <span>My Orders</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/wishlist" className="flex items-center gap-2 cursor-pointer">
                <Heart className="h-4 w-4 text-muted-foreground" />
                <span>Saved Wishlist</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={logout}
              className="text-destructive focus:text-destructive flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuLabel className="font-serif text-sm">
              Welcome to Aurelia
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/login" className="flex items-center gap-2 font-medium text-gold-700 cursor-pointer">
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/register" className="flex items-center gap-2 cursor-pointer">
                <Sparkles className="h-4 w-4 text-muted-foreground" />
                <span>Create VIP Account</span>
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

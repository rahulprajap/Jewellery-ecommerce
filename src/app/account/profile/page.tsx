"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/auth-context";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { User, Package, Heart, Sparkles, MapPin } from "lucide-react";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || "Ananya");
  const [lastName, setLastName] = useState(user?.lastName || "Deshmukh");
  const [phone, setPhone] = useState(user?.phone || "+91 98200 54321");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ firstName, lastName, phone });
    toast.success("Profile updated successfully");
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
      <Breadcrumbs items={[{ label: "My Account" }, { label: "Profile" }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Account Nav Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl bg-white border border-border/80 shadow-sm text-center space-y-4">
            <div className="relative mx-auto w-20 h-20">
              <Avatar className="w-20 h-20 border-2 border-gold-300">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback>EV</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <h2 className="font-serif text-xl text-onyx">{user?.firstName} {user?.lastName}</h2>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
              <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-gold-100/70 border border-gold-300 text-gold-900 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="h-3 w-3 text-gold-600" />
                <span>{user?.vipTier} Tier</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-border/80 shadow-sm space-y-1">
            <Link
              href="/account/profile"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-gold-50 text-gold-900 font-medium text-xs"
            >
              <User className="h-4 w-4" /> Personal Information
            </Link>
            <Link
              href="/account/orders"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-onyx hover:bg-cream-50 transition-colors text-xs"
            >
              <Package className="h-4 w-4" /> My Orders & Tracking
            </Link>
            <Link
              href="/wishlist"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-onyx hover:bg-cream-50 transition-colors text-xs"
            >
              <Heart className="h-4 w-4" /> Saved Wishlist
            </Link>
          </div>
        </div>

        {/* Profile Details Form */}
        <div className="lg:col-span-8 space-y-6">
          <form onSubmit={handleSave} className="p-6 md:p-8 rounded-2xl bg-white border border-border/80 shadow-sm space-y-6">
            <div className="pb-4 border-b border-border">
              <h1 className="font-serif text-2xl text-onyx">Personal Profile</h1>
              <p className="text-xs text-muted-foreground">Manage your client profile and concierge contact details.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="pf-fn">First Name</Label>
                <Input
                  id="pf-fn"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="pf-ln">Last Name</Label>
                <Input
                  id="pf-ln"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="pf-email">Email Address</Label>
              <Input id="pf-email" value={user?.email || ""} disabled className="bg-muted/40 cursor-not-allowed" />
            </div>

            <div className="space-y-1">
              <Label htmlFor="pf-phone">VIP Phone Number</Label>
              <Input
                id="pf-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="pt-2">
              <Button type="submit" variant="gold">
                Save Changes
              </Button>
            </div>
          </form>

          {/* Saved Addresses */}
          <div className="p-6 md:p-8 rounded-2xl bg-white border border-border/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h3 className="font-serif text-lg text-onyx flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-600" />
                <span>Primary Insured Delivery Address</span>
              </h3>
              <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">Default</span>
            </div>
            <div className="text-xs text-muted-foreground space-y-1 leading-relaxed">
              <p className="font-semibold text-onyx">Ananya Deshmukh</p>
              <p>Flat 1402, Sea Green Towers, Pali Hill, Near Nargis Dutt Road</p>
              <p>Mumbai, Maharashtra 400050, India</p>
              <p>Phone: +91 98200 54321</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

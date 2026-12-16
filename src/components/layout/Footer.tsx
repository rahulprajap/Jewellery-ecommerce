import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/config/site";
import { ShieldCheck, Award, Lock, Sparkles, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#FAF8F5] border-t border-border text-onyx/80">
      {/* 1. Main Footer Grid */}
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand & Flagship Concierge Info (Col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="md" className="items-start text-left" />
            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              Handcrafted in 24k, 22k, 18k solid gold and 999 fine silver with 100% BIS Hallmarking, certified natural diamonds, and real-time transparent bullion valuation.
            </p>
            <div className="space-y-2 text-xs text-muted-foreground pt-1">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-gold-600 shrink-0" />
                <span>Flagship Salons: Mumbai & Delhi</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold-600 shrink-0" />
                <span>{siteConfig.contact.phone} (10 AM - 8 PM IST)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold-600 shrink-0" />
                <span>{siteConfig.contact.conciergeEmail}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Jewellery Collections (Col 5-6) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-onyx">
              Collections
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/categories/high-jewellery" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  High Jewellery
                </Link>
              </li>
              <li>
                <Link href="/categories/rings" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Rings & Solitaires
                </Link>
              </li>
              <li>
                <Link href="/categories/necklaces" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Necklaces & Chokers
                </Link>
              </li>
              <li>
                <Link href="/categories/earrings" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Fine Earrings
                </Link>
              </li>
              <li>
                <Link href="/categories/bracelets" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Bangles & Bracelets
                </Link>
              </li>
              <li>
                <Link href="/customizer" className="text-gold-700 hover:text-gold-800 font-semibold transition-colors">
                  Live Customizer Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Atelier & Experience (Col 7-8) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-onyx">
              Atelier & Care
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Our Heritage & Master Karigars
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Book Salon Appointment
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  VIP Client Concierge
                </Link>
              </li>
              <li>
                <Link href="/account/orders" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Track Insured Order
                </Link>
              </li>
              <li>
                <Link href="/about#care" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Gold & Diamond Care Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Transparent Policies (Col 9-12) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-onyx">
              Policies & Guarantees
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/policies#bis-hallmarking" className="text-muted-foreground hover:text-gold-700 transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                  <span>100% BIS Hallmarking Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/policies#lifetime-exchange" className="text-muted-foreground hover:text-gold-700 transition-colors flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                  <span>Lifetime Exchange & Buyback</span>
                </Link>
              </li>
              <li>
                <Link href="/policies#returns-refunds" className="text-muted-foreground hover:text-gold-700 transition-colors flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                  <span>15-Day Return & Refund Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/policies#shipping-delivery" className="text-muted-foreground hover:text-gold-700 transition-colors flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                  <span>Insured Armored Delivery</span>
                </Link>
              </li>
              <li>
                <Link href="/policies#privacy-security" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Privacy & Data Protection
                </Link>
              </li>
              <li>
                <Link href="/policies#terms-of-service" className="text-muted-foreground hover:text-gold-700 transition-colors">
                  Terms of Service & Bullion Pricing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 2. Simplified Trust Assurance Bar */}
        <div className="mt-10 pt-6 border-t border-border/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-onyx">
            <ShieldCheck className="h-4 w-4 text-gold-600" />
            <span>100% BIS Hallmarked (HUID)</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-onyx">
            <Award className="h-4 w-4 text-gold-600" />
            <span>IGI & SGL Certified Diamonds</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-onyx">
            <Sparkles className="h-4 w-4 text-gold-600" />
            <span>100% Lifetime Exchange</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-onyx">
            <Lock className="h-4 w-4 text-gold-600" />
            <span>Pan-India Insured Armored Transit</span>
          </div>
        </div>

        {/* 3. Bottom Legal Bar */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} AURELIA Haute Joaillerie India Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <Link href="/policies#privacy-security" className="hover:text-gold-700 transition-colors">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link href="/policies#terms-of-service" className="hover:text-gold-700 transition-colors">
              Terms of Service
            </Link>
            <span>&bull;</span>
            <Link href="/policies#returns-refunds" className="hover:text-gold-700 transition-colors">
              Refund Policy
            </Link>
            <span>&bull;</span>
            <Link href="/policies#shipping-delivery" className="hover:text-gold-700 transition-colors">
              Shipping Policy
            </Link>
            <span>&bull;</span>
            <Link href="/policies#bis-hallmarking" className="hover:text-gold-700 transition-colors">
              BIS Hallmarking
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

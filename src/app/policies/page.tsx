import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Lock, RefreshCw, Truck, Award, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Policies & Consumer Protections | Aurelia Haute Joaillerie",
  description:
    "Review Aurelia's transparent luxury jewellery policies including 15-Day Returns, Lifetime Exchange & Buyback, Pan-India Armored Shipping, and BIS Hallmarking Guarantees.",
};

const policies = [
  {
    id: "bis-hallmarking",
    icon: ShieldCheck,
    title: "100% BIS Hallmarking & Gold Purity Policy",
    summary: "Every gram of gold and silver adheres to strict Bureau of Indian Standards mandates.",
    content: [
      "All gold jewellery (24k, 22k, 18k, 14k) sold by Aurelia is 100% BIS Hallmarked with a unique 6-digit laser-engraved HUID (Hallmark Unique Identification).",
      "Customers can verify their piece's authenticity, assay center, purity, and jeweler registration directly via the official BIS Care mobile app.",
      "Silver creations are hallmarked at 999 (Fine Silver), 925 (Sterling Silver), 900 (Coin Silver), or 800 standards with official assay stamps.",
    ],
  },
  {
    id: "lifetime-exchange",
    icon: RefreshCw,
    title: "Lifetime Exchange & Buyback Policy",
    summary: "Complete transparency and store-wide liquidity for your precious heirlooms.",
    content: [
      "Lifetime Exchange: Receive 100% of the prevailing live market rate of gold/silver (based on prevailing Zerodha / MCX spot rates) + 90% of prevailing diamond value toward any new Aurelia purchase.",
      "Lifetime Buyback: Cash out at 97% of prevailing market gold/silver value and 85% of diamond value after standard assaying verification.",
      "Making charges, GST (3%), and custom personalized engraving fees are non-refundable during exchange or buyback.",
    ],
  },
  {
    id: "shipping-delivery",
    icon: Truck,
    title: "Insured Armored Delivery Policy",
    summary: "Tamper-evident, fully insured armored door-to-door transit across India.",
    content: [
      "Complimentary Pan-India Delivery on all orders. Shipments are transported exclusively via specialized armored logistics partners (Sequel Logistics & BVC Logistics).",
      "100% Transit Insurance: Your package is fully insured from our vault until the moment you sign for it.",
      "Secure Handover: Deliveries require recipient OTP authentication and government ID verification. Never accept a package with broken tamper-evident seals.",
    ],
  },
  {
    id: "returns-refunds",
    icon: Award,
    title: "15-Day Return & Refund Policy",
    summary: "Risk-free home trial with 100% money-back guarantee.",
    content: [
      "We offer a 15-Day No-Questions-Asked Return Policy from the date of package delivery for all catalog products in their original unworn condition with tags intact.",
      "Complimentary Armored Return Pickup: Our logistics team will collect the item from your doorstep in a tamper-proof security pouch.",
      "Refunds are processed to the original payment method (UPI, NetBanking, Credit/Debit Card) within 3-5 business days following physical quality assay verification.",
      "Note: Bespoke engraved or custom silhouette orders made in the Studio are eligible for lifetime exchange but exempt from full return refunds.",
    ],
  },
  {
    id: "privacy-security",
    icon: Lock,
    title: "Privacy & Data Protection Policy",
    summary: "Bank-grade 256-bit encryption and strict confidentiality.",
    content: [
      "We collect minimal personal information strictly to fulfill orders, provide customized bullion valuations, and dispatch insured deliveries.",
      "We never sell, rent, or trade your personal or financial data with third-party advertisers.",
      "Payment processing complies with RBI mandates and PCI-DSS Level 1 tokenized security protocols.",
    ],
  },
  {
    id: "terms-of-service",
    icon: FileText,
    title: "Terms of Service & Bullion Pricing",
    summary: "Clear terms on orders, customizer quotations, and bullion pricing synchronization.",
    content: [
      "Customizer prices are linked to real-time Zerodha / MCX spot rates and are locked for 15 minutes once added to your checkout session.",
      "Handcrafted Weight Variance: Because high jewellery is meticulously hand-forged by master artisans, finished metal weight may vary within ±0.05g. Any price variance is adjusted automatically.",
      "Orders over ₹2,00,000 require mandatory PAN card verification as mandated by the Government of India.",
    ],
  },
];

export default function PoliciesPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] py-12 md:py-20 text-onyx">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        {/* Breadcrumb & Header */}
        <div className="space-y-4 text-center mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold-700 font-medium transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Homepage</span>
          </Link>
          <h1 className="font-serif text-3xl md:text-5xl text-onyx tracking-tight">
            Policies & Consumer Protections
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Our commitments to purity, transparent pricing, insured security, and consumer trust across all Aurelia jewellery.
          </p>
        </div>

        {/* Quick Policy Index Links */}
        <div className="bg-white p-4 rounded-2xl border border-border/80 shadow-sm mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3 text-center sm:text-left">
            Quick Navigation:
          </p>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {policies.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="text-xs px-3 py-1.5 rounded-full bg-cream-50 hover:bg-gold-50 border border-border/60 hover:border-gold-300 text-onyx font-medium transition-colors"
              >
                {p.title.split(" Policy")[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Policy Detail Sections */}
        <div className="space-y-8">
          {policies.map((policy) => {
            const Icon = policy.icon;
            return (
              <article
                key={policy.id}
                id={policy.id}
                className="bg-white p-6 md:p-8 rounded-2xl border border-border shadow-sm space-y-4 scroll-mt-24"
              >
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-700 shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl md:text-2xl text-onyx font-normal">
                      {policy.title}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {policy.summary}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-border/60 text-xs md:text-sm text-onyx/80 leading-relaxed">
                  {policy.content.map((paragraph, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500 mt-2 shrink-0" />
                      <p>{paragraph}</p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Help & Concierge Box */}
        <div className="mt-12 p-6 rounded-2xl bg-onyx text-white text-center space-y-3">
          <h3 className="font-serif text-lg text-gold-300">
            Have Questions Regarding Our Policies?
          </h3>
          <p className="text-xs text-champagne-200 max-w-md mx-auto">
            Our luxury client concierge is available 7 days a week from 10:00 AM to 08:00 PM IST to assist you.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="px-4 py-2 rounded-lg bg-gold-500 hover:bg-gold-600 text-onyx text-xs font-semibold transition-colors"
            >
              Contact Concierge
            </Link>
            <Link
              href="/customizer"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors border border-white/20"
            >
              Customizer Live Rates
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

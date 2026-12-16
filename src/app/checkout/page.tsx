"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CartSummaryCard } from "@/components/cart/CartSummaryCard";
import { PaymentGatewayModal } from "@/components/checkout/PaymentGatewayModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatCurrency } from "@/lib/formatters";
import { toast } from "sonner";
import {
  Truck,
  CreditCard,
  Lock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  QrCode,
  Building2,
  ShieldCheck,
  Banknote,
  FileText,
  Printer,
} from "lucide-react";
import { cn } from "@/lib/utils";

const INDIAN_STATES = [
  "Maharashtra",
  "Delhi NCR",
  "Karnataka",
  "Gujarat",
  "Tamil Nadu",
  "Telangana",
  "Rajasthan",
  "West Bengal",
  "Uttar Pradesh",
  "Kerala",
  "Punjab",
  "Haryana",
  "Madhya Pradesh",
  "Andhra Pradesh",
  "Bihar",
  "Goa",
];

const TOP_BANKS = [
  { id: "HDFC Bank", name: "HDFC Bank", short: "HDFC" },
  { id: "ICICI Bank", name: "ICICI Bank", short: "ICICI" },
  { id: "State Bank of India", name: "State Bank of India", short: "SBI" },
  { id: "Axis Bank", name: "Axis Bank", short: "AXIS" },
  { id: "Kotak Mahindra Bank", name: "Kotak Mahindra", short: "KOTAK" },
  { id: "Punjab National Bank", name: "Punjab National Bank", short: "PNB" },
];

export default function CheckoutPage() {
  const { items, summary, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [orderData, setOrderData] = useState<{
    orderNumber: string;
    transactionId: string;
    huidCode: string;
    date: string;
    paymentMethod: string;
  } | null>(null);

  // Form states
  const [email, setEmail] = useState("ananya.deshmukh@example.in");
  const [firstName, setFirstName] = useState("Ananya");
  const [lastName, setLastName] = useState("Deshmukh");
  const [address, setAddress] = useState("Flat 1402, Sea Green Towers, Pali Hill");
  const [city, setCity] = useState("Mumbai");
  const [state, setState] = useState("Maharashtra");
  const [zip, setZip] = useState("400050");
  const [phone, setPhone] = useState("+91 98200 54321");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking" | "emi" | "cod">("upi");
  const [upiId, setUpiId] = useState("ananya@okhdfcbank");
  const [selectedBank, setSelectedBank] = useState("HDFC Bank");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");

  const handleInitiatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = async (paymentResult: { transactionId: string; method: string; date: string }) => {
    setIsPaymentModalOpen(false);
    const generatedOrderNo = `AUR-IN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const generatedHuid = `HUID${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: summary.total,
          method: paymentResult.method,
          customerDetails: { email, firstName, lastName, phone, city, state, zip },
          items,
        }),
      });
    } catch (err) {
      console.error("Order API logging:", err);
    }

    setOrderData({
      orderNumber: generatedOrderNo,
      transactionId: paymentResult.transactionId,
      huidCode: generatedHuid,
      date: paymentResult.date,
      paymentMethod: paymentResult.method,
    });
    setIsOrdered(true);
    clearCart();
    toast.success("Payment Received & Order Confirmed!", {
      description: `Order #${generatedOrderNo} has been forwarded to our Mumbai atelier.`,
    });
  };

  if (isOrdered && orderData) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-16 max-w-2xl text-center space-y-8 animate-fadeIn">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-300 shadow-sm mx-auto">
          <CheckCircle2 className="h-10 w-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-semibold tracking-[0.25em] text-gold-700 bg-gold-50 px-3.5 py-1 rounded-full border border-gold-200">
            Payment Authorized • 100% Insured Order
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-onyx font-normal pt-2">
            Thank You for Your Royal Patronage
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Your haute joaillerie creation has been secured. An itemized GST tax invoice and BIS Hallmarking certificate have been dispatched to <strong>{email}</strong>.
          </p>
        </div>

        {/* Official Atelier Certificate Card */}
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-gold-300 shadow-luxury text-left space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold-700 block">
                Atelier Order Reference
              </span>
              <span className="font-serif text-lg font-bold text-onyx">
                {orderData.orderNumber}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-muted-foreground block">
                BIS Hallmark Code
              </span>
              <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {orderData.huidCode}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-muted-foreground block">Transaction ID:</span>
              <span className="font-mono font-medium text-onyx text-[11px]">{orderData.transactionId}</span>
            </div>
            <div>
              <span className="text-muted-foreground block">Payment Mode:</span>
              <span className="font-semibold text-onyx">{orderData.paymentMethod}</span>
            </div>
            <div>
              <span className="text-muted-foreground block">Armored Delivery:</span>
              <span className="font-medium text-onyx">Sequel Logistics (OTP Delivery)</span>
            </div>
            <div>
              <span className="text-muted-foreground block">Destination:</span>
              <span className="font-medium text-onyx">{city}, {state} ({zip})</span>
            </div>
          </div>

          <div className="pt-3 border-t border-border/80 flex items-center justify-between text-xs text-emerald-800 bg-emerald-50/70 p-3 rounded-xl border border-emerald-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Full Armored Transit Insurance Included</span>
            </div>
            <span className="font-mono font-bold">₹0 Free</span>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Button asChild variant="gold-gradient" size="lg" className="w-full sm:w-auto text-xs font-semibold uppercase tracking-wider py-6 px-8 rounded-full shadow-gold">
            <Link href="/account/orders">View Order Tracking</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-xs font-semibold uppercase tracking-wider py-6 px-8 rounded-full border-border hover:bg-cream-50 text-onyx">
            <Link href="/shop">Continue Browsing</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-serif text-3xl text-onyx">Your Shopping Bag is Empty</h1>
        <p className="text-xs text-muted-foreground">Please add fine jewellery pieces to proceed with checkout.</p>
        <Button asChild variant="gold-gradient" className="rounded-full px-6">
          <Link href="/shop">Explore Collections</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
      <Breadcrumbs items={[{ label: "Shopping Bag", href: "/cart" }, { label: "Secure Checkout" }]} />

      {/* Payment Processing Modal */}
      <PaymentGatewayModal
        isOpen={isPaymentModalOpen}
        amount={summary.total}
        paymentMethod={paymentMethod}
        customerName={`${firstName} ${lastName}`}
        customerPhone={phone}
        upiId={upiId}
        selectedBank={selectedBank}
        cardLastFour="4242"
        onSuccess={handlePaymentSuccess}
        onClose={() => setIsPaymentModalOpen(false)}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Checkout Form Stage */}
        <div className="lg:col-span-8 space-y-6">
          <form onSubmit={handleInitiatePayment} className="space-y-6">
            {/* Step 1: Contact Information */}
            <div className="rounded-3xl border border-border bg-white p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <h2 className="font-serif text-lg font-medium text-onyx flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold-600" />
                  <span>1. Client Contact & Invoicing</span>
                </h2>
                <span className="text-xs text-gold-700 font-medium">Bespoke Patron</span>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="chk-email">Email Address (For BIS Hallmark Invoices & Certificates)</Label>
                  <Input
                    id="chk-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Shipping Destination */}
            <div className="rounded-3xl border border-border bg-white p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <h2 className="font-serif text-lg font-medium text-onyx flex items-center gap-2">
                  <Truck className="h-4 w-4 text-gold-600" />
                  <span>2. Insured Pan-India Destination</span>
                </h2>
                <span className="text-[11px] text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Sequel / BVC Armored Courier
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="chk-fn">First Name</Label>
                  <Input
                    id="chk-fn"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="chk-ln">Last Name</Label>
                  <Input
                    id="chk-ln"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="bg-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="chk-addr">Flat / Apartment / Villa & Street (No P.O. Boxes)</Label>
                <Input
                  id="chk-addr"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="chk-city">City</Label>
                  <Input
                    id="chk-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="chk-state">State</Label>
                  <select
                    id="chk-state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    aria-label="Select state for shipping"
                    className="w-full h-10 px-3 rounded-md border border-input bg-white text-sm focus:outline-none focus:ring-1 focus:ring-gold-500"
                    required
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="chk-zip">6-Digit PIN Code</Label>
                  <Input
                    id="chk-zip"
                    value={zip}
                    maxLength={6}
                    pattern="[0-9]{6}"
                    onChange={(e) => setZip(e.target.value)}
                    required
                    className="bg-white font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="chk-phone">Mobile Number (For Courier OTP Handover)</Label>
                <Input
                  id="chk-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="bg-white font-mono"
                />
              </div>
            </div>

            {/* Step 3: Payment Integration Methods */}
            <div className="rounded-3xl border border-border bg-white p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <h2 className="font-serif text-lg font-medium text-onyx flex items-center gap-2">
                  <Lock className="h-4 w-4 text-gold-600" />
                  <span>3. Payment Integration (256-Bit Encrypted)</span>
                </h2>
                <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>PCI-DSS Compliant</span>
                </div>
              </div>

              <RadioGroup
                value={paymentMethod}
                onValueChange={(val) => setPaymentMethod(val as any)}
                className="space-y-3"
              >
                {/* 1. UPI */}
                <label className={cn(
                  "flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all",
                  paymentMethod === "upi" ? "border-gold-500 bg-gold-50/60 ring-1 ring-gold-500 shadow-sm" : "border-border bg-white hover:bg-cream-50"
                )}>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="upi" id="pm-upi" />
                    <div>
                      <p className="text-xs font-semibold text-onyx">UPI Instant Payment (Google Pay, PhonePe, Paytm, Cred)</p>
                      <p className="text-[11px] text-muted-foreground">Direct bank transfer via dynamic QR or UPI VPA</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">FASTEST</span>
                    <QrCode className="h-5 w-5 text-gold-600" />
                  </div>
                </label>

                {paymentMethod === "upi" && (
                  <div className="p-4 rounded-2xl bg-cream-50 border border-gold-200 space-y-3 text-xs animate-fadeIn">
                    <Label htmlFor="upi-vpa">Enter your UPI ID / VPA</Label>
                    <Input
                      id="upi-vpa"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okhdfcbank"
                      className="bg-white text-xs font-mono"
                      required
                    />
                  </div>
                )}

                {/* 2. Cards */}
                <label className={cn(
                  "flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all",
                  paymentMethod === "card" ? "border-gold-500 bg-gold-50/60 ring-1 ring-gold-500 shadow-sm" : "border-border bg-white hover:bg-cream-50"
                )}>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="card" id="pm-card" />
                    <div>
                      <p className="text-xs font-semibold text-onyx">Credit / Debit Card (RuPay, Visa, MasterCard, Amex)</p>
                      <p className="text-[11px] text-muted-foreground">3D-Secure OTP verification from RBI certified gateway</p>
                    </div>
                  </div>
                  <CreditCard className="h-5 w-5 text-gold-600" />
                </label>

                {paymentMethod === "card" && (
                  <div className="space-y-3 p-4 rounded-2xl bg-cream-50 border border-gold-200 animate-fadeIn">
                    <div className="space-y-1">
                      <Label htmlFor="cc-num">Card Number</Label>
                      <Input
                        id="cc-num"
                        placeholder="4242 •••• •••• 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        required
                        className="bg-white font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="cc-exp">Expiry (MM/YY)</Label>
                        <Input id="cc-exp" placeholder="08/28" defaultValue="08/28" required className="bg-white font-mono" />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="cc-cvv">CVV</Label>
                        <Input id="cc-cvv" placeholder="•••" defaultValue="829" required className="bg-white font-mono" />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Net Banking */}
                <label className={cn(
                  "flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all",
                  paymentMethod === "netbanking" ? "border-gold-500 bg-gold-50/60 ring-1 ring-gold-500 shadow-sm" : "border-border bg-white hover:bg-cream-50"
                )}>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="netbanking" id="pm-nb" />
                    <div>
                      <p className="text-xs font-semibold text-onyx">Net Banking (All Indian Scheduled Banks)</p>
                      <p className="text-[11px] text-muted-foreground">HDFC, ICICI, SBI, Axis, Kotak & 50+ Banks</p>
                    </div>
                  </div>
                  <Building2 className="h-5 w-5 text-gold-600" />
                </label>

                {paymentMethod === "netbanking" && (
                  <div className="p-4 rounded-2xl bg-cream-50 border border-gold-200 space-y-2 animate-fadeIn">
                    <Label>Select Preferred Bank</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {TOP_BANKS.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setSelectedBank(b.id)}
                          className={cn(
                            "p-2 rounded-xl border text-xs font-semibold transition-all",
                            selectedBank === b.id
                              ? "bg-gold-100 border-gold-500 text-gold-900 shadow-sm"
                              : "bg-white border-border hover:bg-cream-100 text-onyx"
                          )}
                        >
                          {b.short}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. No-Cost EMI */}
                <label className={cn(
                  "flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all",
                  paymentMethod === "emi" ? "border-gold-500 bg-gold-50/60 ring-1 ring-gold-500 shadow-sm" : "border-border bg-white hover:bg-cream-50"
                )}>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="emi" id="pm-emi" />
                    <div>
                      <p className="text-xs font-semibold text-onyx">No-Cost Jewellery EMI (3, 6, 12 Months)</p>
                      <p className="text-[11px] text-muted-foreground">0% Interest monthly installments via leading Indian banks</p>
                    </div>
                  </div>
                  <Banknote className="h-5 w-5 text-gold-600" />
                </label>
              </RadioGroup>

              {/* Submit Button */}
              <div className="pt-4 border-t border-border">
                <Button
                  type="submit"
                  variant="gold-gradient"
                  size="lg"
                  className="w-full font-semibold uppercase tracking-wider text-xs shadow-gold group py-6 rounded-full"
                >
                  <Lock className="h-4 w-4 mr-2" />
                  <span>Proceed to Payment ({formatCurrency(summary.total)})</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary on Right */}
        <div className="lg:col-span-4 sticky top-24">
          <CartSummaryCard summary={summary} isCheckoutPage={true} />
        </div>
      </div>
    </div>
  );
}

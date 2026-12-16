"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ShieldCheck,
  Lock,
  QrCode,
  CreditCard,
  Building2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Smartphone,
  ArrowRight,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/formatters";

interface PaymentGatewayModalProps {
  isOpen: boolean;
  amount: number;
  paymentMethod: "upi" | "card" | "netbanking" | "emi" | "cod";
  customerName: string;
  customerPhone: string;
  upiId?: string;
  selectedBank?: string;
  cardLastFour?: string;
  onSuccess: (paymentData: { transactionId: string; method: string; date: string }) => void;
  onClose: () => void;
}

export function PaymentGatewayModal({
  isOpen,
  amount,
  paymentMethod,
  customerName,
  customerPhone,
  upiId = "client@okhdfcbank",
  selectedBank = "HDFC Bank",
  cardLastFour = "4242",
  onSuccess,
  onClose,
}: PaymentGatewayModalProps) {
  const [step, setStep] = useState<"auth" | "processing" | "success" | "error">("auth");
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(299); // 5 minutes timer
  const [isAutoFilled, setIsAutoFilled] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (!isOpen || step !== "auth") return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, step]);

  if (!isOpen) return null;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSimulatePayment = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      setTimeout(() => {
        onSuccess({
          transactionId: `TXN_AUR_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`,
          method: paymentMethod.toUpperCase(),
          date: new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
        });
      }, 1500);
    }, 2000);
  };

  const handleAutoFillOtp = () => {
    setOtp("849201");
    setIsAutoFilled(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gold-300 overflow-hidden text-onyx">
        {/* Top Security Banner */}
        <div className="bg-onyx text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-gold-400" />
            <span className="font-serif text-sm font-semibold tracking-wider">
              AURELIA Secure Payment Gateway
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
            <ShieldCheck className="h-3 w-3" />
            <span>256-Bit SSL</span>
          </div>
        </div>

        {/* Amount to Pay Header */}
        <div className="p-6 pb-4 bg-cream-50/70 border-b border-border text-center space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Total Payable Amount
          </span>
          <h2 className="font-serif text-3xl font-bold text-onyx">
            {formatCurrency(amount)}
          </h2>
          <p className="text-[11px] text-muted-foreground">
            Includes 100% Insured Armored Delivery & 3% GST
          </p>
        </div>

        {/* Content based on Payment Step */}
        <div className="p-6 space-y-6">
          {/* STEP 1: AUTHENTICATION */}
          {step === "auth" && (
            <div className="space-y-5">
              {/* UPI MODE */}
              {paymentMethod === "upi" && (
                <div className="space-y-4 text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 text-gold-900 text-xs font-semibold">
                    <QrCode className="h-3.5 w-3.5 text-gold-700" />
                    <span>Scan QR or Approve Notification</span>
                  </div>

                  {/* QR Code Container */}
                  <div className="relative mx-auto w-44 h-44 p-3 bg-white rounded-2xl border-2 border-gold-300 shadow-inner flex flex-col items-center justify-center">
                    <div className="w-full h-full bg-gradient-to-br from-onyx via-slate-900 to-onyx rounded-xl flex flex-col items-center justify-center text-white p-2 relative overflow-hidden">
                      <QrCode className="h-28 w-28 text-white stroke-[1.2]" />
                      <div className="absolute inset-0 bg-gold-400/10 pointer-events-none" />
                    </div>
                  </div>

                  {/* Countdown Timer */}
                  <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground font-mono">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin text-gold-600" />
                    <span>QR expires in: <strong className="text-onyx">{formatTimer(timeLeft)}</strong></span>
                  </div>

                  <div className="p-3 rounded-xl bg-gold-50/80 border border-gold-200 text-left text-xs space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground">UPI Collect Request:</span>
                      <span className="font-mono font-bold text-onyx">{upiId}</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Open Google Pay, PhonePe, Paytm or BHIM on your device to authorize the transaction.
                    </p>
                  </div>
                </div>
              )}

              {/* CARD 3D SECURE OTP MODE */}
              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-cream-50 border border-border">
                    <div className="flex items-center gap-2.5">
                      <CreditCard className="h-5 w-5 text-gold-600" />
                      <div>
                        <span className="text-xs font-semibold text-onyx block">
                          Card Ending in •••• {cardLastFour}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          RuPay / Visa 3D Secure Protection
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold font-mono text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      OTP SENT
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-medium text-onyx">
                        Enter 6-Digit Bank OTP
                      </label>
                      <button
                        type="button"
                        onClick={handleAutoFillOtp}
                        className="text-[11px] font-semibold text-gold-700 hover:text-gold-900 underline"
                      >
                        Auto-Fill Test OTP
                      </button>
                    </div>

                    <Input
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      className="text-center font-mono text-lg tracking-widest bg-white h-12"
                    />

                    <p className="text-[10px] text-muted-foreground">
                      OTP sent to registered mobile ending with {customerPhone.slice(-4) || "4321"}. Valid for 5 minutes.
                    </p>
                  </div>
                </div>
              )}

              {/* NET BANKING MODE */}
              {paymentMethod === "netbanking" && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-cream-50 border border-border flex items-center gap-3">
                    <Building2 className="h-5 w-5 text-gold-600" />
                    <div>
                      <span className="text-xs font-semibold text-onyx block">
                        {selectedBank} Net Banking
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Direct Secure Gateway Redirection
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-gold-50/70 border border-gold-200 text-xs space-y-1">
                    <p className="font-medium text-onyx">Bank Authentication Notice</p>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                      You will be authenticated through {selectedBank}&apos;s encrypted corporate banking portal. Ensure your token or mobile OTP is accessible.
                    </p>
                  </div>
                </div>
              )}

              {/* EMI MODE */}
              {paymentMethod === "emi" && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-cream-50 border border-border flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold text-onyx block">
                        No-Cost EMI (6 Months Plan)
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {selectedBank} Credit Card
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-onyx block">
                        {formatCurrency(Math.round(amount / 6))}/mo
                      </span>
                      <span className="text-[9px] text-emerald-700 font-semibold">0% Interest</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <Button
                  onClick={handleSimulatePayment}
                  variant="gold-gradient"
                  size="lg"
                  className="w-full text-xs font-semibold uppercase tracking-wider shadow-gold py-6"
                >
                  <Lock className="h-4 w-4 mr-2" />
                  <span>Authorize & Pay {formatCurrency(amount)}</span>
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="w-full text-xs text-muted-foreground hover:text-onyx"
                >
                  Cancel and Return to Cart
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: PROCESSING */}
          {step === "processing" && (
            <div className="py-8 text-center space-y-4">
              <div className="relative mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-gold-50 border-2 border-gold-300">
                <Loader2 className="h-8 w-8 text-gold-600 animate-spin" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-medium text-onyx">
                  Processing Payment...
                </h3>
                <p className="text-xs text-muted-foreground">
                  Connecting to RBI 3D-Secure Authentication Node. Please do not refresh.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: SUCCESS */}
          {step === "success" && (
            <div className="py-8 text-center space-y-4 animate-fadeIn">
              <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-emerald-100 text-emerald-600 border border-emerald-300">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                  Payment Authorized
                </span>
                <h3 className="font-serif text-xl font-semibold text-onyx">
                  {formatCurrency(amount)} Received
                </h3>
                <p className="text-xs text-muted-foreground">
                  Generating your BIS Hallmarked GST Tax Invoice...
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

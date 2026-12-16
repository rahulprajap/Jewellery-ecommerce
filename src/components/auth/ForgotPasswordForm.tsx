"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Sparkles, ArrowRight, Mail, ArrowLeft } from "lucide-react";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsLoading(false);
    setIsSubmitted(true);
    toast.success("Reset Link Dispatched", {
      description: "Check your email for secure account recovery instructions.",
    });
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-white border border-border/80 shadow-luxury space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200 mb-1">
          <Sparkles className="h-5 w-5" />
        </div>
        <h1 className="font-serif text-2xl md:text-3xl text-onyx">
          Reset Your Password
        </h1>
        <p className="text-xs text-muted-foreground">
          Enter your registered email and our concierge system will send a secure recovery link.
        </p>
      </div>

      {isSubmitted ? (
        <div className="space-y-4 text-center">
          <p className="text-xs text-emerald-800 bg-emerald-50 p-4 rounded-lg border border-emerald-200">
            A password reset link has been dispatched to <strong>{email}</strong>.
          </p>
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href="/login">Return to Sign In</Link>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="eleanor@example.com"
                className="pl-10 text-xs"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="gold-gradient"
            size="lg"
            disabled={isLoading}
            className="w-full font-semibold uppercase tracking-wider text-xs shadow-gold group"
          >
            <span>{isLoading ? "Sending Link..." : "Send Reset Link"}</span>
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </form>
      )}

      <div className="pt-4 border-t border-border text-center">
        <Link
          href="/login"
          className="text-xs text-muted-foreground hover:text-onyx inline-flex items-center gap-1"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
        </Link>
      </div>
    </div>
  );
}

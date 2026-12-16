"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Sparkles, ArrowRight, Lock, Mail } from "lucide-react";

export function LoginForm() {
  const [email, setEmail] = useState("eleanor.vance@example.com");
  const [password, setPassword] = useState("••••••••");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    await login(email, password);
    setIsLoading(false);
    toast.success("Welcome back to Aurelia", {
      description: "Signed in to your High Atelier account.",
    });
    router.push("/account/profile");
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-white border border-border/80 shadow-luxury space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-50 text-gold-600 border border-gold-200 mb-1">
          <Sparkles className="h-5 w-5" />
        </div>
        <h1 className="font-serif text-2xl md:text-3xl text-onyx">
          Sign In to Your Atelier
        </h1>
        <p className="text-xs text-muted-foreground">
          Access your bespoke orders, saved wishlists, and private salon appointments.
        </p>
      </div>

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
              className="pl-10"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link
              href="/forgot-password"
              className="text-xs text-gold-700 hover:text-gold-900 transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10"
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
          <span>{isLoading ? "Authenticating..." : "Sign In"}</span>
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </form>

      <div className="pt-4 border-t border-border text-center text-xs text-muted-foreground">
        <span>New to Aurelia Fine Jewellery? </span>
        <Link
          href="/register"
          className="font-semibold text-gold-700 hover:underline"
        >
          Create an Account
        </Link>
      </div>
    </div>
  );
}

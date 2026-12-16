"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  className?: string;
  variant?: "inline" | "stacked";
}

export function NewsletterForm({ className, variant = "inline" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsLoading(false);
    setIsSubmitted(true);
    toast.success("Welcome to the Aurelia Circle", {
      description: "You will now receive private atelier invitations and preview access.",
    });
  };

  if (isSubmitted) {
    return (
      <div className={cn("flex items-center gap-2 text-sm text-emerald-800 bg-emerald-50 px-4 py-3 rounded-md border border-emerald-200", className)}>
        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
        <span>Thank you for joining our private circle. Check your inbox for your welcome gift.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        variant === "inline"
          ? "flex flex-col sm:flex-row gap-2 max-w-md w-full"
          : "flex flex-col gap-3 w-full",
        className
      )}
    >
      <Input
        type="email"
        placeholder="Enter your email address..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="bg-white/80 border-border focus:bg-white"
      />
      <Button
        type="submit"
        variant="gold"
        disabled={isLoading}
        className="shrink-0 group"
      >
        <span>{isLoading ? "Subscribing..." : "Join Private Circle"}</span>
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </form>
  );
}

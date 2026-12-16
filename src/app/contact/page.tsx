"use client";

import React, { useState } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/config/site";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Bespoke Atelier Commission");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsLoading(false);
    setIsSubmitted(true);
    toast.success("Concierge Request Received", {
      description: "Our senior jewellery consultant will respond within 2 business hours.",
    });
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-12">
      <Breadcrumbs items={[{ label: "Client Concierge & Boutiques" }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
          VIP Consultation
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-onyx">
          Client Concierge & Salons
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          Book a private appointment at our Bandra West flagship salon in Mumbai, Mehrauli bridal atelier in New Delhi, or consult directly via WhatsApp with our senior jewellery stylists.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Information & Boutiques */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-border/80 bg-white p-6 md:p-8 shadow-sm space-y-6">
            <h2 className="font-serif text-xl text-onyx">Flagship Salons & Ateliers</h2>

            <div className="space-y-4 text-xs text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-onyx">Mumbai Flagship Salon</p>
                  <p>{siteConfig.contact.flagshipAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-onyx">New Delhi Bridal Suite</p>
                  <p>The Colonnade, One Style Mile, Mehrauli, New Delhi 110030</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-onyx">Private Concierge Line</p>
                  <p>{siteConfig.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-onyx">Direct Atelier Email</p>
                  <p>{siteConfig.contact.conciergeEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-onyx">Salon Hours</p>
                  <p>{siteConfig.contact.vipHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact / Commission Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-border/80 bg-white p-6 md:p-8 shadow-sm space-y-6">
            <div className="pb-4 border-b border-border">
              <h2 className="font-serif text-2xl text-onyx">Request a VIP Consultation</h2>
              <p className="text-xs text-muted-foreground">
                Inquire about custom engagement designs, diamond sourcing, or schedule a salon visit.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 text-center space-y-3 bg-emerald-50 rounded-xl border border-emerald-200">
                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-xl text-onyx">Request Dispatched</h3>
                <p className="text-xs text-emerald-900">
                  Thank you, <strong>{name}</strong>. A dedicated private client advisor has received your request and will contact you promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="c-name">Your Full Name</Label>
                    <Input
                      id="c-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Eleanor Vance"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-email">Email Address</Label>
                    <Input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="eleanor@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="c-subj">Inquiry Topic</Label>
                  <Input
                    id="c-subj"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="c-msg">Message & Specific Requirements</Label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the diamond cut, carat weight, or private salon date you prefer..."
                    className="w-full rounded-md border border-input bg-background/50 p-3 text-xs focus:ring-1 focus:ring-gold-500 focus:outline-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="gold-gradient"
                  size="lg"
                  disabled={isLoading}
                  className="w-full font-semibold uppercase tracking-wider text-xs shadow-gold group h-11"
                >
                  <span>{isLoading ? "Transmitting..." : "Send Concierge Request"}</span>
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

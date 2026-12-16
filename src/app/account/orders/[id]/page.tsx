import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { OrderService } from "@/services/order.service";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, CreditCard } from "lucide-react";

interface OrderDetailPageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: OrderDetailPageProps) {
  const order = await OrderService.getOrderById(params.id);
  if (!order) return { title: "Order Not Found" };
  return { title: `Order ${order.orderNumber}` };
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const order = await OrderService.getOrderById(params.id);

  if (!order) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
      <Breadcrumbs
        items={[
          { label: "My Account", href: "/account/profile" },
          { label: "My Orders", href: "/account/orders" },
          { label: order.orderNumber },
        ]}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-border/80">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
            Acquisition Record
          </span>
          <h1 className="font-serif text-3xl md:text-4xl text-onyx mt-1">
            Order #{order.orderNumber}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Placed on {formatDate(order.date)} • Dispatched from New York Atelier
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="gold" className="text-xs uppercase px-3 py-1">
            Status: {order.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Order Details & Items */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-border/80 bg-white p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="font-serif text-xl text-onyx pb-3 border-b border-border">
              Ordered Creations
            </h3>

            <div className="divide-y divide-border/60">
              {order.items.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4 first:pt-0">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden bg-cream-50 shrink-0 border border-border/80">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1">
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="font-serif text-base font-medium text-onyx hover:text-gold-700 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        Precious Metal: <span className="font-medium text-onyx">{item.variant.metalLabel}</span>
                        {item.selectedSize && ` • Size: ${item.selectedSize}`}
                      </p>
                      {item.engravingText && (
                        <p className="text-xs text-gold-700 italic">
                          Bespoke Engraving: &ldquo;{item.engravingText}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-base font-semibold text-onyx">
                      {formatCurrency(item.variant.price * item.quantity)}
                    </span>
                    <p className="text-[11px] text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Button asChild variant="outline" size="sm">
              <Link href="/account/orders" className="gap-2 text-xs">
                <ArrowLeft className="h-3.5 w-3.5" /> Back to All Orders
              </Link>
            </Button>
          </div>
        </div>

        {/* Shipping & Payment Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-border/80 bg-white p-6 shadow-sm space-y-4 text-xs">
            <h4 className="font-serif text-base text-onyx flex items-center gap-2 pb-2 border-b border-border">
              <MapPin className="h-4 w-4 text-gold-600" />
              <span>Insured Delivery Address</span>
            </h4>
            <div className="text-muted-foreground space-y-1">
              <p className="font-semibold text-onyx">{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
              <p>{order.shippingAddress.address1} {order.shippingAddress.address2}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country}</p>
              <p>Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-white p-6 shadow-sm space-y-4 text-xs">
            <h4 className="font-serif text-base text-onyx flex items-center gap-2 pb-2 border-b border-border">
              <CreditCard className="h-4 w-4 text-gold-600" />
              <span>Payment Details</span>
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Payment Method:</span>
                <span className="font-medium text-onyx">{order.paymentMethod}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Insured Shipping:</span>
                <span className="text-emerald-700 font-semibold">Complimentary</span>
              </div>
              <div className="pt-2 border-t border-border flex items-center justify-between text-sm font-semibold text-onyx">
                <span>Total Paid:</span>
                <span className="text-gold-700 font-serif text-lg">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { OrderService } from "@/services/order.service";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Truck, ArrowRight } from "lucide-react";

export const metadata = {
  title: "My Orders",
  description: "View and track your Aurelia fine jewellery orders.",
};

export default async function OrdersPage() {
  const orders = await OrderService.getOrders();

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-10 space-y-8">
      <Breadcrumbs items={[{ label: "My Account", href: "/account/profile" }, { label: "My Orders" }]} />

      <div className="py-6 border-b border-border/80">
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
          Atelier History
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-onyx mt-1">
          My Acquisitions & Orders
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          Track insured shipments, download GIA gem reports, and view past fine jewellery purchases.
        </p>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-2xl border border-border/80 bg-white p-6 md:p-8 shadow-sm space-y-6"
          >
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/70 text-xs">
              <div className="flex flex-wrap items-center gap-4 md:gap-6">
                <div>
                  <span className="text-muted-foreground block">Order Reference:</span>
                  <span className="font-semibold text-onyx">{order.orderNumber}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">Date Placed:</span>
                  <span className="font-medium text-onyx">{formatDate(order.date)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">Total Amount:</span>
                  <span className="font-semibold text-gold-700">{formatCurrency(order.total)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="gold" className="uppercase text-[10px]">
                  {order.status}
                </Badge>
              </div>
            </div>

            {/* Items list */}
            <div className="divide-y divide-border/50">
              {order.items.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4 first:pt-0">
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-cream-50 shrink-0 border border-border/60">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-serif text-sm font-medium text-onyx">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {item.variant.metalLabel} • Qty: {item.quantity}
                      </p>
                      {item.engravingText && (
                        <p className="text-[11px] text-gold-700 italic">
                          Engraved: &ldquo;{item.engravingText}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-semibold text-onyx">
                      {formatCurrency(item.variant.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tracking Footer */}
            <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Truck className="h-4 w-4 text-gold-600" />
                <span>
                  Tracking: <strong className="text-onyx">{order.trackingNumber}</strong> (Armored Express Courier)
                </span>
              </div>

              <Button asChild variant="luxury" size="sm">
                <Link href={`/account/orders/${order.id}`} className="gap-1.5 text-xs">
                  <span>View Full Order Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

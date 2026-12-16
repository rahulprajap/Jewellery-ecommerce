import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";

const instaImages = [
  {
    url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500&auto=format&fit=crop",
    tag: "#AureliaSolitaireBride",
  },
  {
    url: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=500&auto=format&fit=crop",
    tag: "#RoyalPolkiChoker",
  },
  {
    url: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=500&auto=format&fit=crop",
    tag: "#SouthSeaJhumkas",
  },
  {
    url: "https://images.unsplash.com/photo-1611591475102-53a83dcc1ca8?q=80&w=500&auto=format&fit=crop",
    tag: "#22kTempleKadas",
  },
  {
    url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500&auto=format&fit=crop",
    tag: "#AureliaVivah2026",
  },
];

export function InstagramShowcase() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-2 mb-10">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">
            <Instagram className="h-4 w-4" />
            <span>@AureliaJewelleryIndia</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-onyx">
            Styled by Aurelia Brides & Patrons
          </h2>
          <p className="text-xs md:text-sm text-muted-foreground">
            Tag #AureliaBrides on Instagram to be featured in our royal lookbook.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {instaImages.map((item, idx) => (
            <Link
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-cream-100 border border-border/60"
            >
              <Image
                src={item.url}
                alt="Aurelia fine jewellery styling moment"
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-3 text-center">
                <Instagram className="h-6 w-6 text-gold-300 mb-2" />
                <span className="text-xs font-medium tracking-wide">{item.tag}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

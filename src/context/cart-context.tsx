"use client";

import React, { createContext, useContext, useEffect, useState, useMemo } from "react";
import { Product, ProductVariant, CartItem, CartSummary } from "@/types";
import { siteConfig } from "@/config/site";
import { toast } from "sonner";

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, variant?: ProductVariant, quantity?: number, selectedSize?: string, engravingText?: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  summary: CartSummary;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "aurelia_jewellery_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load cart from storage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart to storage", e);
    }
  }, [items, isLoaded]);

  const addItem = (
    product: Product,
    variant?: ProductVariant,
    quantity: number = 1,
    selectedSize?: string,
    engravingText?: string
  ) => {
    const selectedVariant = variant || product.variants[0];
    const itemId = `${product.id}-${selectedVariant.id}${selectedSize ? `-${selectedSize}` : ""}`;

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.id === itemId);

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [
        ...prevItems,
        {
          id: itemId,
          product,
          variant: selectedVariant,
          quantity,
          selectedSize,
          engravingText,
        },
      ];
    });

    toast.success("Added to your Shopping Bag", {
      description: `${product.name} (${selectedVariant.name})`,
      action: {
        label: "View Bag",
        onClick: () => setIsCartOpen(true),
      },
    });

    setIsCartOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    toast.info("Item removed from Bag");
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const summary: CartSummary = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.variant.price * item.quantity,
      0
    );
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const freeShippingThreshold = siteConfig.freeShippingThreshold; // ₹5,000
    const shipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 250;
    const tax = Math.round(subtotal * 0.03); // 3% Indian GST
    const discount = 0;
    const total = subtotal + shipping - discount;
    const amountUntilFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

    return {
      subtotal,
      tax,
      shipping,
      discount,
      total,
      itemCount,
      freeShippingThreshold,
      amountUntilFreeShipping,
    };
  }, [items]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        summary,
        isCartOpen,
        setIsCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

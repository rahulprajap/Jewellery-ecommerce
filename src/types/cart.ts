import { Product, ProductVariant } from "./product";

export interface CartItem {
  id: string; // unique item id (productId + variantId)
  product: Product;
  variant: ProductVariant;
  quantity: number;
  selectedSize?: string;
  engravingText?: string;
}

export interface CartSummary {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  itemCount: number;
  freeShippingThreshold: number;
  amountUntilFreeShipping: number;
}

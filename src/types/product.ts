export type MetalType =
  | "18k-yellow-gold"
  | "18k-white-gold"
  | "18k-rose-gold"
  | "sterling-silver";

export type MetalPurity =
  | "24k"
  | "22k"
  | "18k"
  | "14k"
  | "ag999"
  | "ag925"
  | "ag900"
  | "ag800";

export type GemstoneType =
  | "diamond"
  | "sapphire"
  | "emerald"
  | "ruby"
  | "pearl"
  | "none";

export interface ProductVariant {
  id: string;
  name: string;
  metal: MetalType;
  metalLabel: string;
  purity?: MetalPurity;
  colorHex: string;
  carat?: number;
  size?: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  inStock: boolean;
  image?: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  story?: string;
  category: string;
  categorySlug: string;
  collection?: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  images: string[];
  variants: ProductVariant[];
  defaultMetal: MetalType;
  gemstone: GemstoneType;
  purity?: MetalPurity;
  purities?: MetalPurity[];
  specifications: ProductSpecification[];
  careInstructions?: string[];
  reviews?: ProductReview[];
  tags: string[];
}

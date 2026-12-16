import { MetalType, MetalPurity, GemstoneType, Product } from "./product";

export interface LiveBullionRates {
  lastUpdated: string;
  source?: string;
  gold24k: {
    pricePerGram: number;
    pricePer10g: number;
    change24h: number;
    high24h?: number;
    low24h?: number;
  }; // Au999 (24k Pure Gold - MCX Gold Benchmark)
  silver999: {
    pricePerGram: number;
    pricePerKg: number;
    change24h: number;
    high24h?: number;
    low24h?: number;
  }; // Ag999 (99.9% Fine Bullion Silver - MCX Silver Benchmark)
  gold22k: { pricePerGram: number; change24h: number }; // Au916 (91.6% of 24k)
  gold18k: { pricePerGram: number; change24h: number }; // Au750 (75.0% of 24k)
  gold14k: { pricePerGram: number; change24h: number }; // Au585 (58.5% of 24k)
  silver925: { pricePerGram: number; change24h: number }; // Ag925 (92.5% of 999)
  silver900: { pricePerGram: number; change24h: number }; // Ag900 (90.0% of 999)
  silver800: { pricePerGram: number; change24h: number }; // Ag800 (80.0% of 999)
}

export type WeightProfile = "delicate" | "classic" | "heavyweight";
export type SurfaceFinish = "high-polish" | "satin-matte" | "hand-hammered" | "florentine";
export type EngravingFont = "cursive" | "serif" | "modern";

export interface CustomizerState {
  baseProduct: Product;
  metal: MetalType;
  purity: MetalPurity;
  weightProfile: WeightProfile;
  size: number | string; // Ring size (4 - 12) or length/wrist in cm
  gemstone: GemstoneType;
  centerCarat: number; // e.g. 1.0, 1.5, 2.0, 2.5, 3.0
  diamondClarity: "FL-D" | "VVS1-F" | "VS1-G";
  engravingText: string;
  engravingFont: EngravingFont;
  surfaceFinish: SurfaceFinish;
}

export interface PriceBreakdown {
  estimatedGrossWeightGrams: number;
  estimatedNetGoldGrams: number;
  liveRatePerGram: number;
  rawMetalValue: number;
  gemstoneValue: number;
  artisanMakingCharge: number;
  makingPercentage: number;
  hallmarkingAndCertificationFee: number;
  engravingFee: number;
  gstAmount: number;
  gstPercentage: number;
  totalPrice: number;
}

import {
  LiveBullionRates,
  CustomizerState,
  PriceBreakdown,
  MetalPurity,
} from "@/types";

export function buildLiveBullionRates(
  gold24kPer10g: number = 161439.08,
  silver999PerKg: number = 243037.09,
  changeGold24k: number = -0.13,
  changeSilver999: number = -0.98,
  goldHigh: number = 162010.17,
  goldLow: number = 161250.7,
  silverHigh: number = 244170.0,
  silverLow: number = 242350.04
): LiveBullionRates {
  const gold24kPerGram = Number((gold24kPer10g / 10).toFixed(2));
  const silver999PerGram = Number((silver999PerKg / 1000).toFixed(2));

  return {
    lastUpdated: new Date().toISOString(),
    source: "Zerodha Fund House Live API (GOLD995 & SILVER)",
    gold24k: {
      pricePerGram: gold24kPerGram,
      pricePer10g: Number(gold24kPer10g.toFixed(2)),
      change24h: changeGold24k,
      high24h: Number(goldHigh.toFixed(2)),
      low24h: Number(goldLow.toFixed(2)),
    },
    silver999: {
      pricePerGram: silver999PerGram,
      pricePerKg: Number(silver999PerKg.toFixed(2)),
      change24h: changeSilver999,
      high24h: Number(silverHigh.toFixed(2)),
      low24h: Number(silverLow.toFixed(2)),
    },
    // Mathematically derived purities for transparent jewellery pricing
    gold22k: {
      pricePerGram: Number((gold24kPerGram * (22 / 24)).toFixed(2)),
      change24h: changeGold24k,
    },
    gold18k: {
      pricePerGram: Number((gold24kPerGram * (18 / 24)).toFixed(2)),
      change24h: changeGold24k,
    },
    gold14k: {
      pricePerGram: Number((gold24kPerGram * (14 / 24)).toFixed(2)),
      change24h: changeGold24k,
    },
    silver925: {
      pricePerGram: Number((silver999PerGram * 0.925).toFixed(2)),
      change24h: changeSilver999,
    },
    silver900: {
      pricePerGram: Number((silver999PerGram * 0.9).toFixed(2)),
      change24h: changeSilver999,
    },
    silver800: {
      pricePerGram: Number((silver999PerGram * 0.8).toFixed(2)),
      change24h: changeSilver999,
    },
  };
}

export const initialLiveBullionRates: LiveBullionRates = buildLiveBullionRates(
  161439.08,
  243037.09,
  -0.13,
  -0.98,
  162010.17,
  161250.7,
  244170.0,
  242350.04
);

export const metalPurityDensityMap: Record<MetalPurity, number> = {
  "24k": 1.25, // 19.3 g/cm3 vs 18k base
  "22k": 1.15, // 17.7 g/cm3
  "18k": 1.0, // 15.5 g/cm3 (baseline)
  "14k": 0.85, // 13.1 g/cm3
  ag999: 0.68, // 10.49 g/cm3
  ag925: 0.66, // 10.3 g/cm3
  ag900: 0.65, // 10.2 g/cm3
  ag800: 0.63, // 9.8 g/cm3
};

export const metalPurityRateKeyMap: Record<
  MetalPurity,
  keyof Omit<LiveBullionRates, "lastUpdated" | "source">
> = {
  "24k": "gold24k",
  "22k": "gold22k",
  "18k": "gold18k",
  "14k": "gold14k",
  ag999: "silver999",
  ag925: "silver925",
  ag900: "silver900",
  ag800: "silver800",
};

export function calculateCustomJewelleryPrice(
  state: CustomizerState,
  rates: LiveBullionRates = initialLiveBullionRates
): PriceBreakdown {
  const {
    baseProduct,
    purity,
    weightProfile,
    size,
    gemstone,
    centerCarat,
    diamondClarity,
    engravingText,
  } = state;

  // 1. Determine baseline metal weight in 18k gold (grams)
  let baseGrams = 6.0;
  const categorySlug = baseProduct.categorySlug?.toLowerCase() || "";

  if (categorySlug.includes("ring")) {
    baseGrams = 5.8;
  } else if (categorySlug.includes("necklace") || categorySlug.includes("haar") || categorySlug.includes("choker")) {
    baseGrams = baseProduct.name.toLowerCase().includes("tennis") ? 22.0 : 18.5;
  } else if (categorySlug.includes("bracelet") || categorySlug.includes("bangle") || categorySlug.includes("kada")) {
    baseGrams = 24.0;
  } else if (categorySlug.includes("earring") || categorySlug.includes("jhumka")) {
    baseGrams = 8.5;
  } else if (categorySlug.includes("high-jewellery") || categorySlug.includes("bridal") || categorySlug.includes("polki")) {
    baseGrams = 28.0;
  }

  // 2. Adjust for Weight Profile (delicate / classic / heavyweight)
  let profileMultiplier = 1.0;
  if (weightProfile === "delicate") profileMultiplier = 0.78;
  if (weightProfile === "heavyweight") profileMultiplier = 1.45;

  // 3. Adjust for Size (e.g. Ring size 8-24 Indian / US 4-12, default 6)
  let sizeMultiplier = 1.0;
  if (typeof size === "number") {
    sizeMultiplier = 1 + (size - 6) * 0.04;
  }

  // 4. Adjust for Alloy Density (24k is heavier than 18k; Platinum is 1.38x)
  const densityMultiplier = metalPurityDensityMap[purity] || 1.0;

  const estimatedNetGoldGrams = Number(
    (baseGrams * profileMultiplier * sizeMultiplier * densityMultiplier).toFixed(2)
  );

  // Gemstone weight contribution (1 carat = 0.2 grams)
  const stoneWeightGrams =
    gemstone !== "none" ? Number((centerCarat * 0.2).toFixed(2)) : 0;
  const estimatedGrossWeightGrams = Number(
    (estimatedNetGoldGrams + stoneWeightGrams).toFixed(2)
  );

  // 5. Raw Precious Metal Value based on Live Bullion Spot Rate
  const rateKey = metalPurityRateKeyMap[purity];
  const liveRatePerGram = rates[rateKey]?.pricePerGram || initialLiveBullionRates[rateKey].pricePerGram;
  const rawMetalValue = Math.round(estimatedNetGoldGrams * liveRatePerGram);

  // 6. Gemstone Value (in INR)
  let gemstoneValue = 0;
  if (gemstone === "diamond") {
    // Base per carat pricing curve in INR
    const caratBaseValue =
      centerCarat <= 1.0
        ? centerCarat * 115000
        : centerCarat <= 2.0
        ? centerCarat * 185000
        : centerCarat * 265000;

    let clarityMultiplier = 1.0;
    if (diamondClarity === "FL-D") clarityMultiplier = 1.4;
    if (diamondClarity === "VS1-G") clarityMultiplier = 0.8;

    gemstoneValue = Math.round(caratBaseValue * clarityMultiplier);
  } else if (gemstone === "emerald") {
    gemstoneValue = Math.round(centerCarat * 145000);
  } else if (gemstone === "sapphire") {
    gemstoneValue = Math.round(centerCarat * 110000);
  } else if (gemstone === "ruby") {
    gemstoneValue = Math.round(centerCarat * 135000);
  } else if (gemstone === "pearl") {
    gemstoneValue = 28000;
  }

  // 7. Master Goldsmith Making Charges (Value Addition / V.A. - 14% benchmark)
  const makingPercentage = 14;
  const artisanMakingCharge = Math.round(rawMetalValue * (makingPercentage / 100));

  // 8. BIS Hallmarking & Laser Engraving (in INR)
  const hallmarkingAndCertificationFee = 450; // BIS HUID & SGL/IGI certificate
  const engravingFee = engravingText.trim().length > 0 ? 500 : 0;

  // Subtotal before tax
  const subtotal =
    rawMetalValue +
    gemstoneValue +
    artisanMakingCharge +
    hallmarkingAndCertificationFee +
    engravingFee;

  // 9. Standard 3% Indian GST on Precious Jewellery
  const gstPercentage = 3;
  const gstAmount = Math.round(subtotal * (gstPercentage / 100));

  // 10. Total Indian Valuation (All inclusive)
  const totalPrice = subtotal + gstAmount;

  return {
    estimatedGrossWeightGrams,
    estimatedNetGoldGrams,
    liveRatePerGram,
    rawMetalValue,
    gemstoneValue,
    artisanMakingCharge,
    makingPercentage,
    hallmarkingAndCertificationFee,
    engravingFee,
    gstAmount,
    gstPercentage,
    totalPrice,
  };
}

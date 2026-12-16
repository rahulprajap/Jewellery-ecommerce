export interface Offer {
  id: string;
  badge: string;
  tag: string;
  title: string;
  headline: string;
  description: string;
  code: string;
  discountText: string;
  minSpend?: string;
  expiryDate: string; // ISO date or display string
  ctaText: string;
  ctaLink: string;
  image: string;
  featured?: boolean;
}

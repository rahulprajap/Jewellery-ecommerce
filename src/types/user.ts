import { ShippingAddress } from "./order";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  vipTier?: "Bronze" | "Silver" | "Gold" | "High Atelier";
  addresses: (ShippingAddress & { id: string; isDefault: boolean })[];
}

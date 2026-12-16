import { Order } from "@/types";
import { mockProducts } from "./products.mock";

export const mockOrders: Order[] = [
  {
    id: "ord-9821",
    orderNumber: "AUR-IN-2026-9821",
    date: "2026-08-15T14:30:00Z",
    status: "shipped",
    trackingNumber: "SEQL-MUM-90182491028",
    estimatedDelivery: "2026-08-26",
    shippingMethod: "Sequel Logistics Insured Armored Courier (OTP Required)",
    paymentMethod: "UPI (Google Pay - HDFC Bank)",
    subtotal: 385000,
    tax: 11550,
    shipping: 0,
    discount: 0,
    total: 396550,
    shippingAddress: {
      firstName: "Ananya",
      lastName: "Deshmukh",
      address1: "Flat 1402, Sea Green Towers, Pali Hill",
      address2: "Near Nargis Dutt Road",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400050",
      country: "India",
      phone: "+91 98200 54321",
    },
    items: [
      {
        id: "item-1",
        product: mockProducts[0],
        variant: mockProducts[0].variants[0],
        quantity: 1,
        selectedSize: "14",
        engravingText: "Shubh Vivah A&R",
      },
    ],
  },
];

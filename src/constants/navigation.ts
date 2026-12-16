export interface NavItem {
  title: string;
  href: string;
  badge?: string;
  description?: string;
  image?: string;
}

// Main page navigation displayed to the left of the logo
export const pageNavItems: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Shop",
    href: "/shop",
  },
  {
    title: "Customization",
    href: "/customizer",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

// Product categories displayed in the sub-navigation bar below the header
export const categoryNavItems: NavItem[] = [
  {
    title: "High Jewellery",
    href: "/categories/high-jewellery",
  },
  {
    title: "Rings & Solitaires",
    href: "/categories/rings",
  },
  {
    title: "Necklaces",
    href: "/categories/necklaces",
  },
  {
    title: "Earrings",
    href: "/categories/earrings",
  },
  {
    title: "Bracelets & Bangles",
    href: "/categories/bracelets",
  },
  {
    title: "All Designs",
    href: "/shop",
  },
];

export const mainNavItems = pageNavItems;

export const footerNavItems = {
  collections: [
    { title: "High Jewellery & Bridal Sets", href: "/categories/high-jewellery" },
    { title: "Solitaire & Engagement Rings", href: "/categories/rings" },
    { title: "Diamond Tennis & Choker Necklaces", href: "/categories/necklaces" },
    { title: "Fine Earrings & Drop Hoops", href: "/categories/earrings" },
    { title: "Solid Gold Bangles & Bracelets", href: "/categories/bracelets" },
    { title: "Custom Jewellery Studio (Live Rates)", href: "/customizer" },
    { title: "New Arrivals", href: "/shop?sort=newest" },
  ],
  services: [
    { title: "Live Gold Rate & Custom Studio", href: "/customizer" },
    { title: "Bespoke Bridal Salon Appointment", href: "/contact" },
    { title: "BIS Hallmark Purity Verification", href: "/about" },
    { title: "IGI / SGL Diamond Certification", href: "/about" },
    { title: "Lifetime Exchange & Buyback Policy", href: "/about" },
    { title: "Pan-India Insured Armored Delivery", href: "/contact" },
  ],
  about: [
    { title: "Royal Indian Atelier Heritage", href: "/about" },
    { title: "100% Conflict-Free Diamond Sourcing", href: "/about#sustainability" },
    { title: "Jaipur & Kolkata Master Karigars", href: "/about#craftsmanship" },
    { title: "Vogue & Harper's Bazaar Features", href: "/about#press" },
    { title: "Flagship Salons (Mumbai & Delhi)", href: "/contact#boutiques" },
  ],
  customerCare: [
    { title: "Indian Concierge (1800-266-0123)", href: "/contact" },
    { title: "WhatsApp Jewellery Stylist", href: "https://wa.me/919820012345" },
    { title: "Track Your Order (Sequel/BVC)", href: "/account/orders" },
    { title: "15-Day Exchange & Returns", href: "/contact#shipping" },
    { title: "Gold & Diamond Care Guide", href: "/about#care" },
    { title: "Purity & GST FAQ", href: "/contact#faq" },
  ],
};

import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { mockCategories } from "@/mock/categories.mock";
import { mockProducts } from "@/mock/products.mock";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages = [
    "",
    "/shop",
    "/categories",
    "/customizer",
    "/about",
    "/contact",
    "/wishlist",
    "/cart",
    "/login",
    "/register",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const categoryPages = mockCategories.map((cat) => ({
    url: `${baseUrl}/categories/${cat.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productPages = mockProducts.map((prod) => ({
    url: `${baseUrl}/product/${prod.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}

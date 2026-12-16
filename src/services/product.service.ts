import { Product, FilterState } from "@/types";
import { mockProducts } from "@/mock/products.mock";

export class ProductService {
  /**
   * Retrieves all products with optional filtering and sorting
   */
  static async getProducts(filters?: Partial<FilterState>): Promise<Product[]> {
    // Simulate async network latency
    await new Promise((resolve) => setTimeout(resolve, 60));

    let results = [...mockProducts];

    if (!filters) return results;

    if (filters.category) {
      results = results.filter(
        (p) => p.categorySlug.toLowerCase() === filters.category?.toLowerCase()
      );
    }

    if (filters.metals && filters.metals.length > 0) {
      results = results.filter((p) =>
        p.variants.some((v) => filters.metals!.includes(v.metal))
      );
    }

    if (filters.gemstones && filters.gemstones.length > 0) {
      results = results.filter((p) =>
        filters.gemstones!.includes(p.gemstone)
      );
    }

    if (filters.purities && filters.purities.length > 0) {
      results = results.filter((p) =>
        (p.purity && filters.purities!.includes(p.purity)) ||
        (p.purities && p.purities.some((pur) => filters.purities!.includes(pur))) ||
        p.variants.some((v) => v.purity && filters.purities!.includes(v.purity))
      );
    }

    if (filters.minRating !== undefined && filters.minRating > 0) {
      results = results.filter((p) => p.rating >= filters.minRating!);
    }

    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      results = results.filter((p) => p.price >= min && p.price <= max);
    }

    if (filters.inStockOnly) {
      results = results.filter((p) => p.inStock);
    }

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "price-asc":
          results.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          results.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          results.sort((a, b) => b.rating - a.rating);
          break;
        case "newest":
          results.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
          break;
        case "featured":
        default:
          results.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
          break;
      }
    }

    return results;
  }

  /**
   * Retrieves a product by slug
   */
  static async getProductBySlug(slug: string): Promise<Product | null> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    return mockProducts.find((p) => p.slug === slug) || null;
  }

  /**
   * Retrieves featured products for home showcase
   */
  static async getFeaturedProducts(limit: number = 4): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    return mockProducts.filter((p) => p.isFeatured).slice(0, limit);
  }

  /**
   * Retrieves best seller products
   */
  static async getBestsellers(limit: number = 4): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    return mockProducts.filter((p) => p.isBestseller).slice(0, limit);
  }

  /**
   * Retrieves related products for a given category/product
   */
  static async getRelatedProducts(
    categorySlug: string,
    currentProductId: string,
    limit: number = 4
  ): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    return mockProducts
      .filter((p) => p.categorySlug === categorySlug && p.id !== currentProductId)
      .slice(0, limit);
  }
}

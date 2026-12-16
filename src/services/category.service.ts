import { Category } from "@/types";
import { mockCategories } from "@/mock/categories.mock";

export class CategoryService {
  static async getCategories(): Promise<Category[]> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    return [...mockCategories].sort((a, b) => a.order - b.order);
  }

  static async getFeaturedCategories(): Promise<Category[]> {
    await new Promise((resolve) => setTimeout(resolve, 30));
    return mockCategories.filter((c) => c.featured);
  }

  static async getCategoryBySlug(slug: string): Promise<Category | null> {
    await new Promise((resolve) => setTimeout(resolve, 30));
    return mockCategories.find((c) => c.slug.toLowerCase() === slug.toLowerCase()) || null;
  }
}

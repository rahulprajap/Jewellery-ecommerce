import { Order } from "@/types";
import { mockOrders } from "@/mock/orders.mock";

export class OrderService {
  static async getOrders(): Promise<Order[]> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    return [...mockOrders];
  }

  static async getOrderById(id: string): Promise<Order | null> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    return (
      mockOrders.find(
        (o) => o.id === id || o.orderNumber.toLowerCase() === id.toLowerCase()
      ) || null
    );
  }
}

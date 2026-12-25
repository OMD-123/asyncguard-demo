// Producer: the API puts jobs in the queue.
import { Queue } from "bullmq";

interface OrderJob {
  orderId: string;
  /** In rupees. */
  amount: number;
}

const orders = new Queue<OrderJob>("orders", { connection: { host: "localhost", port: 6379 } });

export function createOrder(orderId: string, amount: number) {
  return orders.add("charge", { orderId, amount });
}

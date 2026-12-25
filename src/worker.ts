// Worker: takes jobs from the queue and does them.
import { Worker, type Job } from "bullmq";

interface OrderJob {
  orderId: string;
  /** In rupees. */
  amount: number;
}

async function charge(orderId: string, rupees: number) {
  console.log(`Order ${orderId}: charging Rs ${rupees}`);
}

new Worker<OrderJob>(
  "orders",
  async (job: Job<OrderJob>) => {
    await charge(job.data.orderId, job.data.amount);
  },
  { connection: { host: "localhost", port: 6379 } },
);

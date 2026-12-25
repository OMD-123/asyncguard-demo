// Worker: takes jobs from the queue and does them.
import { Worker, type Job } from "bullmq";

interface OrderJob {
  orderId: string;
  /** In paise. */
  amountInPaise: number;
}

async function charge(orderId: string, paise: number) {
  console.log(`Order ${orderId}: charging Rs ${paise / 100}`);
}

new Worker<OrderJob>(
  "orders",
  async (job: Job<OrderJob>) => {
    await charge(job.data.orderId, job.data.amountInPaise);
  },
  { connection: { host: "localhost", port: 6379 } },
);

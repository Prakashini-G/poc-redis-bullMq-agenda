import { Worker } from "bullmq";
import dotenv from "dotenv";
dotenv.config();

console.log("Starting BullMQ worker...");

const worker = new Worker(
  "emailQueue",
  async (job) => {
    console.log("Processing job data:", job.data);

    // Simulate job progress
    await job.updateProgress(10);
    await new Promise((r) => setTimeout(r, 500));

    await job.updateProgress(50);
    await new Promise((r) => setTimeout(r, 1000));

    await job.updateProgress(100);

    // Simulate success
    return { success: true, message: "Email sent successfully" };
  },
  {
    connection: {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
      maxRetriesPerRequest: null
    }
  }
);

// Job started
worker.on("active", (job) => {
  console.log(`🚀 Job started: ${job.id}`);
  console.log("USER MESSAGE: Your job is now being processed.");
});

// Progress updates
worker.on("progress", (job, progress) => {
  console.log(`Job ${job.id} progress: ${progress}%`);
});

// Job completed
worker.on("completed", (job, result) => {
  console.log(`Job completed: ${job.id}`, result);
  console.log("USER MESSAGE: Your job completed successfully.");
});

//  Job failed
worker.on("failed", (job, err) => {
  console.error(`Job failed: ${job?.id}`, err.message);
  console.log("USER MESSAGE: Sorry, your job failed.");
});

// Worker ready
worker.on("ready", () => {
  console.log("Worker connected to Redis and ready.");
});

// Worker error
worker.on("error", (err) => {
  console.error(" Worker error:", err);
});

// graceful shutdown
process.on("SIGINT", async () => {
  console.log("Shutting down worker...");
  await worker.close();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("Shutting down worker...");
  await worker.close();
  process.exit(0);
});

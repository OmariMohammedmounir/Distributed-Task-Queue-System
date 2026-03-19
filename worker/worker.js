import { Worker } from 'bullmq';
import IORedis from 'ioredis';

// ✅ Correct Redis options for BullMQ
const connection = new IORedis({
  host: 'redis', // Docker service name
  port: 6379,
  maxRetriesPerRequest: null, // MUST be null
});

const worker = new Worker(
  'my-queue', 
  async job => {
    console.log('Processing job:', job.data);
  },
  { connection }
);

worker.on('completed', job => {
  console.log(`Job ${job.id} completed`);
});

worker.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed: ${err.message}`);
});
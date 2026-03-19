import { Queue } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis({
  host: 'redis',
  port: 6379,
});

export const taskQueue = new Queue('tasks', {
  connection,
});
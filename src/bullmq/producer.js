import { Queue } from 'bullmq';
import dotenv from 'dotenv';
dotenv.config();

const queue = new Queue('emailQueue', {
  connection: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    maxRetriesPerRequest: null     // <-- FIX
  }
});

(async () => {
  await queue.add('sendEmail', { to: 'test@example.com' });
  console.log('Job added.');
})();

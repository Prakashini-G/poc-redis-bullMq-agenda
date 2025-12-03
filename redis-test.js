import Redis from "ioredis";
import dotenv from "dotenv";
dotenv.config();

const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  maxRetriesPerRequest: null,
});

redis.ping()
  .then(res => {
    console.log("Redis PING response:", res);
    process.exit(0);
  })
  .catch(err => {
    console.error("Redis Error:", err);
    process.exit(1);
  });

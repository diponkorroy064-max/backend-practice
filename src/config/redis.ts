import Redis from "ioredis";

const redisHost = process.env.REDIS_HOST || "127.0.0.1";
const redisPort = Number(process.env.REDIS_PORT || 6379);

export const redis = new Redis({
      host: redisHost,
      port: redisPort,
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
});

redis.on("connect", () => {
      console.log(`Redis connected at ${redisHost}:${redisPort}`);
});

redis.on("error", (err) => {
      console.error("Redis connection error:", err.message);
});

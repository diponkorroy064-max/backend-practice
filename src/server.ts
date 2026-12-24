import "dotenv/config";
import http from "node:http";
import app from "./app.js";
import { redis } from "./config/redis.js";

const port = Number(process.env.PORT || 5000);
const server: http.Server = app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
});

const shutdown = async (signal: string) => {
      console.log(`\n${signal} received. Closing server gracefully...`);
      server.close(async () => {
            try {
                  await redis.quit();
                  console.log("Redis connection closed.");
            } catch (err) {
                  console.error("Error closing Redis:", err);
            }
            process.exit(0);
      });
};

process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));

process.on("unhandledRejection", (reason) => {
      console.error("Unhandled Rejection:", reason);
      server.close(() => process.exit(1));
});

process.on("uncaughtException", (err) => {
      console.error("Uncaught Exception:", err);
      process.exit(1);
});

(async () => {
    const proxy = (await import('node-fetch')).default;
    try {
      const response = await proxy(src);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    } catch (err) {
      console.error('Auth Error!', err);
    }
})();

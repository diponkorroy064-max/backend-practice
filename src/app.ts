import cors from "cors";
import express, { Application, NextFunction, Request, Response } from "express";
import path from "node:path";
import { AppError } from "./errors/AppError.js";
import { globalErrorHandler } from "./errors/globalErrorHandler.js";

const app: Application = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

app.get("/health", (_req: Request, res: Response) => {
      res.status(200).json({
            success: true,
            message: "Server is healthy",
      });
});

// Not found handler
app.use((req: Request, _res: Response, next: NextFunction) => {
      next(new AppError(404, `Route not found: ${req.method} ${req.originalUrl}`));
});

// Global error handler (must be last)
app.use(globalErrorHandler);

export default app;

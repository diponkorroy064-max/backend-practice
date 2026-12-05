import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "./AppError.js";

interface PrismaLikeError {
      code?: string;
      meta?: Record<string, unknown>;
      message: string;
}

export const globalErrorHandler = (
      err: unknown,
      _req: Request,
      res: Response,
      _next: NextFunction
): void => {
      let statusCode = 500;
      let message = "Internal server error";
      let errorSources: unknown = undefined;

      if (err instanceof AppError) {
            statusCode = err.statusCode;
            message = err.message;
            errorSources = err.errorSources;
      } else if (err instanceof ZodError) {
            statusCode = 400;
            message = "Validation error";
            errorSources = err.issues.map((issue) => ({
                  path: issue.path.join("."),
                  message: issue.message,
            }));
      } else if (typeof err === "object" && err !== null && "code" in err) {
            const prismaErr = err as PrismaLikeError;
            if (prismaErr.code === "P2002") {
                  statusCode = 409;
                  message = "Duplicate field value violates unique constraint";
                  errorSources = prismaErr.meta;
            } else if (prismaErr.code === "P2025") {
                  statusCode = 404;
                  message = "Requested record not found";
                  errorSources = prismaErr.meta;
            }
      } else if (err instanceof Error) {
            message = err.message;
      }

      res.status(statusCode).json({
            success: false,
            message,
            ...(errorSources ? { errorSources } : {}),
            ...(process.env.NODE_ENV === "development" && err instanceof Error
                  ? { stack: err.stack }
                  : {}),
      });
};

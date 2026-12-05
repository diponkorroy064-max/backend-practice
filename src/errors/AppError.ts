export class AppError extends Error {
      public readonly statusCode: number;
      public readonly isOperational: boolean;
      public readonly errorSources?: unknown;

      constructor(
            statusCode: number,
            message: string,
            errorSources?: unknown,
            isOperational = true
      ) {
            super(message);
            this.statusCode = statusCode;
            this.isOperational = isOperational;
            this.errorSources = errorSources;
            Error.captureStackTrace(this, this.constructor);
      }
}

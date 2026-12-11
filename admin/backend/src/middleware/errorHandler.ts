import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { errorResponse } from '../utils/apiResponse.js';
import { logger } from '../utils/logger.js';
import { env } from '../config/env.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // Zod Validation Errors
  if (err instanceof ZodError) {
    const formattedErrors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    res.status(400).json(errorResponse('Validation failed.', formattedErrors));
    return;
  }

  // Known Error types with status codes
  if (typeof err === 'object' && err !== null && 'status' in err && typeof (err as any).status === 'number') {
    const status = (err as any).status;
    const message = (err as any).message || 'An error occurred.';
    res.status(status).json(errorResponse(message));
    return;
  }

  // Unhandled / Internal Server Error
  logger.error('Unhandled server error:', err);
  const message = env.isProduction
    ? 'Internal server error. Please try again later.'
    : err instanceof Error
      ? err.message
      : 'Internal server error.';

  res.status(500).json(errorResponse(message));
}

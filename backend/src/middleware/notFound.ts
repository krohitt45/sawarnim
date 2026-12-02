import type { Request, Response } from 'express';
import { errorResponse } from '../utils/apiResponse.js';

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json(
    errorResponse(`Cannot ${req.method} ${req.originalUrl}. Route not found.`),
  );
}

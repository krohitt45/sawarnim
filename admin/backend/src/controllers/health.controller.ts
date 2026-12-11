import type { Request, Response, NextFunction } from 'express';
import { getHealthStatus } from '../services/health.service.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export async function handleGetHealth(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const health = await getHealthStatus();
    const statusCode = health.status === 'healthy' ? 200 : 503;
    if (statusCode === 200) {
      res.status(statusCode).json(successResponse('API service is healthy and operational.', health));
    } else {
      res.status(statusCode).json(errorResponse('API service degraded or database disconnected.', [health]));
    }
  } catch (error) {
    next(error);
  }
}

export async function handleGetDbHealth(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const health = await getHealthStatus();
    const isDbConnected = health.database.status === 'connected';
    if (isDbConnected) {
      res.status(200).json(successResponse('Database is connected and responding to queries.', {
        database: 'connected',
        timestamp: new Date().toISOString(),
      }));
    } else {
      res.status(503).json(errorResponse('Database connection unavailable.', [{
        database: 'disconnected',
        timestamp: new Date().toISOString(),
      }]));
    }
  } catch (error) {
    next(error);
  }
}

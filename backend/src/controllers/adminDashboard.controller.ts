import type { Request, Response, NextFunction } from 'express';
import {
  getDashboardStats,
  getRecentInquiries,
  getDashboardAnalytics,
} from '../services/adminDashboard.service.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleGetDashboardStats(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const stats = await getDashboardStats();
    res.status(200).json(successResponse('Dashboard statistics retrieved.', stats));
  } catch (error) {
    next(error);
  }
}

export async function handleGetRecentInquiries(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const limit = Number(req.query.limit) || 10;
    const inquiries = await getRecentInquiries(limit);
    res.status(200).json(successResponse('Recent inquiries retrieved.', inquiries));
  } catch (error) {
    next(error);
  }
}

export async function handleGetDashboardAnalytics(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const analytics = await getDashboardAnalytics();
    res.status(200).json(successResponse('Dashboard analytics retrieved.', analytics));
  } catch (error) {
    next(error);
  }
}

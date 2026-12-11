import type { Request, Response, NextFunction } from 'express';
import {
  getFollowUps,
  createFollowUp,
  updateFollowUp,
} from '../services/adminFollowUp.service.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleGetFollowUps(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await getFollowUps(req.query as any);
    res.status(200).json(successResponse('Follow-ups retrieved.', result));
  } catch (error) {
    next(error);
  }
}

export async function handleCreateFollowUp(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { inquiryType, inquiryId, assignedAdminId, followUpDate, followUpTime, notes } = req.body;
    if (!followUpDate) {
      res.status(400).json({ success: false, message: 'Follow-up date is required.' });
      return;
    }
    const result = await createFollowUp({
      inquiryType,
      inquiryId,
      assignedAdminId,
      followUpDate,
      followUpTime,
      notes,
      creatorAdminId: req.adminUser!.id,
    });
    res.status(201).json(successResponse('Follow-up scheduled.', result));
  } catch (error) {
    next(error);
  }
}

export async function handleUpdateFollowUp(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const updated = await updateFollowUp(req.params.id, req.body, req.adminUser!.id);
    res.status(200).json(successResponse('Follow-up updated.', updated));
  } catch (error) {
    next(error);
  }
}

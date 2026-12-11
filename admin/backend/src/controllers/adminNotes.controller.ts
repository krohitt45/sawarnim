import type { Request, Response, NextFunction } from 'express';
import {
  addInquiryNote,
  getInquiryNotes,
  deleteInquiryNote,
} from '../services/adminNotes.service.js';
import { successResponse } from '../utils/apiResponse.js';
import type { InquiryType } from '@prisma/client';

export async function handleAddNote(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { inquiryType, inquiryId, note } = req.body;
    if (!note || !note.trim()) {
      res.status(400).json({ success: false, message: 'Note text cannot be empty.' });
      return;
    }
    const result = await addInquiryNote({
      inquiryType: inquiryType as InquiryType,
      inquiryId,
      adminId: req.adminUser!.id,
      note,
    });
    res.status(201).json(successResponse('Note added successfully.', result));
  } catch (error) {
    next(error);
  }
}

export async function handleGetNotes(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { inquiryType, inquiryId } = req.params;
    const notes = await getInquiryNotes(inquiryType as InquiryType, inquiryId);
    res.status(200).json(successResponse('Notes retrieved.', notes));
  } catch (error) {
    next(error);
  }
}

export async function handleDeleteNote(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await deleteInquiryNote(
      req.params.id,
      req.adminUser!.id,
      req.adminUser!.role,
    );
    res.status(200).json(successResponse(result.message));
  } catch (error) {
    next(error);
  }
}

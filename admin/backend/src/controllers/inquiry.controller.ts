import type { Request, Response, NextFunction } from 'express';
import { createStudentInquiry } from '../services/inquiry.service.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleCreateInquiry(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await createStudentInquiry(req.body);
    res
      .status(201)
      .json(
        successResponse(
          'Thank you for your interest! Your enrollment inquiry has been received. Our education advisory team will reach out shortly.',
          result,
        ),
      );
  } catch (error) {
    next(error);
  }
}

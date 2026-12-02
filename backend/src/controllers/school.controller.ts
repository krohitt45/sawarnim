import type { Request, Response, NextFunction } from 'express';
import { createSchoolInquiry } from '../services/school.service.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleCreateSchoolInquiry(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await createSchoolInquiry(req.body);
    res
      .status(201)
      .json(
        successResponse(
          'Thank you for partnering with Swarnim Inotecs! Our institutional partnerships director will get in touch.',
          result,
        ),
      );
  } catch (error) {
    next(error);
  }
}

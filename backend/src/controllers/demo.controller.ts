import type { Request, Response, NextFunction } from 'express';
import { createDemoRequest } from '../services/demo.service.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleCreateDemoRequest(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await createDemoRequest(req.body);
    res
      .status(201)
      .json(
        successResponse(
          'Your free demo class request has been scheduled! We will contact you to confirm the time slot.',
          result,
        ),
      );
  } catch (error) {
    next(error);
  }
}

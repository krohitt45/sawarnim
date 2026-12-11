import type { Request, Response, NextFunction } from 'express';
import { createContactMessage } from '../services/contact.service.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleCreateContact(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await createContactMessage(req.body);
    res
      .status(201)
      .json(
        successResponse(
          'Your message has been sent successfully! Our support team will get back to you soon.',
          result,
        ),
      );
  } catch (error) {
    next(error);
  }
}

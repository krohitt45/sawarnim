import { Router } from 'express';
import { handleCreateInquiry } from '../controllers/inquiry.controller.js';
import { validateBody } from '../middleware/validation.js';
import { inquiryRateLimiter } from '../middleware/rateLimiter.js';
import { studentInquirySchema } from '../schemas/inquiry.schema.js';

const router = Router();

router.post(
  '/',
  inquiryRateLimiter,
  validateBody(studentInquirySchema),
  handleCreateInquiry,
);

export default router;

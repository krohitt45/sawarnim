import { Router } from 'express';
import { handleCreateSchoolInquiry } from '../controllers/school.controller.js';
import { validateBody } from '../middleware/validation.js';
import { inquiryRateLimiter } from '../middleware/rateLimiter.js';
import { schoolInquirySchema } from '../schemas/school.schema.js';

const router = Router();

router.post(
  '/',
  inquiryRateLimiter,
  validateBody(schoolInquirySchema),
  handleCreateSchoolInquiry,
);

export default router;

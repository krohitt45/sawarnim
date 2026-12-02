import { Router } from 'express';
import { handleCreateDemoRequest } from '../controllers/demo.controller.js';
import { validateBody } from '../middleware/validation.js';
import { inquiryRateLimiter } from '../middleware/rateLimiter.js';
import { demoRequestSchema } from '../schemas/demo.schema.js';

const router = Router();

router.post(
  '/',
  inquiryRateLimiter,
  validateBody(demoRequestSchema),
  handleCreateDemoRequest,
);

export default router;

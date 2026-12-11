import { Router } from 'express';
import { handleCreateContact } from '../controllers/contact.controller.js';
import { validateBody } from '../middleware/validation.js';
import { inquiryRateLimiter } from '../middleware/rateLimiter.js';
import { contactMessageSchema } from '../schemas/contact.schema.js';

const router = Router();

router.post(
  '/',
  inquiryRateLimiter,
  validateBody(contactMessageSchema),
  handleCreateContact,
);

export default router;

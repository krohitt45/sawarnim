import { Router } from 'express';
import { handleResendWebhook } from '../controllers/adminEmail.controller.js';

const router = Router();

// Resend webhook endpoint
router.post('/email', handleResendWebhook);

export default router;

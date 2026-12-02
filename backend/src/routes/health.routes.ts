import { Router } from 'express';
import { handleGetHealth, handleGetDbHealth } from '../controllers/health.controller.js';
import { generalRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.get('/', generalRateLimiter, handleGetHealth);
router.get('/db', generalRateLimiter, handleGetDbHealth);

export default router;

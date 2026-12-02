import { Router } from 'express';
import {
  handleAdminLogin,
  handleAdminLogout,
  handleGetAdminMe,
  handleUpdateAdminProfile,
  handleChangeAdminPassword,
} from '../controllers/adminAuth.controller.js';
import { requireAdminAuth } from '../middleware/auth.js';
import { adminLoginRateLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validation.js';
import {
  adminLoginSchema,
  adminProfileUpdateSchema,
  adminChangePasswordSchema,
} from '../schemas/auth.schema.js';

const router = Router();

// Public login with rate limiting
router.post(
  '/login',
  adminLoginRateLimiter,
  validateBody(adminLoginSchema),
  handleAdminLogin,
);

// Protected routes
router.post('/logout', requireAdminAuth, handleAdminLogout);
router.get('/me', requireAdminAuth, handleGetAdminMe);
router.patch('/profile', requireAdminAuth, validateBody(adminProfileUpdateSchema), handleUpdateAdminProfile);
router.patch(
  '/change-password',
  requireAdminAuth,
  validateBody(adminChangePasswordSchema),
  handleChangeAdminPassword,
);

export default router;

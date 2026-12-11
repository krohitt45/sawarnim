import { Router } from 'express';
import {
  handleGetDashboardStats,
  handleGetRecentInquiries,
  handleGetDashboardAnalytics,
} from '../controllers/adminDashboard.controller.js';
import { requireAdminAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAdminAuth);

router.get('/stats', handleGetDashboardStats);
router.get('/recent-inquiries', handleGetRecentInquiries);
router.get('/analytics', handleGetDashboardAnalytics);

export default router;

import { Router } from 'express';
import inquiryRoutes from './inquiry.routes.js';
import demoRoutes from './demo.routes.js';
import schoolRoutes from './school.routes.js';
import contactRoutes from './contact.routes.js';
import healthRoutes from './health.routes.js';
import adminRoutes from './admin.routes.js';
import webhookRoutes from './webhook.routes.js';

const router = Router();

router.use('/inquiries', inquiryRoutes);
router.use('/demo-requests', demoRoutes);
router.use('/school-inquiries', schoolRoutes);
router.use('/contact', contactRoutes);
router.use('/health', healthRoutes);
router.use('/admin', adminRoutes);
router.use('/webhooks', webhookRoutes);

export default router;

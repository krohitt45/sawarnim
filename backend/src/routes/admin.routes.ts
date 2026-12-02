import { Router } from 'express';
import authRoutes from './adminAuth.routes.js';
import dashboardRoutes from './adminDashboard.routes.js';
import inquiryRoutes from './adminInquiry.routes.js';
import notesRoutes from './adminNotes.routes.js';
import followUpRoutes from './adminFollowUp.routes.js';
import emailRoutes from './adminEmail.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/inquiries', inquiryRoutes);
router.use('/notes', notesRoutes);
router.use('/follow-ups', followUpRoutes);
router.use('/emails', emailRoutes);

export default router;

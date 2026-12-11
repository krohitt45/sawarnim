import { Router } from 'express';
import { requireAdminAuth } from '../middleware/auth.js';
import {
  getEmailLogs,
  getEmailLogById,
  retryEmail,
  sendManualEmail,
  triggerFollowUpReminders,
} from '../controllers/adminEmail.controller.js';

const router = Router();

router.use(requireAdminAuth);

router.get('/', getEmailLogs);
router.get('/:id', getEmailLogById);
router.post('/:id/retry', retryEmail);
router.post('/send-manual', sendManualEmail);
router.post('/reminders/trigger', triggerFollowUpReminders);

export default router;

import { Router } from 'express';
import {
  handleGetFollowUps,
  handleCreateFollowUp,
  handleUpdateFollowUp,
} from '../controllers/adminFollowUp.controller.js';
import { requireAdminAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAdminAuth);

router.get('/', handleGetFollowUps);
router.post('/', handleCreateFollowUp);
router.patch('/:id', handleUpdateFollowUp);

export default router;

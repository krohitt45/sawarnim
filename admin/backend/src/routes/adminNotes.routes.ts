import { Router } from 'express';
import {
  handleAddNote,
  handleGetNotes,
  handleDeleteNote,
} from '../controllers/adminNotes.controller.js';
import { requireAdminAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAdminAuth);

router.post('/', handleAddNote);
router.get('/:inquiryType/:inquiryId', handleGetNotes);
router.delete('/:id', handleDeleteNote);

export default router;

import { Router } from 'express';
import {
  handleGetStudentInquiries,
  handleGetStudentInquiryById,
  handleUpdateStudentInquiryStatus,
  handleDeleteStudentInquiry,
  handleExportStudentInquiriesCsv,
  handleGetDemoRequests,
  handleGetDemoRequestById,
  handleUpdateDemoRequestStatus,
  handleDeleteDemoRequest,
  handleExportDemoRequestsCsv,
  handleGetSchoolInquiries,
  handleGetSchoolInquiryById,
  handleUpdateSchoolInquiryStatus,
  handleDeleteSchoolInquiry,
  handleExportSchoolInquiriesCsv,
  handleGetContactMessages,
  handleGetContactMessageById,
  handleUpdateContactMessageStatus,
  handleDeleteContactMessage,
  handleExportContactMessagesCsv,
} from '../controllers/adminInquiry.controller.js';
import { requireAdminAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAdminAuth);

// 1. Student Inquiries
router.get('/students/export', handleExportStudentInquiriesCsv);
router.get('/students', handleGetStudentInquiries);
router.get('/students/:id', handleGetStudentInquiryById);
router.patch('/students/:id', handleUpdateStudentInquiryStatus);
router.delete('/students/:id', requireRole(['SUPER_ADMIN', 'ADMIN']), handleDeleteStudentInquiry);

// 2. Demo Requests
router.get('/demos/export', handleExportDemoRequestsCsv);
router.get('/demos', handleGetDemoRequests);
router.get('/demos/:id', handleGetDemoRequestById);
router.patch('/demos/:id', handleUpdateDemoRequestStatus);
router.delete('/demos/:id', requireRole(['SUPER_ADMIN', 'ADMIN']), handleDeleteDemoRequest);

// 3. School Inquiries
router.get('/schools/export', handleExportSchoolInquiriesCsv);
router.get('/schools', handleGetSchoolInquiries);
router.get('/schools/:id', handleGetSchoolInquiryById);
router.patch('/schools/:id', handleUpdateSchoolInquiryStatus);
router.delete('/schools/:id', requireRole(['SUPER_ADMIN', 'ADMIN']), handleDeleteSchoolInquiry);

// 4. Contact Messages
router.get('/contacts/export', handleExportContactMessagesCsv);
router.get('/contacts', handleGetContactMessages);
router.get('/contacts/:id', handleGetContactMessageById);
router.patch('/contacts/:id', handleUpdateContactMessageStatus);
router.delete('/contacts/:id', requireRole(['SUPER_ADMIN', 'ADMIN']), handleDeleteContactMessage);

export default router;

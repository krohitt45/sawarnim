import type { Request, Response, NextFunction } from 'express';
import {
  getStudentInquiries,
  getStudentInquiryById,
  updateStudentInquiryStatus,
  deleteStudentInquiry,
  exportStudentInquiriesCsv,
  getDemoRequests,
  getDemoRequestById,
  updateDemoRequestStatus,
  deleteDemoRequest,
  exportDemoRequestsCsv,
  getSchoolInquiries,
  getSchoolInquiryById,
  updateSchoolInquiryStatus,
  deleteSchoolInquiry,
  exportSchoolInquiriesCsv,
  getContactMessages,
  getContactMessageById,
  updateContactMessageStatus,
  deleteContactMessage,
  exportContactMessagesCsv,
} from '../services/adminInquiry.service.js';
import { successResponse } from '../utils/apiResponse.js';

// -------------------------------------------------------------
// STUDENTS
// -------------------------------------------------------------
export async function handleGetStudentInquiries(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await getStudentInquiries(req.query as any);
    res.status(200).json(successResponse('Student inquiries retrieved.', result));
  } catch (error) {
    next(error);
  }
}

export async function handleGetStudentInquiryById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const inquiry = await getStudentInquiryById(req.params.id);
    res.status(200).json(successResponse('Student inquiry retrieved.', inquiry));
  } catch (error) {
    next(error);
  }
}

export async function handleUpdateStudentInquiryStatus(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const updated = await updateStudentInquiryStatus(
      req.params.id,
      req.body.status,
      req.adminUser!.id,
    );
    res.status(200).json(successResponse('Student inquiry status updated.', updated));
  } catch (error) {
    next(error);
  }
}

export async function handleDeleteStudentInquiry(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const deleted = await deleteStudentInquiry(req.params.id, req.adminUser!.id);
    res.status(200).json(successResponse('Student inquiry deleted.', deleted));
  } catch (error) {
    next(error);
  }
}

export async function handleExportStudentInquiriesCsv(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const csv = await exportStudentInquiriesCsv(req.query as any);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="student_inquiries.csv"');
    res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
}

// -------------------------------------------------------------
// DEMOS
// -------------------------------------------------------------
export async function handleGetDemoRequests(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await getDemoRequests(req.query as any);
    res.status(200).json(successResponse('Demo requests retrieved.', result));
  } catch (error) {
    next(error);
  }
}

export async function handleGetDemoRequestById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const demo = await getDemoRequestById(req.params.id);
    res.status(200).json(successResponse('Demo request retrieved.', demo));
  } catch (error) {
    next(error);
  }
}

export async function handleUpdateDemoRequestStatus(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const confirmedAt = req.body.confirmedAt ? new Date(req.body.confirmedAt) : null;
    const updated = await updateDemoRequestStatus(
      req.params.id,
      req.body.status,
      confirmedAt,
      req.adminUser!.id,
    );
    res.status(200).json(successResponse('Demo request status updated.', updated));
  } catch (error) {
    next(error);
  }
}

export async function handleDeleteDemoRequest(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const deleted = await deleteDemoRequest(req.params.id, req.adminUser!.id);
    res.status(200).json(successResponse('Demo request deleted.', deleted));
  } catch (error) {
    next(error);
  }
}

export async function handleExportDemoRequestsCsv(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const csv = await exportDemoRequestsCsv(req.query as any);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="demo_requests.csv"');
    res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
}

// -------------------------------------------------------------
// SCHOOLS
// -------------------------------------------------------------
export async function handleGetSchoolInquiries(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await getSchoolInquiries(req.query as any);
    res.status(200).json(successResponse('School inquiries retrieved.', result));
  } catch (error) {
    next(error);
  }
}

export async function handleGetSchoolInquiryById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const school = await getSchoolInquiryById(req.params.id);
    res.status(200).json(successResponse('School inquiry retrieved.', school));
  } catch (error) {
    next(error);
  }
}

export async function handleUpdateSchoolInquiryStatus(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const updated = await updateSchoolInquiryStatus(
      req.params.id,
      req.body.status,
      req.adminUser!.id,
    );
    res.status(200).json(successResponse('School inquiry status updated.', updated));
  } catch (error) {
    next(error);
  }
}

export async function handleDeleteSchoolInquiry(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const deleted = await deleteSchoolInquiry(req.params.id, req.adminUser!.id);
    res.status(200).json(successResponse('School inquiry deleted.', deleted));
  } catch (error) {
    next(error);
  }
}

export async function handleExportSchoolInquiriesCsv(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const csv = await exportSchoolInquiriesCsv(req.query as any);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="school_inquiries.csv"');
    res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
}

// -------------------------------------------------------------
// CONTACTS
// -------------------------------------------------------------
export async function handleGetContactMessages(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await getContactMessages(req.query as any);
    res.status(200).json(successResponse('Contact messages retrieved.', result));
  } catch (error) {
    next(error);
  }
}

export async function handleGetContactMessageById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const contact = await getContactMessageById(req.params.id);
    res.status(200).json(successResponse('Contact message retrieved.', contact));
  } catch (error) {
    next(error);
  }
}

export async function handleUpdateContactMessageStatus(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const updated = await updateContactMessageStatus(
      req.params.id,
      req.body.status,
      req.adminUser!.id,
    );
    res.status(200).json(successResponse('Contact message status updated.', updated));
  } catch (error) {
    next(error);
  }
}

export async function handleDeleteContactMessage(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const deleted = await deleteContactMessage(req.params.id, req.adminUser!.id);
    res.status(200).json(successResponse('Contact message deleted.', deleted));
  } catch (error) {
    next(error);
  }
}

export async function handleExportContactMessagesCsv(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const csv = await exportContactMessagesCsv(req.query as any);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="contact_messages.csv"');
    res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
}

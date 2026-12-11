import { prisma } from '../config/database.js';
import type { InquiryStatus, DemoStatus, SchoolStatus, MessageStatus, Prisma } from '@prisma/client';
import { EmailAutomationService } from './emailAutomation.service.js';

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  program?: string;
  studentClass?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

function sanitizeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return '""';
  let str = String(value);
  // Prevent CSV Formula Injection
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  // Escape quotes
  return `"${str.replace(/"/g, '""')}"`;
}

// -------------------------------------------------------------
// 1. STUDENT INQUIRIES
// -------------------------------------------------------------

export async function getStudentInquiries(params: PaginationParams) {
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 20));
  const skip = (page - 1) * limit;

  const where: Prisma.StudentInquiryWhereInput = {
    isDeleted: false,
  };

  if (params.status) {
    where.status = params.status as InquiryStatus;
  }
  if (params.program) {
    where.interestedProgram = { contains: params.program, mode: 'insensitive' };
  }
  if (params.studentClass) {
    where.studentClass = { contains: params.studentClass, mode: 'insensitive' };
  }
  if (params.search) {
    const s = params.search.trim();
    where.OR = [
      { studentName: { contains: s, mode: 'insensitive' } },
      { parentName: { contains: s, mode: 'insensitive' } },
      { email: { contains: s, mode: 'insensitive' } },
      { phone: { contains: s, mode: 'insensitive' } },
      { schoolName: { contains: s, mode: 'insensitive' } },
      { city: { contains: s, mode: 'insensitive' } },
      { id: { equals: s } },
    ];
  }

  const [total, data] = await Promise.all([
    prisma.studentInquiry.count({ where }),
    prisma.studentInquiry.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [params.sortBy || 'createdAt']: params.sortOrder || 'desc' },
    }),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getStudentInquiryById(id: string) {
  const inquiry = await prisma.studentInquiry.findFirst({
    where: { id, isDeleted: false },
  });
  if (!inquiry) throw { status: 404, message: 'Student inquiry not found.' };
  return inquiry;
}

export async function updateStudentInquiryStatus(
  id: string,
  status: InquiryStatus,
  adminId: string,
) {
  const existing = await getStudentInquiryById(id);
  const updated = await prisma.studentInquiry.update({
    where: { id },
    data: { status },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'UPDATE_STUDENT_STATUS',
      entityType: 'StudentInquiry',
      entityId: id,
      metadata: { from: existing.status, to: status },
    },
  });

  return updated;
}

export async function deleteStudentInquiry(id: string, adminId: string) {
  await getStudentInquiryById(id);
  const deleted = await prisma.studentInquiry.update({
    where: { id },
    data: { isDeleted: true, deletedAt: new Date() },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'DELETE_STUDENT_INQUIRY',
      entityType: 'StudentInquiry',
      entityId: id,
    },
  });

  return deleted;
}

export async function exportStudentInquiriesCsv(params: PaginationParams) {
  const { data } = await getStudentInquiries({ ...params, page: 1, limit: 5000 });
  const headers = [
    'ID',
    'Student Name',
    'Parent Name',
    'Class',
    'School',
    'City',
    'Email',
    'Phone',
    'Interested Program',
    'Learning Mode',
    'Status',
    'Created At',
  ];

  const rows = data.map((item) => [
    sanitizeCsvCell(item.id),
    sanitizeCsvCell(item.studentName),
    sanitizeCsvCell(item.parentName),
    sanitizeCsvCell(item.studentClass),
    sanitizeCsvCell(item.schoolName || ''),
    sanitizeCsvCell(item.city || ''),
    sanitizeCsvCell(item.email),
    sanitizeCsvCell(item.phone),
    sanitizeCsvCell(item.interestedProgram),
    sanitizeCsvCell(item.learningMode || ''),
    sanitizeCsvCell(item.status),
    sanitizeCsvCell(item.createdAt.toISOString()),
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
}

// -------------------------------------------------------------
// 2. DEMO REQUESTS
// -------------------------------------------------------------

export async function getDemoRequests(params: PaginationParams) {
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 20));
  const skip = (page - 1) * limit;

  const where: Prisma.DemoRequestWhereInput = {
    isDeleted: false,
  };

  if (params.status) {
    where.status = params.status as DemoStatus;
  }
  if (params.program) {
    where.interestedProgram = { contains: params.program, mode: 'insensitive' };
  }
  if (params.studentClass) {
    where.studentClass = { contains: params.studentClass, mode: 'insensitive' };
  }
  if (params.search) {
    const s = params.search.trim();
    where.OR = [
      { studentName: { contains: s, mode: 'insensitive' } },
      { parentName: { contains: s, mode: 'insensitive' } },
      { email: { contains: s, mode: 'insensitive' } },
      { phone: { contains: s, mode: 'insensitive' } },
      { city: { contains: s, mode: 'insensitive' } },
      { id: { equals: s } },
    ];
  }

  const [total, data] = await Promise.all([
    prisma.demoRequest.count({ where }),
    prisma.demoRequest.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [params.sortBy || 'createdAt']: params.sortOrder || 'desc' },
    }),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getDemoRequestById(id: string) {
  const demo = await prisma.demoRequest.findFirst({
    where: { id, isDeleted: false },
  });
  if (!demo) throw { status: 404, message: 'Demo request not found.' };
  return demo;
}

export async function updateDemoRequestStatus(
  id: string,
  status: DemoStatus,
  confirmedAt: Date | null,
  adminId: string,
) {
  const existing = await getDemoRequestById(id);
  const updated = await prisma.demoRequest.update({
    where: { id },
    data: {
      status,
      confirmedAt: status === 'CONFIRMED' ? (confirmedAt || new Date()) : null,
    },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'UPDATE_DEMO_STATUS',
      entityType: 'DemoRequest',
      entityId: id,
      metadata: { from: existing.status, to: status, confirmedAt },
    },
  });

  if (status === 'CONFIRMED' || status === 'CANCELLED') {
    EmailAutomationService.onDemoStatusChanged({
      demoId: id,
      newStatus: status,
      confirmedDateTime: confirmedAt ? new Date(confirmedAt).toLocaleString() : undefined,
    }).catch((err) => console.error('Error triggering demo status email:', err));
  }

  return updated;
}

export async function deleteDemoRequest(id: string, adminId: string) {
  await getDemoRequestById(id);
  const deleted = await prisma.demoRequest.update({
    where: { id },
    data: { isDeleted: true, deletedAt: new Date() },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'DELETE_DEMO_REQUEST',
      entityType: 'DemoRequest',
      entityId: id,
    },
  });

  return deleted;
}

export async function exportDemoRequestsCsv(params: PaginationParams) {
  const { data } = await getDemoRequests({ ...params, page: 1, limit: 5000 });
  const headers = [
    'ID',
    'Student Name',
    'Parent Name',
    'Class',
    'Email',
    'Phone',
    'City',
    'Program',
    'Preferred Mode',
    'Preferred Day',
    'Preferred Time',
    'Status',
    'Requested At',
    'Confirmed At',
  ];

  const rows = data.map((item) => [
    sanitizeCsvCell(item.id),
    sanitizeCsvCell(item.studentName),
    sanitizeCsvCell(item.parentName),
    sanitizeCsvCell(item.studentClass),
    sanitizeCsvCell(item.email),
    sanitizeCsvCell(item.phone),
    sanitizeCsvCell(item.city || ''),
    sanitizeCsvCell(item.interestedProgram),
    sanitizeCsvCell(item.preferredMode || ''),
    sanitizeCsvCell(item.preferredDay || ''),
    sanitizeCsvCell(item.preferredTime || ''),
    sanitizeCsvCell(item.status),
    sanitizeCsvCell(item.requestedAt.toISOString()),
    sanitizeCsvCell(item.confirmedAt ? item.confirmedAt.toISOString() : ''),
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
}

// -------------------------------------------------------------
// 3. SCHOOL INQUIRIES
// -------------------------------------------------------------

export async function getSchoolInquiries(params: PaginationParams) {
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 20));
  const skip = (page - 1) * limit;

  const where: Prisma.SchoolInquiryWhereInput = {
    isDeleted: false,
  };

  if (params.status) {
    where.status = params.status as SchoolStatus;
  }
  if (params.search) {
    const s = params.search.trim();
    where.OR = [
      { schoolName: { contains: s, mode: 'insensitive' } },
      { contactPerson: { contains: s, mode: 'insensitive' } },
      { designation: { contains: s, mode: 'insensitive' } },
      { email: { contains: s, mode: 'insensitive' } },
      { phone: { contains: s, mode: 'insensitive' } },
      { city: { contains: s, mode: 'insensitive' } },
      { state: { contains: s, mode: 'insensitive' } },
      { id: { equals: s } },
    ];
  }

  const [total, data] = await Promise.all([
    prisma.schoolInquiry.count({ where }),
    prisma.schoolInquiry.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [params.sortBy || 'createdAt']: params.sortOrder || 'desc' },
    }),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getSchoolInquiryById(id: string) {
  const school = await prisma.schoolInquiry.findFirst({
    where: { id, isDeleted: false },
  });
  if (!school) throw { status: 404, message: 'School inquiry not found.' };
  return school;
}

export async function updateSchoolInquiryStatus(
  id: string,
  status: SchoolStatus,
  adminId: string,
) {
  const existing = await getSchoolInquiryById(id);
  const updated = await prisma.schoolInquiry.update({
    where: { id },
    data: { status },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'UPDATE_SCHOOL_STATUS',
      entityType: 'SchoolInquiry',
      entityId: id,
      metadata: { from: existing.status, to: status },
    },
  });

  return updated;
}

export async function deleteSchoolInquiry(id: string, adminId: string) {
  await getSchoolInquiryById(id);
  const deleted = await prisma.schoolInquiry.update({
    where: { id },
    data: { isDeleted: true, deletedAt: new Date() },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'DELETE_SCHOOL_INQUIRY',
      entityType: 'SchoolInquiry',
      entityId: id,
    },
  });

  return deleted;
}

export async function exportSchoolInquiriesCsv(params: PaginationParams) {
  const { data } = await getSchoolInquiries({ ...params, page: 1, limit: 5000 });
  const headers = [
    'ID',
    'School Name',
    'Contact Person',
    'Designation',
    'Email',
    'Phone',
    'City',
    'State',
    'Interested In',
    'Classes',
    'Estimated Students',
    'Status',
    'Created At',
  ];

  const rows = data.map((item) => [
    sanitizeCsvCell(item.id),
    sanitizeCsvCell(item.schoolName),
    sanitizeCsvCell(item.contactPerson),
    sanitizeCsvCell(item.designation || ''),
    sanitizeCsvCell(item.email),
    sanitizeCsvCell(item.phone),
    sanitizeCsvCell(item.city || ''),
    sanitizeCsvCell(item.state || ''),
    sanitizeCsvCell(item.interestedIn.join('; ')),
    sanitizeCsvCell(item.classes || ''),
    sanitizeCsvCell(item.estimatedStudents || ''),
    sanitizeCsvCell(item.status),
    sanitizeCsvCell(item.createdAt.toISOString()),
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
}

// -------------------------------------------------------------
// 4. CONTACT MESSAGES
// -------------------------------------------------------------

export async function getContactMessages(params: PaginationParams) {
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 20));
  const skip = (page - 1) * limit;

  const where: Prisma.ContactMessageWhereInput = {
    isDeleted: false,
  };

  if (params.status) {
    where.status = params.status as MessageStatus;
  }
  if (params.search) {
    const s = params.search.trim();
    where.OR = [
      { name: { contains: s, mode: 'insensitive' } },
      { email: { contains: s, mode: 'insensitive' } },
      { phone: { contains: s, mode: 'insensitive' } },
      { subject: { contains: s, mode: 'insensitive' } },
      { message: { contains: s, mode: 'insensitive' } },
      { id: { equals: s } },
    ];
  }

  const [total, data] = await Promise.all([
    prisma.contactMessage.count({ where }),
    prisma.contactMessage.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [params.sortBy || 'createdAt']: params.sortOrder || 'desc' },
    }),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getContactMessageById(id: string) {
  const contact = await prisma.contactMessage.findFirst({
    where: { id, isDeleted: false },
  });
  if (!contact) throw { status: 404, message: 'Contact message not found.' };
  return contact;
}

export async function updateContactMessageStatus(
  id: string,
  status: MessageStatus,
  adminId: string,
) {
  const existing = await getContactMessageById(id);
  const updated = await prisma.contactMessage.update({
    where: { id },
    data: { status },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'UPDATE_CONTACT_STATUS',
      entityType: 'ContactMessage',
      entityId: id,
      metadata: { from: existing.status, to: status },
    },
  });

  return updated;
}

export async function deleteContactMessage(id: string, adminId: string) {
  await getContactMessageById(id);
  const deleted = await prisma.contactMessage.update({
    where: { id },
    data: { isDeleted: true, deletedAt: new Date() },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'DELETE_CONTACT_MESSAGE',
      entityType: 'ContactMessage',
      entityId: id,
    },
  });

  return deleted;
}

export async function exportContactMessagesCsv(params: PaginationParams) {
  const { data } = await getContactMessages({ ...params, page: 1, limit: 5000 });
  const headers = ['ID', 'Name', 'Email', 'Phone', 'Subject', 'Message', 'Status', 'Created At'];

  const rows = data.map((item) => [
    sanitizeCsvCell(item.id),
    sanitizeCsvCell(item.name),
    sanitizeCsvCell(item.email),
    sanitizeCsvCell(item.phone || ''),
    sanitizeCsvCell(item.subject || ''),
    sanitizeCsvCell(item.message),
    sanitizeCsvCell(item.status),
    sanitizeCsvCell(item.createdAt.toISOString()),
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
}

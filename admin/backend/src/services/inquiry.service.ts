import { prisma } from '../config/database.js';
import type { StudentInquiryInput } from '../schemas/inquiry.schema.js';
import { logger } from '../utils/logger.js';
import { EmailAutomationService } from './emailAutomation.service.js';

export async function createStudentInquiry(data: StudentInquiryInput) {
  logger.info(`Creating student inquiry for: ${data.studentName} (${data.studentClass})`);

  // Basic duplicate submission prevention (check if same student/email inquiry submitted in last 2 minutes)
  const recentInquiry = await prisma.studentInquiry.findFirst({
    where: {
      email: data.email,
      studentName: data.studentName,
      interestedProgram: data.interestedProgram,
      createdAt: {
        gte: new Date(Date.now() - 2 * 60 * 1000),
      },
    },
  });

  if (recentInquiry) {
    logger.warn(`Duplicate inquiry detected for ${data.email}, returning existing record.`);
    return {
      id: recentInquiry.id,
      parentName: recentInquiry.parentName,
      studentName: recentInquiry.studentName,
      studentClass: recentInquiry.studentClass,
      interestedProgram: recentInquiry.interestedProgram,
      createdAt: recentInquiry.createdAt,
    };
  }

  const inquiry = await prisma.studentInquiry.create({
    data: {
      parentName: data.parentName,
      studentName: data.studentName,
      email: data.email,
      phone: data.phone,
      studentClass: data.studentClass,
      schoolName: data.schoolName || null,
      city: data.city || null,
      interestedProgram: data.interestedProgram,
      learningMode: data.learningMode || null,
      message: data.message || null,
      consent: data.consent,
      status: 'NEW',
    },
    select: {
      id: true,
      parentName: true,
      studentName: true,
      studentClass: true,
      interestedProgram: true,
      createdAt: true,
    },
  });

  // Asynchronously trigger automated emails without blocking response
  EmailAutomationService.onStudentInquiryCreated({
    id: inquiry.id,
    parentName: data.parentName,
    studentName: data.studentName,
    email: data.email,
    phone: data.phone,
    studentClass: data.studentClass,
    interestedProgram: data.interestedProgram,
    learningMode: data.learningMode,
    city: data.city,
    message: data.message,
  }).catch((err) => logger.error('Error triggering student inquiry emails:', err));

  return inquiry;
}

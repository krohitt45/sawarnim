import { prisma } from '../config/database.js';
import type { SchoolInquiryInput } from '../schemas/school.schema.js';
import { logger } from '../utils/logger.js';
import { EmailAutomationService } from './emailAutomation.service.js';

export async function createSchoolInquiry(data: SchoolInquiryInput) {
  logger.info(`Creating school inquiry for: ${data.schoolName} (${data.contactPerson})`);

  // Check duplicate submission within 2 minutes
  const recentInquiry = await prisma.schoolInquiry.findFirst({
    where: {
      email: data.email,
      schoolName: data.schoolName,
      createdAt: {
        gte: new Date(Date.now() - 2 * 60 * 1000),
      },
    },
  });

  if (recentInquiry) {
    logger.warn(`Duplicate school inquiry detected for ${data.email}, returning existing record.`);
    return {
      id: recentInquiry.id,
      schoolName: recentInquiry.schoolName,
      contactPerson: recentInquiry.contactPerson,
      status: recentInquiry.status,
      createdAt: recentInquiry.createdAt,
    };
  }

  const schoolInquiry = await prisma.schoolInquiry.create({
    data: {
      contactPerson: data.contactPerson,
      schoolName: data.schoolName,
      designation: data.designation || null,
      email: data.email,
      phone: data.phone,
      city: data.city || null,
      state: data.state || null,
      interestedIn: Array.isArray(data.interestedIn) ? data.interestedIn : [data.interestedIn],
      classes: data.classes || null,
      estimatedStudents: data.estimatedStudents || null,
      message: data.message || null,
      consent: data.consent ?? true,
      status: 'NEW',
    },
    select: {
      id: true,
      schoolName: true,
      contactPerson: true,
      status: true,
      createdAt: true,
    },
  });

  EmailAutomationService.onSchoolInquiryCreated({
    id: schoolInquiry.id,
    contactPerson: data.contactPerson,
    schoolName: data.schoolName,
    email: data.email,
    phone: data.phone,
    city: data.city,
    interestedIn: Array.isArray(data.interestedIn) ? data.interestedIn : [data.interestedIn],
    classes: data.classes,
    estimatedStudents: data.estimatedStudents,
  }).catch((err) => logger.error('Error triggering school inquiry emails:', err));

  return schoolInquiry;
}

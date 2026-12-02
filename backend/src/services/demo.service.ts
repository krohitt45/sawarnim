import { prisma } from '../config/database.js';
import type { DemoRequestInput } from '../schemas/demo.schema.js';
import { logger } from '../utils/logger.js';
import { EmailAutomationService } from './emailAutomation.service.js';

export async function createDemoRequest(data: DemoRequestInput) {
  logger.info(`Creating demo request for: ${data.studentName} (${data.studentClass})`);

  // Duplicate check within 2 minutes
  const recentDemo = await prisma.demoRequest.findFirst({
    where: {
      email: data.email,
      studentName: data.studentName,
      interestedProgram: data.interestedProgram,
      createdAt: {
        gte: new Date(Date.now() - 2 * 60 * 1000),
      },
    },
  });

  if (recentDemo) {
    logger.warn(`Duplicate demo request detected for ${data.email}, returning existing record.`);
    return {
      id: recentDemo.id,
      parentName: recentDemo.parentName,
      studentName: recentDemo.studentName,
      studentClass: recentDemo.studentClass,
      interestedProgram: recentDemo.interestedProgram,
      status: recentDemo.status,
      requestedAt: recentDemo.requestedAt,
    };
  }

  const demo = await prisma.demoRequest.create({
    data: {
      parentName: data.parentName,
      studentName: data.studentName,
      email: data.email,
      phone: data.phone,
      studentClass: data.studentClass,
      city: data.city || null,
      interestedProgram: data.interestedProgram,
      preferredMode: data.preferredMode || null,
      preferredDay: data.preferredDay || null,
      preferredTime: data.preferredTime || null,
      message: data.message || null,
      consent: data.consent ?? true,
      status: 'NEW',
    },
    select: {
      id: true,
      parentName: true,
      studentName: true,
      studentClass: true,
      interestedProgram: true,
      status: true,
      requestedAt: true,
    },
  });

  EmailAutomationService.onDemoRequestCreated({
    id: demo.id,
    parentName: data.parentName,
    studentName: data.studentName,
    email: data.email,
    phone: data.phone,
    studentClass: data.studentClass,
    interestedProgram: data.interestedProgram,
    preferredMode: data.preferredMode,
    preferredDay: data.preferredDay,
    preferredTime: data.preferredTime,
  }).catch((err) => logger.error('Error triggering demo request emails:', err));

  return demo;
}

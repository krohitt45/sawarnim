import { prisma } from '../config/database.js';
import type { ContactMessageInput } from '../schemas/contact.schema.js';
import { logger } from '../utils/logger.js';
import { EmailAutomationService } from './emailAutomation.service.js';

export async function createContactMessage(data: ContactMessageInput) {
  logger.info(`Creating contact message from: ${data.name} (${data.email})`);

  // Check duplicate message within 2 minutes
  const recentMessage = await prisma.contactMessage.findFirst({
    where: {
      email: data.email,
      message: data.message,
      createdAt: {
        gte: new Date(Date.now() - 2 * 60 * 1000),
      },
    },
  });

  if (recentMessage) {
    logger.warn(`Duplicate contact message detected for ${data.email}, returning existing record.`);
    return {
      id: recentMessage.id,
      name: recentMessage.name,
      status: recentMessage.status,
      createdAt: recentMessage.createdAt,
    };
  }

  const message = await prisma.contactMessage.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject || null,
      message: data.message,
      consent: data.consent ?? true,
      status: 'NEW',
    },
    select: {
      id: true,
      name: true,
      status: true,
      createdAt: true,
    },
  });

  EmailAutomationService.onContactMessageCreated({
    id: message.id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    subject: data.subject,
    message: data.message,
  }).catch((err) => logger.error('Error triggering contact message emails:', err));

  return message;
}

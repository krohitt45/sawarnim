import { prisma } from '../config/database.js';
import { EmailProviderFactory } from '../providers/email.provider.js';
import { env } from '../config/env.js';
import { EmailStatus } from '@prisma/client';

export interface QueueEmailInput {
  recipientEmail: string;
  recipientName?: string;
  subject: string;
  emailType: string;
  relatedEntityType?: string;
  relatedEntityId?: string;
  htmlContent: string;
  textContent?: string;
  metadata?: any;
}

export class EmailService {
  /**
   * Enqueue an email into the database queue.
   */
  static async queueEmail(input: QueueEmailInput) {
    if (!env.EMAIL_ENABLED) {
      console.log(`[EMAIL SYSTEM DISABLED] Skipping enqueue for: ${input.recipientEmail}`);
      return null;
    }

    try {
      const log = await prisma.emailLog.create({
        data: {
          recipientEmail: input.recipientEmail,
          recipientName: input.recipientName,
          subject: input.subject,
          emailType: input.emailType,
          relatedEntityType: input.relatedEntityType,
          relatedEntityId: input.relatedEntityId,
          htmlContent: input.htmlContent,
          textContent: input.textContent,
          provider: env.EMAIL_PROVIDER,
          status: EmailStatus.QUEUED,
          metadata: input.metadata || {},
        },
      });

      // Trigger asynchronous flush in background
      setImmediate(() => {
        EmailService.processEmailQueue().catch((err) => {
          console.error('[EMAIL QUEUE ERROR] Background processing failed:', err.message);
        });
      });

      return log;
    } catch (err: any) {
      console.error('[EMAIL QUEUE SAVE ERROR]:', err.message);
      return null;
    }
  }

  /**
   * Process pending items in the email queue.
   */
  static async processEmailQueue(batchSize: number = 10) {
    if (!env.EMAIL_ENABLED) return 0;

    const pendingEmails = await prisma.emailLog.findMany({
      where: {
        status: { in: [EmailStatus.QUEUED, EmailStatus.RETRYING] },
        attemptCount: { lt: 3 },
      },
      take: batchSize,
      orderBy: { createdAt: 'asc' },
    });

    if (pendingEmails.length === 0) return 0;

    const provider = EmailProviderFactory.getProvider();
    let processedCount = 0;

    for (const email of pendingEmails) {
      try {
        await prisma.emailLog.update({
          where: { id: email.id },
          data: {
            status: EmailStatus.PROCESSING,
            attemptCount: { increment: 1 },
            lastAttemptAt: new Date(),
          },
        });

        const result = await provider.send({
          to: email.recipientEmail,
          subject: email.subject,
          html: email.htmlContent || '',
          text: email.textContent || undefined,
        });

        if (result.success) {
          await prisma.emailLog.update({
            where: { id: email.id },
            data: {
              status: EmailStatus.SENT,
              sentAt: new Date(),
              providerMessageId: result.messageId,
              errorMessage: null,
            },
          });
          processedCount++;
        } else {
          const isMaxAttempts = email.attemptCount + 1 >= email.maxAttempts;
          await prisma.emailLog.update({
            where: { id: email.id },
            data: {
              status: isMaxAttempts ? EmailStatus.FAILED : EmailStatus.RETRYING,
              failedAt: isMaxAttempts ? new Date() : null,
              errorMessage: result.error || 'Failed to dispatch email',
            },
          });
        }
      } catch (err: any) {
        console.error(`[EMAIL DISPATCH ERROR ${email.id}]:`, err.message);
        const isMaxAttempts = email.attemptCount + 1 >= email.maxAttempts;
        await prisma.emailLog.update({
          where: { id: email.id },
          data: {
            status: isMaxAttempts ? EmailStatus.FAILED : EmailStatus.RETRYING,
            failedAt: isMaxAttempts ? new Date() : null,
            errorMessage: err.message,
          },
        });
      }
    }

    return processedCount;
  }

  /**
   * Retry a failed or cancelled email manually.
   */
  static async retryEmail(id: string) {
    const email = await prisma.emailLog.findUnique({
      where: { id },
    });

    if (!email) {
      throw new Error('Email log not found');
    }

    const updated = await prisma.emailLog.update({
      where: { id },
      data: {
        status: EmailStatus.QUEUED,
        attemptCount: 0,
        errorMessage: null,
        failedAt: null,
      },
    });

    setImmediate(() => {
      EmailService.processEmailQueue().catch((err) => {
        console.error('[EMAIL RETRY ERROR]:', err.message);
      });
    });

    return updated;
  }

  /**
   * Get paginated email logs with filters.
   */
  static async getEmailLogs(params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: EmailStatus;
    emailType?: string;
  }) {
    const page = Math.max(1, params.page || 1);
    const limit = Math.min(100, Math.max(1, params.limit || 20));
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params.status) {
      where.status = params.status;
    }

    if (params.emailType) {
      where.emailType = params.emailType;
    }

    if (params.search && params.search.trim() !== '') {
      const q = params.search.trim();
      where.OR = [
        { recipientEmail: { contains: q, mode: 'insensitive' } },
        { recipientName: { contains: q, mode: 'insensitive' } },
        { subject: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      prisma.emailLog.count({ where }),
      prisma.emailLog.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Get single email log details.
   */
  static async getEmailLogById(id: string) {
    return prisma.emailLog.findUnique({
      where: { id },
    });
  }

  /**
   * Send a manual email from an admin.
   */
  static async sendManualEmail(params: {
    recipientEmail: string;
    recipientName?: string;
    subject: string;
    htmlContent: string;
    textContent?: string;
    relatedEntityType?: string;
    relatedEntityId?: string;
    adminId?: string;
  }) {
    return EmailService.queueEmail({
      recipientEmail: params.recipientEmail,
      recipientName: params.recipientName,
      subject: params.subject,
      emailType: 'MANUAL_ADMIN_EMAIL',
      relatedEntityType: params.relatedEntityType,
      relatedEntityId: params.relatedEntityId,
      htmlContent: params.htmlContent,
      textContent: params.textContent,
      metadata: { adminId: params.adminId },
    });
  }
}

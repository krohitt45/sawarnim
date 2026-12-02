import { Request, Response } from 'express';
import { EmailService } from '../services/email.service.js';
import { EmailAutomationService } from '../services/emailAutomation.service.js';
import { EmailTemplates } from '../templates/templates.js';
import { prisma } from '../config/database.js';
import { EmailStatus } from '@prisma/client';

export async function getEmailLogs(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 20;
    const search = req.query.search as string | undefined;
    const status = req.query.status as EmailStatus | undefined;
    const emailType = req.query.emailType as string | undefined;

    const result = await EmailService.getEmailLogs({
      page,
      limit,
      search,
      status,
      emailType,
    });

    res.json({
      success: true,
      data: result.items,
      pagination: result.pagination,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function getEmailLogById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const email = await EmailService.getEmailLogById(id);

    if (!email) {
      return res.status(404).json({ success: false, message: 'Email log not found' });
    }

    res.json({ success: true, data: email });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function retryEmail(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const updated = await EmailService.retryEmail(id);

    res.json({
      success: true,
      message: 'Email retry scheduled successfully',
      data: updated,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function sendManualEmail(req: Request, res: Response) {
  try {
    const {
      recipientEmail,
      recipientName,
      subject,
      messageBody,
      relatedEntityType,
      relatedEntityId,
    } = req.body;

    if (!recipientEmail || !subject || !messageBody) {
      return res.status(400).json({
        success: false,
        message: 'recipientEmail, subject, and messageBody are required',
      });
    }

    const admin = (req as any).admin;
    const template = EmailTemplates.manualAdminEmail({
      recipientName: recipientName || recipientEmail,
      subject,
      messageBody,
      senderAdminName: admin?.name || 'Admissions Counselor',
    });

    const log = await EmailService.queueEmail({
      recipientEmail,
      recipientName,
      subject: template.subject,
      emailType: 'MANUAL_ADMIN_EMAIL',
      relatedEntityType,
      relatedEntityId,
      htmlContent: template.html,
      textContent: template.text,
      metadata: { adminId: admin?.id, adminName: admin?.name },
    });

    res.status(201).json({
      success: true,
      message: 'Email queued for delivery',
      data: log,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function triggerFollowUpReminders(req: Request, res: Response) {
  try {
    await EmailAutomationService.checkAndSendFollowUpReminders();
    res.json({ success: true, message: 'Follow-up reminders checked and queued' });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function handleResendWebhook(req: Request, res: Response) {
  try {
    const { type, data } = req.body;

    if (!data?.email_id) {
      return res.status(200).json({ received: true });
    }

    const emailLog = await prisma.emailLog.findFirst({
      where: { providerMessageId: data.email_id },
    });

    if (emailLog) {
      if (type === 'email.delivered') {
        await prisma.emailLog.update({
          where: { id: emailLog.id },
          data: { status: EmailStatus.SENT, sentAt: new Date() },
        });
      } else if (type === 'email.bounced' || type === 'email.complained') {
        await prisma.emailLog.update({
          where: { id: emailLog.id },
          data: {
            status: EmailStatus.FAILED,
            failedAt: new Date(),
            errorMessage: `Provider event: ${type}`,
          },
        });
      }
    }

    res.status(200).json({ received: true });
  } catch (err: any) {
    console.error('[WEBHOOK ERROR]:', err.message);
    res.status(200).json({ received: true, error: err.message });
  }
}

import { test, describe, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { prisma } from '../src/config/database.js';
import { EmailProviderFactory, MockEmailProvider } from '../src/providers/email.provider.js';
import { EmailService } from '../src/services/email.service.js';
import { EmailTemplates } from '../src/templates/templates.js';
import { EmailStatus } from '@prisma/client';

describe('Phase 11: Email System & Automations', () => {
  const app = createApp();

  beforeEach(() => {
    // Ensure mock provider is active during tests
    EmailProviderFactory.setProvider(new MockEmailProvider());
  });

  describe('1. Email Templates Rendering', () => {
    test('should correctly render student inquiry parent acknowledgment template', () => {
      const template = EmailTemplates.studentInquiryParentAck({
        parentName: 'Ramesh Sharma',
        studentName: 'Aarav Sharma',
        studentClass: '8',
        program: 'Robotics & AI',
      });

      assert.ok(template.subject.includes('Aarav Sharma'));
      assert.ok(template.html.includes('Hello Ramesh Sharma'));
      assert.ok(template.html.includes('Class 8'));
      assert.ok(template.html.includes('Robotics &amp; AI'));
      assert.ok(template.html.includes('Swarnim Inotecs'));
      assert.ok(template.text.includes('Ramesh Sharma'));
    });

    test('should sanitize HTML inputs to prevent injection attacks', () => {
      const template = EmailTemplates.studentInquiryParentAck({
        parentName: '<script>alert(1)</script>Amit',
        studentName: '<b>Child</b>',
        studentClass: '10',
        program: 'Python <img src=x onerror=alert(1)>',
      });

      assert.ok(!template.html.includes('<script>'));
      assert.ok(template.html.includes('&lt;script&gt;'));
      assert.ok(template.html.includes('&lt;b&gt;Child&lt;/b&gt;'));
    });

    test('should render demo confirmation template with timing and venue', () => {
      const template = EmailTemplates.demoConfirmed({
        parentName: 'Sunita Verma',
        studentName: 'Riya Verma',
        program: 'Electronics & IoT',
        confirmedDateTime: 'Sunday, 11:00 AM',
        meetingLinkOrVenue: 'https://meet.google.com/xyz-abc',
      });

      assert.ok(template.subject.includes('Confirmed: Free Demo Session for Riya Verma'));
      assert.ok(template.html.includes('Sunday, 11:00 AM'));
      assert.ok(template.html.includes('https://meet.google.com/xyz-abc'));
    });

    test('should render manual admin email with customized message and sender signature', () => {
      const template = EmailTemplates.manualAdminEmail({
        recipientName: 'Kavita Patel',
        subject: 'Robotics Kit Delivery Update',
        messageBody: 'Your robotics kit has been dispatched via BlueDart.\nTracking number is BLU123456.',
        senderAdminName: 'Director of Academics',
      });

      assert.equal(template.subject, 'Robotics Kit Delivery Update');
      assert.ok(template.html.includes('Director of Academics'));
      assert.ok(template.html.includes('BLU123456'));
      assert.ok(template.html.includes('<br>'));
    });
  });

  describe('2. Email Service & Queue Processor', () => {
    test('should enqueue email into database with QUEUED status and process it', async () => {
      const log = await EmailService.queueEmail({
        recipientEmail: 'test.parent@example.com',
        recipientName: 'Test Parent',
        subject: 'Unit Test Email Queue',
        emailType: 'UNIT_TEST',
        htmlContent: '<p>Test email content</p>',
        textContent: 'Test email content',
      });

      assert.ok(log);
      assert.equal(log?.recipientEmail, 'test.parent@example.com');
      assert.equal(log?.status, EmailStatus.QUEUED);

      // Process the queue
      const count = await EmailService.processEmailQueue();
      assert.ok(count >= 1);

      // Verify the log status was updated to SENT
      const updated = await prisma.emailLog.findUnique({
        where: { id: log!.id },
      });
      assert.equal(updated?.status, EmailStatus.SENT);
      assert.ok(updated?.providerMessageId);
      assert.ok(updated?.sentAt);
    });

    test('should support manual retry for an email', async () => {
      const log = await prisma.emailLog.create({
        data: {
          recipientEmail: 'retry.lead@example.com',
          subject: 'Retry Test',
          emailType: 'UNIT_TEST_RETRY',
          status: EmailStatus.FAILED,
          errorMessage: 'Simulated network drop',
          attemptCount: 3,
        },
      });

      const retried = await EmailService.retryEmail(log.id);
      assert.equal(retried.status, EmailStatus.QUEUED);
      assert.equal(retried.attemptCount, 0);
      assert.equal(retried.errorMessage, null);
    });
  });

  describe('3. Webhook Handling', () => {
    test('should handle Resend delivered webhook and update log', async () => {
      const uniqueMsgId = `resend_msg_test_${Date.now()}`;
      const log = await prisma.emailLog.create({
        data: {
          recipientEmail: 'webhook.test@example.com',
          subject: 'Webhook Test',
          emailType: 'UNIT_TEST',
          status: EmailStatus.PROCESSING,
          providerMessageId: uniqueMsgId,
        },
      });

      const res = await request(app)
        .post('/api/v1/webhooks/email')
        .send({
          type: 'email.delivered',
          data: {
            email_id: uniqueMsgId,
          },
        });

      assert.equal(res.status, 200);
      assert.equal(res.body.received, true);

      const updated = await prisma.emailLog.findUnique({
        where: { id: log.id },
      });
      assert.equal(updated?.status, EmailStatus.SENT);
    });

    test('should handle Resend bounced webhook and mark email as FAILED', async () => {
      const uniqueBounceId = `resend_msg_bounce_${Date.now()}`;
      const log = await prisma.emailLog.create({
        data: {
          recipientEmail: 'bounce.test@example.com',
          subject: 'Bounce Test',
          emailType: 'UNIT_TEST',
          status: EmailStatus.SENT,
          providerMessageId: uniqueBounceId,
        },
      });

      const res = await request(app)
        .post('/api/v1/webhooks/email')
        .send({
          type: 'email.bounced',
          data: {
            email_id: uniqueBounceId,
          },
        });

      assert.equal(res.status, 200);

      const updated = await prisma.emailLog.findUnique({
        where: { id: log.id },
      });
      assert.equal(updated?.status, EmailStatus.FAILED);
      assert.ok(updated?.errorMessage?.includes('email.bounced'));
    });
  });
});

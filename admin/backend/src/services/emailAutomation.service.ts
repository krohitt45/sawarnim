import { EmailService } from './email.service.js';
import { EmailTemplates } from '../templates/templates.js';
import { env } from '../config/env.js';
import { prisma } from '../config/database.js';

export class EmailAutomationService {
  /**
   * Handle new Student Inquiry
   */
  static async onStudentInquiryCreated(inquiry: {
    id: string;
    parentName: string;
    studentName: string;
    email: string;
    phone: string;
    studentClass: string;
    interestedProgram: string;
    learningMode?: string | null;
    city?: string | null;
    message?: string | null;
  }) {
    try {
      // 1. Parent Acknowledgment
      const parentTemplate = EmailTemplates.studentInquiryParentAck({
        parentName: inquiry.parentName,
        studentName: inquiry.studentName,
        studentClass: inquiry.studentClass,
        program: inquiry.interestedProgram,
      });

      await EmailService.queueEmail({
        recipientEmail: inquiry.email,
        recipientName: inquiry.parentName,
        subject: parentTemplate.subject,
        emailType: 'STUDENT_INQUIRY_PARENT_ACK',
        relatedEntityType: 'STUDENT_INQUIRY',
        relatedEntityId: inquiry.id,
        htmlContent: parentTemplate.html,
        textContent: parentTemplate.text,
      });

      // 2. Admin Alert
      const adminTemplate = EmailTemplates.studentInquiryAdminAlert({
        id: inquiry.id,
        parentName: inquiry.parentName,
        studentName: inquiry.studentName,
        email: inquiry.email,
        phone: inquiry.phone,
        studentClass: inquiry.studentClass,
        program: inquiry.interestedProgram,
        learningMode: inquiry.learningMode,
        city: inquiry.city,
        message: inquiry.message,
      });

      await EmailService.queueEmail({
        recipientEmail: env.ADMIN_NOTIFICATION_EMAIL,
        recipientName: 'Swarnim Admin',
        subject: adminTemplate.subject,
        emailType: 'STUDENT_INQUIRY_ADMIN_ALERT',
        relatedEntityType: 'STUDENT_INQUIRY',
        relatedEntityId: inquiry.id,
        htmlContent: adminTemplate.html,
        textContent: adminTemplate.text,
      });
    } catch (err: any) {
      console.error('[EMAIL AUTOMATION ERROR] onStudentInquiryCreated failed:', err.message);
    }
  }

  /**
   * Handle new Demo Request
   */
  static async onDemoRequestCreated(demo: {
    id: string;
    parentName: string;
    studentName: string;
    email: string;
    phone: string;
    studentClass: string;
    interestedProgram: string;
    preferredMode?: string | null;
    preferredDay?: string | null;
    preferredTime?: string | null;
  }) {
    try {
      // 1. Parent Acknowledgment
      const parentTemplate = EmailTemplates.demoRequestParentAck({
        parentName: demo.parentName,
        studentName: demo.studentName,
        program: demo.interestedProgram,
        preferredMode: demo.preferredMode,
        preferredDay: demo.preferredDay,
        preferredTime: demo.preferredTime,
      });

      await EmailService.queueEmail({
        recipientEmail: demo.email,
        recipientName: demo.parentName,
        subject: parentTemplate.subject,
        emailType: 'DEMO_REQUEST_PARENT_ACK',
        relatedEntityType: 'DEMO_REQUEST',
        relatedEntityId: demo.id,
        htmlContent: parentTemplate.html,
        textContent: parentTemplate.text,
      });

      // 2. Admin Alert
      const adminTemplate = EmailTemplates.demoRequestAdminAlert({
        parentName: demo.parentName,
        studentName: demo.studentName,
        email: demo.email,
        phone: demo.phone,
        studentClass: demo.studentClass,
        program: demo.interestedProgram,
        preferredMode: demo.preferredMode,
        preferredDay: demo.preferredDay,
        preferredTime: demo.preferredTime,
      });

      await EmailService.queueEmail({
        recipientEmail: env.ADMIN_NOTIFICATION_EMAIL,
        recipientName: 'Swarnim Admin',
        subject: adminTemplate.subject,
        emailType: 'DEMO_REQUEST_ADMIN_ALERT',
        relatedEntityType: 'DEMO_REQUEST',
        relatedEntityId: demo.id,
        htmlContent: adminTemplate.html,
        textContent: adminTemplate.text,
      });
    } catch (err: any) {
      console.error('[EMAIL AUTOMATION ERROR] onDemoRequestCreated failed:', err.message);
    }
  }

  /**
   * Handle new School Partnership Inquiry
   */
  static async onSchoolInquiryCreated(school: {
    id: string;
    contactPerson: string;
    schoolName: string;
    email: string;
    phone: string;
    city?: string | null;
    interestedIn: string[];
    classes?: string | null;
    estimatedStudents?: string | null;
  }) {
    try {
      // 1. School Acknowledgment
      const schoolTemplate = EmailTemplates.schoolInquiryAck({
        contactPerson: school.contactPerson,
        schoolName: school.schoolName,
      });

      await EmailService.queueEmail({
        recipientEmail: school.email,
        recipientName: school.contactPerson,
        subject: schoolTemplate.subject,
        emailType: 'SCHOOL_INQUIRY_ACK',
        relatedEntityType: 'SCHOOL_INQUIRY',
        relatedEntityId: school.id,
        htmlContent: schoolTemplate.html,
        textContent: schoolTemplate.text,
      });

      // 2. Admin Alert
      const adminTemplate = EmailTemplates.schoolInquiryAdminAlert({
        contactPerson: school.contactPerson,
        schoolName: school.schoolName,
        email: school.email,
        phone: school.phone,
        city: school.city,
        interestedIn: school.interestedIn,
        classes: school.classes,
        estimatedStudents: school.estimatedStudents,
      });

      await EmailService.queueEmail({
        recipientEmail: env.ADMIN_NOTIFICATION_EMAIL,
        recipientName: 'Swarnim Admin',
        subject: adminTemplate.subject,
        emailType: 'SCHOOL_INQUIRY_ADMIN_ALERT',
        relatedEntityType: 'SCHOOL_INQUIRY',
        relatedEntityId: school.id,
        htmlContent: adminTemplate.html,
        textContent: adminTemplate.text,
      });
    } catch (err: any) {
      console.error('[EMAIL AUTOMATION ERROR] onSchoolInquiryCreated failed:', err.message);
    }
  }

  /**
   * Handle new Contact Message
   */
  static async onContactMessageCreated(contact: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    subject?: string | null;
    message: string;
  }) {
    try {
      // 1. User Acknowledgment
      const userTemplate = EmailTemplates.contactAck({
        name: contact.name,
        subject: contact.subject,
      });

      await EmailService.queueEmail({
        recipientEmail: contact.email,
        recipientName: contact.name,
        subject: userTemplate.subject,
        emailType: 'CONTACT_ACK',
        relatedEntityType: 'CONTACT_MESSAGE',
        relatedEntityId: contact.id,
        htmlContent: userTemplate.html,
        textContent: userTemplate.text,
      });

      // 2. Admin Alert
      const adminTemplate = EmailTemplates.contactAdminAlert({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        subject: contact.subject,
        message: contact.message,
      });

      await EmailService.queueEmail({
        recipientEmail: env.ADMIN_NOTIFICATION_EMAIL,
        recipientName: 'Swarnim Admin',
        subject: adminTemplate.subject,
        emailType: 'CONTACT_ADMIN_ALERT',
        relatedEntityType: 'CONTACT_MESSAGE',
        relatedEntityId: contact.id,
        htmlContent: adminTemplate.html,
        textContent: adminTemplate.text,
      });
    } catch (err: any) {
      console.error('[EMAIL AUTOMATION ERROR] onContactMessageCreated failed:', err.message);
    }
  }

  /**
   * Handle Demo Status Transitions (Confirmed, Rescheduled, Cancelled)
   */
  static async onDemoStatusChanged(params: {
    demoId: string;
    newStatus: string;
    confirmedDateTime?: string;
    meetingLinkOrVenue?: string;
    reason?: string;
    notes?: string;
  }) {
    try {
      const demo = await prisma.demoRequest.findUnique({
        where: { id: params.demoId },
      });

      if (!demo) return;

      if (params.newStatus === 'CONFIRMED') {
        const template = EmailTemplates.demoConfirmed({
          parentName: demo.parentName,
          studentName: demo.studentName,
          program: demo.interestedProgram,
          confirmedDateTime: params.confirmedDateTime || 'Upcoming Weekend Session',
          meetingLinkOrVenue: params.meetingLinkOrVenue || 'Live Video Classroom (Link will be sent on WhatsApp)',
          notes: params.notes,
        });

        await EmailService.queueEmail({
          recipientEmail: demo.email,
          recipientName: demo.parentName,
          subject: template.subject,
          emailType: 'DEMO_CONFIRMED',
          relatedEntityType: 'DEMO_REQUEST',
          relatedEntityId: demo.id,
          htmlContent: template.html,
          textContent: template.text,
        });
      } else if (params.newStatus === 'CANCELLED') {
        const template = EmailTemplates.demoCancelled({
          parentName: demo.parentName,
          studentName: demo.studentName,
          reason: params.reason,
        });

        await EmailService.queueEmail({
          recipientEmail: demo.email,
          recipientName: demo.parentName,
          subject: template.subject,
          emailType: 'DEMO_CANCELLED',
          relatedEntityType: 'DEMO_REQUEST',
          relatedEntityId: demo.id,
          htmlContent: template.html,
          textContent: template.text,
        });
      }
    } catch (err: any) {
      console.error('[EMAIL AUTOMATION ERROR] onDemoStatusChanged failed:', err.message);
    }
  }

  /**
   * Trigger reminders for scheduled follow-ups
   */
  static async checkAndSendFollowUpReminders() {
    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const pendingFollowUps = await prisma.inquiryFollowUp.findMany({
        where: {
          status: 'PENDING',
          followUpDate: { lte: todayStr },
        },
        include: {
          assignedAdmin: true,
        },
        take: 20,
      });

      for (const fu of pendingFollowUps) {
        const recipientEmail = fu.assignedAdmin?.email || env.ADMIN_NOTIFICATION_EMAIL;
        const adminName = fu.assignedAdmin?.name || 'Administrator';

        const template = EmailTemplates.followUpReminder({
          adminName,
          inquiryType: fu.inquiryType,
          leadName: `Inquiry #${fu.inquiryId.substring(0, 8)}`,
          leadContact: 'Check CRM for contact details',
          dueDate: fu.followUpDate,
          dueTime: fu.followUpTime,
          notes: fu.notes,
        });

        await EmailService.queueEmail({
          recipientEmail,
          recipientName: adminName,
          subject: template.subject,
          emailType: 'FOLLOW_UP_REMINDER',
          relatedEntityType: fu.inquiryType,
          relatedEntityId: fu.inquiryId,
          htmlContent: template.html,
          textContent: template.text,
        });
      }
    } catch (err: any) {
      console.error('[EMAIL AUTOMATION ERROR] checkAndSendFollowUpReminders failed:', err.message);
    }
  }
}

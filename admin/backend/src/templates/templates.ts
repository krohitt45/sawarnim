import { renderEmailLayout } from './emailLayout.js';

function sanitize(str?: string | null): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export const EmailTemplates = {
  // 1. Student Inquiry - Parent Acknowledgment
  studentInquiryParentAck: (data: {
    parentName: string;
    studentName: string;
    studentClass: string;
    program: string;
  }) => {
    const parentName = sanitize(data.parentName);
    const studentName = sanitize(data.studentName);
    const studentClass = sanitize(data.studentClass);
    const program = sanitize(data.program);

    const title = 'Thank you for your interest in Swarnim Inotecs';
    const contentHtml = `
      <div class="badge">Application Received</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Hello ${parentName},</h2>
      <p>Thank you for reaching out to <strong>Swarnim Inotecs</strong>! We have received your inquiry for <strong>${studentName}</strong> (Class ${studentClass}).</p>
      
      <p>Our academic counselors are reviewing your requested program track and will contact you within <strong>24 business hours</strong> to guide you through the curriculum, schedule, and next steps.</p>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">Student Name:</span> <span class="info-value">${studentName}</span></div>
        <div class="info-row"><span class="info-label">Class:</span> <span class="info-value">Class ${studentClass}</span></div>
        <div class="info-row"><span class="info-label">Selected Track:</span> <span class="info-value">${program}</span></div>
      </div>

      <p>At Swarnim Inotecs, we believe children learn best by making, experimenting, and innovating. We look forward to welcoming ${studentName} into our hands-on tech cohort!</p>
      
      <p style="margin-bottom: 0;">Warm regards,<br><strong>Admissions Team</strong><br>Swarnim Inotecs</p>
    `;

    const textContent = `Hello ${parentName},\n\nThank you for reaching out to Swarnim Inotecs! We have received your inquiry for ${studentName} (Class ${studentClass}) regarding ${program}.\n\nOur academic counselors will get in touch with you within 24 business hours.\n\nWarm regards,\nSwarnim Inotecs Team\nhttps://sawarnim.vercel.app`;

    return {
      subject: `Swarnim Inotecs: Enrollment Inquiry Received for ${data.studentName}`,
      html: renderEmailLayout({ title, contentHtml, preheader: `Inquiry confirmation for ${studentName}` }),
      text: textContent,
    };
  },

  // 2. Student Inquiry - Admin Alert
  studentInquiryAdminAlert: (data: {
    id: string;
    parentName: string;
    studentName: string;
    email: string;
    phone: string;
    studentClass: string;
    program: string;
    learningMode?: string | null;
    city?: string | null;
    message?: string | null;
  }) => {
    const title = `New Student Lead: ${sanitize(data.studentName)}`;
    const contentHtml = `
      <div class="badge" style="background-color: #FEF3C7; color: #92400E;">New Student Lead</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">New Enrollment Inquiry Received</h2>
      <p>A new student lead has been registered through the public website:</p>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">Parent Name:</span> <span class="info-value">${sanitize(data.parentName)}</span></div>
        <div class="info-row"><span class="info-label">Student Name:</span> <span class="info-value">${sanitize(data.studentName)}</span></div>
        <div class="info-row"><span class="info-label">Class:</span> <span class="info-value">Class ${sanitize(data.studentClass)}</span></div>
        <div class="info-row"><span class="info-label">Program:</span> <span class="info-value">${sanitize(data.program)}</span></div>
        <div class="info-row"><span class="info-label">Phone:</span> <span class="info-value">${sanitize(data.phone)}</span></div>
        <div class="info-row"><span class="info-label">Email:</span> <span class="info-value">${sanitize(data.email)}</span></div>
        ${data.city ? `<div class="info-row"><span class="info-label">City:</span> <span class="info-value">${sanitize(data.city)}</span></div>` : ''}
        ${data.learningMode ? `<div class="info-row"><span class="info-label">Mode:</span> <span class="info-value">${sanitize(data.learningMode)}</span></div>` : ''}
        ${data.message ? `<div class="info-row"><span class="info-label">Notes:</span> <span class="info-value">${sanitize(data.message)}</span></div>` : ''}
      </div>

      <p><a href="https://sawarnim.vercel.app/admin/inquiries/students" class="btn">View in CRM Dashboard &rarr;</a></p>
    `;

    return {
      subject: `[Lead Alert] New Student Inquiry: ${data.studentName} (Class ${data.studentClass}) - ${data.program}`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `New Student Inquiry:\nParent: ${data.parentName}\nStudent: ${data.studentName} (Class ${data.studentClass})\nPhone: ${data.phone}\nEmail: ${data.email}\nProgram: ${data.program}\n\nView details in Admin Dashboard.`,
    };
  },

  // 3. Demo Request - Parent Acknowledgment
  demoRequestParentAck: (data: {
    parentName: string;
    studentName: string;
    program: string;
    preferredMode?: string | null;
    preferredDay?: string | null;
    preferredTime?: string | null;
  }) => {
    const parentName = sanitize(data.parentName);
    const studentName = sanitize(data.studentName);
    const program = sanitize(data.program);
    const preferredMode = sanitize(data.preferredMode || 'Online / Offline');
    const preferredDay = sanitize(data.preferredDay || 'To be confirmed');
    const preferredTime = sanitize(data.preferredTime || 'To be confirmed');

    const title = 'Free Demo Session Request Received';
    const contentHtml = `
      <div class="badge" style="background-color: #DCFCE7; color: #166534;">Demo Requested</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Hello ${parentName},</h2>
      <p>Thank you for requesting a <strong>Free Hands-On Demo Session</strong> for <strong>${studentName}</strong>!</p>
      
      <p>In this 45-minute live interactive session, ${studentName} will write real code, explore robotics concepts, and build a working mini-project with one of our master instructors.</p>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">Student:</span> <span class="info-value">${studentName}</span></div>
        <div class="info-row"><span class="info-label">Program:</span> <span class="info-value">${program}</span></div>
        <div class="info-row"><span class="info-label">Preferred Mode:</span> <span class="info-value">${preferredMode}</span></div>
        <div class="info-row"><span class="info-label">Preferred Time:</span> <span class="info-value">${preferredDay} ${preferredTime}</span></div>
      </div>

      <p>Our team will contact you shortly to confirm the scheduled time slot and send the meeting link.</p>
      
      <p style="margin-bottom: 0;">Excited to build together,<br><strong>Swarnim Inotecs Team</strong></p>
    `;

    return {
      subject: `Free Demo Session Requested for ${data.studentName} | Swarnim Inotecs`,
      html: renderEmailLayout({ title, contentHtml, preheader: `Free demo session request for ${studentName}` }),
      text: `Hello ${parentName},\n\nWe received your request for a Free Demo Session for ${studentName} in ${program}.\nPreferred time: ${preferredDay} ${preferredTime}.\nWe will call you to confirm your slot.\n\nSwarnim Inotecs Team`,
    };
  },

  // 4. Demo Request - Admin Alert
  demoRequestAdminAlert: (data: {
    parentName: string;
    studentName: string;
    email: string;
    phone: string;
    studentClass: string;
    program: string;
    preferredMode?: string | null;
    preferredDay?: string | null;
    preferredTime?: string | null;
  }) => {
    const title = `New Demo Request: ${sanitize(data.studentName)}`;
    const contentHtml = `
      <div class="badge" style="background-color: #DCFCE7; color: #166534;">Action Required</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Free Demo Request Received</h2>
      <p>A parent has requested a free live demo session:</p>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">Parent:</span> <span class="info-value">${sanitize(data.parentName)}</span></div>
        <div class="info-row"><span class="info-label">Student:</span> <span class="info-value">${sanitize(data.studentName)} (Class ${sanitize(data.studentClass)})</span></div>
        <div class="info-row"><span class="info-label">Program:</span> <span class="info-value">${sanitize(data.program)}</span></div>
        <div class="info-row"><span class="info-label">Phone:</span> <span class="info-value">${sanitize(data.phone)}</span></div>
        <div class="info-row"><span class="info-label">Email:</span> <span class="info-value">${sanitize(data.email)}</span></div>
        <div class="info-row"><span class="info-label">Slot:</span> <span class="info-value">${sanitize(data.preferredDay || '')} ${sanitize(data.preferredTime || '')} (${sanitize(data.preferredMode || '')})</span></div>
      </div>

      <p><a href="https://sawarnim.vercel.app/admin/inquiries/demos" class="btn">Confirm Demo in CRM &rarr;</a></p>
    `;

    return {
      subject: `[Demo Alert] Demo Requested: ${data.studentName} (Class ${data.studentClass}) - ${data.program}`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `Demo Requested:\nParent: ${data.parentName}\nStudent: ${data.studentName}\nPhone: ${data.phone}\nProgram: ${data.program}\nSlot: ${data.preferredDay} ${data.preferredTime}`,
    };
  },

  // 5. Demo Confirmed (to Parent)
  demoConfirmed: (data: {
    parentName: string;
    studentName: string;
    program: string;
    confirmedDateTime: string;
    meetingLinkOrVenue: string;
    notes?: string | null;
  }) => {
    const parentName = sanitize(data.parentName);
    const studentName = sanitize(data.studentName);
    const title = 'Demo Session Confirmed!';
    const contentHtml = `
      <div class="badge" style="background-color: #DCFCE7; color: #166534;">Confirmed &bull; Ready to Build</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Your Demo Session is Confirmed!</h2>
      <p>Hello ${parentName}, we are pleased to confirm the free live hands-on demo session for <strong>${studentName}</strong>.</p>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">Student:</span> <span class="info-value">${studentName}</span></div>
        <div class="info-row"><span class="info-label">Program:</span> <span class="info-value">${sanitize(data.program)}</span></div>
        <div class="info-row"><span class="info-label">Date & Time:</span> <span class="info-value" style="color: #2563EB; font-weight: 700;">${sanitize(data.confirmedDateTime)}</span></div>
        <div class="info-row"><span class="info-label">Join Link / Venue:</span> <span class="info-value">${sanitize(data.meetingLinkOrVenue)}</span></div>
        ${data.notes ? `<div class="info-row"><span class="info-label">Special Instructions:</span> <span class="info-value">${sanitize(data.notes)}</span></div>` : ''}
      </div>

      <p><strong>Preparation checklist for ${studentName}:</strong></p>
      <ul style="color: #475569; padding-left: 20px;">
        <li>Laptop or desktop computer with Chrome browser installed.</li>
        <li>Stable internet connection and working microphone/webcam.</li>
        <li>Curiosity and passion to build something exciting!</li>
      </ul>

      <p style="margin-bottom: 0;">See you in the session,<br><strong>Instructor Team</strong><br>Swarnim Inotecs</p>
    `;

    return {
      subject: `Confirmed: Free Demo Session for ${data.studentName} on ${data.confirmedDateTime}`,
      html: renderEmailLayout({ title, contentHtml, preheader: `Your session on ${data.confirmedDateTime} is confirmed!` }),
      text: `Hello ${parentName},\n\nYour demo session for ${studentName} is confirmed for ${data.confirmedDateTime}.\nLocation / Link: ${data.meetingLinkOrVenue}\n\nSee you there!\nSwarnim Inotecs`,
    };
  },

  // 6. Demo Rescheduled (to Parent)
  demoRescheduled: (data: {
    parentName: string;
    studentName: string;
    newDateTime: string;
    reason?: string | null;
  }) => {
    const parentName = sanitize(data.parentName);
    const studentName = sanitize(data.studentName);
    const title = 'Demo Session Rescheduled';
    const contentHtml = `
      <div class="badge" style="background-color: #FEF3C7; color: #92400E;">Schedule Updated</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Demo Session Rescheduled</h2>
      <p>Hello ${parentName}, your demo session for <strong>${studentName}</strong> has been updated to the following time slot:</p>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">Student:</span> <span class="info-value">${studentName}</span></div>
        <div class="info-row"><span class="info-label">New Date & Time:</span> <span class="info-value" style="color: #2563EB; font-weight: 700;">${sanitize(data.newDateTime)}</span></div>
        ${data.reason ? `<div class="info-row"><span class="info-label">Reason:</span> <span class="info-value">${sanitize(data.reason)}</span></div>` : ''}
      </div>

      <p>If this new timing does not work for you, simply reply to this email or reach us at <a href="mailto:contact@swarniminotecs.com">contact@swarniminotecs.com</a>.</p>
      
      <p style="margin-bottom: 0;">Warm regards,<br><strong>Swarnim Inotecs</strong></p>
    `;

    return {
      subject: `Rescheduled: Demo Session for ${data.studentName} is now on ${data.newDateTime}`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `Hello ${parentName},\n\nYour demo session for ${studentName} has been rescheduled to ${data.newDateTime}.\n\nSwarnim Inotecs`,
    };
  },

  // 7. Demo Cancelled (to Parent)
  demoCancelled: (data: {
    parentName: string;
    studentName: string;
    reason?: string | null;
  }) => {
    const parentName = sanitize(data.parentName);
    const studentName = sanitize(data.studentName);
    const title = 'Demo Session Cancelled';
    const contentHtml = `
      <div class="badge" style="background-color: #FEE2E2; color: #991B1B;">Cancelled</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Demo Session Cancelled</h2>
      <p>Hello ${parentName}, your demo session for <strong>${studentName}</strong> has been cancelled.</p>
      
      ${data.reason ? `<div class="info-card"><div class="info-row"><span class="info-label">Note:</span> <span class="info-value">${sanitize(data.reason)}</span></div></div>` : ''}

      <p>Would you like to book a different slot? You can request a new demo session anytime on our website.</p>
      <p><a href="https://sawarnim.vercel.app/#demo-form" class="btn">Book Another Demo Slot &rarr;</a></p>
      
      <p style="margin-bottom: 0;">Warm regards,<br><strong>Swarnim Inotecs</strong></p>
    `;

    return {
      subject: `Cancelled: Demo Session for ${data.studentName}`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `Hello ${parentName},\n\nYour demo session for ${studentName} has been cancelled.\n${data.reason ? `Reason: ${data.reason}\n` : ''}You can re-book anytime at https://sawarnim.vercel.app`,
    };
  },

  // 8. School Inquiry - School Acknowledgment
  schoolInquiryAck: (data: {
    contactPerson: string;
    schoolName: string;
  }) => {
    const contactPerson = sanitize(data.contactPerson);
    const schoolName = sanitize(data.schoolName);
    const title = 'School Partnership Inquiry Received';
    const contentHtml = `
      <div class="badge">Institutional Partnership</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Dear ${contactPerson},</h2>
      <p>Thank you for connecting with <strong>Swarnim Inotecs</strong> regarding an institutional technology partnership for <strong>${schoolName}</strong>.</p>
      
      <p>We empower leading schools across India with turn-key STEM & Robotics Labs, NEP 2020-aligned computer curricula, certified instructor training, and student hackathons.</p>
      
      <p>Our Institutional Partnerships Director will connect with you within <strong>1 business day</strong> to share our institutional deck and discuss a tailored proposal for ${schoolName}.</p>
      
      <p style="margin-bottom: 0;">Warm regards,<br><strong>Institutional Partnerships Team</strong><br>Swarnim Inotecs</p>
    `;

    return {
      subject: `Swarnim Inotecs Partnership Inquiry: ${data.schoolName}`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `Dear ${contactPerson},\n\nThank you for reaching out regarding a partnership with ${schoolName}.\nOur Institutional Partnerships team will connect with you within 1 business day.\n\nSwarnim Inotecs Team`,
    };
  },

  // 9. School Inquiry - Admin Alert
  schoolInquiryAdminAlert: (data: {
    contactPerson: string;
    schoolName: string;
    email: string;
    phone: string;
    city?: string | null;
    interestedIn: string[];
    classes?: string | null;
    estimatedStudents?: string | null;
  }) => {
    const title = `School Lead: ${sanitize(data.schoolName)}`;
    const contentHtml = `
      <div class="badge" style="background-color: #E0E7FF; color: #3730A3;">Institutional Lead</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">New School Partnership Inquiry</h2>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">School:</span> <span class="info-value">${sanitize(data.schoolName)}</span></div>
        <div class="info-row"><span class="info-label">Contact Person:</span> <span class="info-value">${sanitize(data.contactPerson)}</span></div>
        <div class="info-row"><span class="info-label">Email:</span> <span class="info-value">${sanitize(data.email)}</span></div>
        <div class="info-row"><span class="info-label">Phone:</span> <span class="info-value">${sanitize(data.phone)}</span></div>
        ${data.city ? `<div class="info-row"><span class="info-label">City:</span> <span class="info-value">${sanitize(data.city)}</span></div>` : ''}
        <div class="info-row"><span class="info-label">Interested In:</span> <span class="info-value">${data.interestedIn.map(sanitize).join(', ')}</span></div>
        ${data.classes ? `<div class="info-row"><span class="info-label">Target Classes:</span> <span class="info-value">${sanitize(data.classes)}</span></div>` : ''}
        ${data.estimatedStudents ? `<div class="info-row"><span class="info-label">Est. Students:</span> <span class="info-value">${sanitize(data.estimatedStudents)}</span></div>` : ''}
      </div>

      <p><a href="https://sawarnim.vercel.app/admin/inquiries/schools" class="btn">View in CRM &rarr;</a></p>
    `;

    return {
      subject: `[Institutional Lead] ${data.schoolName} - ${data.contactPerson}`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `New School Inquiry:\nSchool: ${data.schoolName}\nContact: ${data.contactPerson}\nPhone: ${data.phone}\nEmail: ${data.email}\nInterested: ${data.interestedIn.join(', ')}`,
    };
  },

  // 10. Contact Message - User Acknowledgment
  contactAck: (data: {
    name: string;
    subject?: string | null;
  }) => {
    const name = sanitize(data.name);
    const title = 'Message Received - Swarnim Inotecs';
    const contentHtml = `
      <div class="badge">Message Received</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Hello ${name},</h2>
      <p>Thank you for contacting Swarnim Inotecs! We have safely received your message${data.subject ? ` regarding "<strong>${sanitize(data.subject)}</strong>"` : ''}.</p>
      
      <p>Our support team will review your message and reply as soon as possible.</p>
      
      <p style="margin-bottom: 0;">Warm regards,<br><strong>Swarnim Inotecs Team</strong></p>
    `;

    return {
      subject: `We've received your message | Swarnim Inotecs`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `Hello ${name},\n\nThank you for reaching out to Swarnim Inotecs. We have received your message and will get back to you shortly.\n\nSwarnim Inotecs Team`,
    };
  },

  // 11. Contact Message - Admin Alert
  contactAdminAlert: (data: {
    name: string;
    email: string;
    phone?: string | null;
    subject?: string | null;
    message: string;
  }) => {
    const title = 'New Contact Message';
    const contentHtml = `
      <div class="badge">Website Contact</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">New Contact Form Submission</h2>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">From:</span> <span class="info-value">${sanitize(data.name)}</span></div>
        <div class="info-row"><span class="info-label">Email:</span> <span class="info-value">${sanitize(data.email)}</span></div>
        ${data.phone ? `<div class="info-row"><span class="info-label">Phone:</span> <span class="info-value">${sanitize(data.phone)}</span></div>` : ''}
        ${data.subject ? `<div class="info-row"><span class="info-label">Subject:</span> <span class="info-value">${sanitize(data.subject)}</span></div>` : ''}
        <div class="info-row" style="margin-top: 10px;"><span class="info-label">Message:</span><br><p style="margin: 5px 0 0 0; color: #334155; white-space: pre-wrap;">${sanitize(data.message)}</p></div>
      </div>

      <p><a href="https://sawarnim.vercel.app/admin/inquiries/contacts" class="btn">View in CRM &rarr;</a></p>
    `;

    return {
      subject: `[Contact Form] ${data.subject || 'New Message'} from ${data.name}`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `New Contact Submission:\nFrom: ${data.name} (${data.email})\nPhone: ${data.phone || 'N/A'}\nSubject: ${data.subject || 'N/A'}\nMessage:\n${data.message}`,
    };
  },

  // 12. Follow-Up Reminder (for Admins)
  followUpReminder: (data: {
    adminName: string;
    inquiryType: string;
    leadName: string;
    leadContact: string;
    dueDate: string;
    dueTime?: string | null;
    notes?: string | null;
  }) => {
    const title = 'Follow-Up Due Reminder';
    const contentHtml = `
      <div class="badge" style="background-color: #FEE2E2; color: #991B1B;">Follow-Up Due</div>
      <h2 style="margin-top: 0; color: #0B1F4B;">Hello ${sanitize(data.adminName)},</h2>
      <p>This is an automated reminder that you have a scheduled follow-up due:</p>
      
      <div class="info-card">
        <div class="info-row"><span class="info-label">Lead Name:</span> <span class="info-value">${sanitize(data.leadName)}</span></div>
        <div class="info-row"><span class="info-label">Type:</span> <span class="info-value">${sanitize(data.inquiryType)}</span></div>
        <div class="info-row"><span class="info-label">Contact:</span> <span class="info-value">${sanitize(data.leadContact)}</span></div>
        <div class="info-row"><span class="info-label">Scheduled Date:</span> <span class="info-value" style="color: #DC2626; font-weight: 700;">${sanitize(data.dueDate)} ${sanitize(data.dueTime || '')}</span></div>
        ${data.notes ? `<div class="info-row"><span class="info-label">Notes:</span> <span class="info-value">${sanitize(data.notes)}</span></div>` : ''}
      </div>

      <p><a href="https://sawarnim.vercel.app/admin/follow-ups" class="btn">Open Follow-Ups Manager &rarr;</a></p>
    `;

    return {
      subject: `[CRM Reminder] Follow-up due for ${data.leadName} (${data.dueDate})`,
      html: renderEmailLayout({ title, contentHtml }),
      text: `Follow-up reminder for ${data.leadName} (${data.inquiryType}) due on ${data.dueDate} ${data.dueTime || ''}.\nNotes: ${data.notes || 'None'}`,
    };
  },

  // 13. Manual Admin Email (from Inquiry Details)
  manualAdminEmail: (data: {
    recipientName: string;
    subject: string;
    messageBody: string;
    senderAdminName?: string;
  }) => {
    const recipientName = sanitize(data.recipientName);
    const title = data.subject;
    // preserve line breaks in custom message
    const formattedBody = sanitize(data.messageBody).replace(/\n/g, '<br>');

    const contentHtml = `
      <h2 style="margin-top: 0; color: #0B1F4B;">Hello ${recipientName},</h2>
      <div style="font-size: 15px; line-height: 1.7; color: #334155;">
        ${formattedBody}
      </div>
      
      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #E2E8F0;">
        <p style="margin: 0; color: #64748B; font-size: 14px;">
          Warm regards,<br>
          <strong style="color: #0B1F4B;">${sanitize(data.senderAdminName || 'Admissions Team')}</strong><br>
          Swarnim Inotecs &bull; Classes 6–12 Technology Education
        </p>
      </div>
    `;

    return {
      subject: data.subject,
      html: renderEmailLayout({ title, contentHtml }),
      text: `Hello ${data.recipientName},\n\n${data.messageBody}\n\nWarm regards,\n${data.senderAdminName || 'Admissions Team'}\nSwarnim Inotecs`,
    };
  },
};

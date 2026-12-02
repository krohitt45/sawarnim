export interface EnrollmentInquiryPayload {
  parentName: string;
  email: string;
  phoneNumber: string;
  studentName: string;
  currentClass: string;
  schoolName?: string;
  city?: string;
  programInterest: string;
  preferredMode?: string;
  message?: string;
  consentAccepted: boolean;
  submittedAt: string;
}

export interface DemoRequestPayload {
  parentName: string;
  studentName: string;
  studentClass: string;
  email: string;
  phoneNumber: string;
  city: string;
  interestedProgram: string;
  preferredMode: string;
  preferredDay: string;
  preferredTime: string;
  additionalMessage?: string;
  submittedAt: string;
}

export type FamilySubmissionResult =
  | {
      mode: 'live';
      status: 'submitted';
      title: string;
      message: string;
    }
  | {
      mode: 'preview';
      status: 'not_connected';
      title: string;
      message: string;
    }
  | {
      mode: 'live';
      status: 'error';
      title: string;
      message: string;
    };

export function getEnrollmentEndpoint(): string {
  const configured = import.meta.env.VITE_ENROLLMENT_INQUIRY_ENDPOINT;
  return typeof configured === 'string' ? configured.trim() : '';
}

export function isLiveEnrollmentEnabled(): boolean {
  return getEnrollmentEndpoint().length > 0;
}

export function getDemoRequestEndpoint(): string {
  const configured = import.meta.env.VITE_DEMO_REQUEST_ENDPOINT;
  return typeof configured === 'string' ? configured.trim() : '';
}

export function isLiveDemoRequestEnabled(): boolean {
  return getDemoRequestEndpoint().length > 0;
}

/**
 * Clean submission service abstraction for Student/Parent Enrollment Inquiries (/enroll).
 * - Posts JSON to VITE_ENROLLMENT_INQUIRY_ENDPOINT when configured and reports success
 *   only on an HTTP 2xx response.
 * - Operates in transparent demo/preview mode when no backend endpoint is configured
 *   so the UI never falsely claims an inquiry was transmitted to a server.
 */
export async function submitEnrollmentInquiry(
  payload: EnrollmentInquiryPayload,
): Promise<FamilySubmissionResult> {
  const endpoint = getEnrollmentEndpoint();
  await new Promise((resolve) => window.setTimeout(resolve, 420));

  if (!endpoint) {
    return {
      mode: 'preview',
      status: 'not_connected',
      title: 'Inquiry Validated — Demo Mode Active',
      message:
        'Your enrollment inquiry details passed validation, but no live backend submission endpoint is connected yet. No personal information was transmitted to an external server.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        mode: 'live',
        status: 'error',
        title: 'Unable to Submit Inquiry',
        message: `The submission service responded with status ${response.status}. Please check your details and try again shortly.`,
      };
    }

    return {
      mode: 'live',
      status: 'submitted',
      title: 'Enrollment Inquiry Recorded',
      message:
        'Thank you. Your enrollment inquiry has been recorded so our team can review the student’s class and program interest and follow up.',
    };
  } catch {
    return {
      mode: 'live',
      status: 'error',
      title: 'Connection Error',
      message:
        'We could not reach the inquiry submission service due to a network error. Please verify your connection and try again.',
    };
  }
}

/**
 * Clean submission service abstraction for Free Demo Requests (/book-demo).
 * - Posts JSON to VITE_DEMO_REQUEST_ENDPOINT when configured.
 * - Never claims "Demo Confirmed" because availability must be confirmed by a team member.
 * - Operates in transparent demo/preview mode when no endpoint is configured.
 */
export async function submitDemoRequest(
  payload: DemoRequestPayload,
): Promise<FamilySubmissionResult> {
  const endpoint = getDemoRequestEndpoint();
  await new Promise((resolve) => window.setTimeout(resolve, 420));

  if (!endpoint) {
    return {
      mode: 'preview',
      status: 'not_connected',
      title: 'Demo Request Validated — Demo Mode Active',
      message:
        'Your preferred demo details passed validation, but no live scheduling or inquiry backend is connected yet. This is not a confirmed appointment and no data was sent to an external server.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        mode: 'live',
        status: 'error',
        title: 'Unable to Record Demo Request',
        message: `The demo request service responded with status ${response.status}. Please try again shortly.`,
      };
    }

    return {
      mode: 'live',
      status: 'submitted',
      title: 'Your Demo Request Has Been Recorded',
      message:
        'Thank you. Your preferred day and time window have been recorded. Please note this is not a confirmed appointment—a team member will review availability and follow up.',
    };
  } catch {
    return {
      mode: 'live',
      status: 'error',
      title: 'Connection Error',
      message:
        'We could not reach the demo request service due to a network error. Please verify your connection and try again.',
    };
  }
}

export function formatEnrollmentSummaryText(payload: EnrollmentInquiryPayload): string {
  const lines = [
    'Swarnim Inotecs — Enrollment Inquiry Summary',
    `Parent / Guardian: ${payload.parentName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phoneNumber}`,
    `Student Name: ${payload.studentName}`,
    `Current Class: ${payload.currentClass}`,
    payload.schoolName ? `School Name: ${payload.schoolName}` : null,
    payload.city ? `City: ${payload.city}` : null,
    `Program Interest: ${payload.programInterest}`,
    payload.preferredMode ? `Preferred Learning Mode: ${payload.preferredMode}` : null,
    payload.message ? `Message: ${payload.message}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}

export function formatDemoSummaryText(payload: DemoRequestPayload): string {
  const lines = [
    'Swarnim Inotecs — Free Demo Request Summary',
    `Parent / Guardian: ${payload.parentName}`,
    `Student Name: ${payload.studentName}`,
    `Student Class: ${payload.studentClass}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phoneNumber}`,
    `City: ${payload.city}`,
    `Interested Program: ${payload.interestedProgram}`,
    `Preferred Mode: ${payload.preferredMode}`,
    `Preferred Day: ${payload.preferredDay}`,
    `Preferred Time: ${payload.preferredTime}`,
    payload.additionalMessage ? `Additional Message: ${payload.additionalMessage}` : null,
    'Note: Availability must be confirmed separately by the Swarnim Inotecs team.',
  ].filter(Boolean);

  return lines.join('\n');
}

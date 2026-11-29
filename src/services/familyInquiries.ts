export interface EnrollmentInquiryPayload {
  parentName: string;
  email: string;
  phone: string;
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
  phone: string;
  city?: string;
  interestedProgram: string;
  preferredMode?: string;
  preferredDay?: string;
  preferredTime?: string;
  message?: string;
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

export function getDemoRequestEndpoint(): string {
  const configured = import.meta.env.VITE_DEMO_REQUEST_ENDPOINT;
  return typeof configured === 'string' ? configured.trim() : '';
}

export function isLiveEnrollmentEnabled(): boolean {
  return getEnrollmentEndpoint().length > 0;
}

export function isLiveDemoRequestEnabled(): boolean {
  return getDemoRequestEndpoint().length > 0;
}

/**
 * Clean submission service abstraction for Student/Parent Enrollment Inquiries (/enroll).
 * - Posts JSON to VITE_ENROLLMENT_INQUIRY_ENDPOINT when configured.
 * - Operates transparently in preview mode when unconfigured and never claims false delivery.
 */
export async function submitEnrollmentInquiry(
  payload: EnrollmentInquiryPayload,
): Promise<FamilySubmissionResult> {
  const endpoint = getEnrollmentEndpoint();
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  if (!endpoint) {
    return {
      mode: 'preview',
      status: 'not_connected',
      title: 'Enrollment Inquiry Validated — Preview Mode',
      message:
        'Your inquiry details passed validation, but no live backend submission endpoint is currently connected to this website. No information was sent to an external server.',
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
        title: 'Unable to Send Inquiry',
        message: `The submission service responded with status ${response.status}. Please try again shortly.`,
      };
    }

    return {
      mode: 'live',
      status: 'submitted',
      title: 'Enrollment Inquiry Recorded',
      message:
        'Thank you. Your enrollment inquiry has been recorded so our team can review your details and follow up with relevant program information.',
    };
  } catch {
    return {
      mode: 'live',
      status: 'error',
      title: 'Network Error',
      message:
        'We could not reach the inquiry submission service. Please check your internet connection and try again.',
    };
  }
}

/**
 * Clean submission service abstraction for Free Demo Requests (/book-demo).
 * - Posts JSON to VITE_DEMO_REQUEST_ENDPOINT when configured.
 * - Never displays "Demo Confirmed" because availability must be confirmed by a team member.
 * - Operates transparently in preview mode when unconfigured.
 */
export async function submitDemoRequest(
  payload: DemoRequestPayload,
): Promise<FamilySubmissionResult> {
  const endpoint = getDemoRequestEndpoint();
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  if (!endpoint) {
    return {
      mode: 'preview',
      status: 'not_connected',
      title: 'Demo Request Validated — Preview Mode',
      message:
        'Your demo preferences passed validation, but no live scheduling or backend endpoint is connected yet. This is not a confirmed appointment and no data was sent to an external server.',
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
        'Thank you for sharing your preferred day and time. Please note this is a request rather than a confirmed appointment—a team member will review your preferences and confirm availability.',
    };
  } catch {
    return {
      mode: 'live',
      status: 'error',
      title: 'Network Error',
      message:
        'We could not reach the demo request service. Please check your connection and try again.',
    };
  }
}

export function formatEnrollmentSummary(payload: EnrollmentInquiryPayload): string {
  return [
    'Swarnim Inotecs — Enrollment Inquiry',
    `Parent / Guardian: ${payload.parentName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Student Name: ${payload.studentName}`,
    `Current Class: ${payload.currentClass}`,
    payload.schoolName ? `School Name: ${payload.schoolName}` : null,
    payload.city ? `City: ${payload.city}` : null,
    `Program Interest: ${payload.programInterest}`,
    payload.preferredMode ? `Preferred Mode: ${payload.preferredMode}` : null,
    payload.message ? `Message: ${payload.message}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatDemoRequestSummary(payload: DemoRequestPayload): string {
  return [
    'Swarnim Inotecs — Free Demo Request (Availability Subject to Confirmation)',
    `Parent / Guardian: ${payload.parentName}`,
    `Student Name: ${payload.studentName}`,
    `Student Class: ${payload.studentClass}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    payload.city ? `City: ${payload.city}` : null,
    `Interested Program: ${payload.interestedProgram}`,
    payload.preferredMode ? `Preferred Mode: ${payload.preferredMode}` : null,
    payload.preferredDay ? `Preferred Day: ${payload.preferredDay}` : null,
    payload.preferredTime ? `Preferred Time: ${payload.preferredTime}` : null,
    payload.message ? `Additional Message: ${payload.message}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

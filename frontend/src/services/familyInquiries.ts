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
  if (import.meta.env.VITE_ENROLLMENT_INQUIRY_ENDPOINT) {
    return import.meta.env.VITE_ENROLLMENT_INQUIRY_ENDPOINT.trim();
  }
  const base = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:5000/api/v1' : '/api/v1');
  return `${base.replace(/\/+$/, '')}/inquiries`;
}

export function getDemoRequestEndpoint(): string {
  if (import.meta.env.VITE_DEMO_REQUEST_ENDPOINT) {
    return import.meta.env.VITE_DEMO_REQUEST_ENDPOINT.trim();
  }
  const base = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:5000/api/v1' : '/api/v1');
  return `${base.replace(/\/+$/, '')}/demo-requests`;
}

export function isLiveEnrollmentEnabled(): boolean {
  return true;
}

export function isLiveDemoRequestEnabled(): boolean {
  return true;
}

/**
 * Clean submission service abstraction for Student/Parent Enrollment Inquiries (/enroll).
 * - Posts JSON to backend REST API endpoint.
 * - Operates transparently and surfaces server confirmation and validation messages.
 */
export async function submitEnrollmentInquiry(
  payload: EnrollmentInquiryPayload,
): Promise<FamilySubmissionResult> {
  const endpoint = getEnrollmentEndpoint();
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  const bodyData = {
    parentName: payload.parentName,
    studentName: payload.studentName,
    email: payload.email,
    phone: payload.phone,
    studentClass: payload.currentClass,
    schoolName: payload.schoolName,
    city: payload.city,
    interestedProgram: payload.programInterest,
    learningMode: payload.preferredMode,
    message: payload.message,
    consent: payload.consentAccepted,
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(bodyData),
    });

    const resJson = await response.json().catch(() => null);

    if (!response.ok) {
      const errMsg = resJson?.message || (resJson?.errors ? resJson.errors.map((e: any) => e.message).join(' ') : null);
      return {
        mode: 'live',
        status: 'error',
        title: 'Unable to Send Inquiry',
        message: errMsg || `The submission service responded with status ${response.status}. Please try again shortly.`,
      };
    }

    return {
      mode: 'live',
      status: 'submitted',
      title: 'Enrollment Inquiry Recorded',
      message:
        resJson?.message ||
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
 * - Posts JSON to backend demo-requests endpoint.
 * - Never displays "Demo Confirmed" because availability must be confirmed by a team member.
 */
export async function submitDemoRequest(
  payload: DemoRequestPayload,
): Promise<FamilySubmissionResult> {
  const endpoint = getDemoRequestEndpoint();
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  const bodyData = {
    parentName: payload.parentName,
    studentName: payload.studentName,
    studentClass: payload.studentClass,
    email: payload.email,
    phone: payload.phone,
    city: payload.city,
    interestedProgram: payload.interestedProgram,
    preferredMode: payload.preferredMode,
    preferredDay: payload.preferredDay,
    preferredTime: payload.preferredTime,
    message: payload.message,
    consent: true,
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(bodyData),
    });

    const resJson = await response.json().catch(() => null);

    if (!response.ok) {
      const errMsg = resJson?.message || (resJson?.errors ? resJson.errors.map((e: any) => e.message).join(' ') : null);
      return {
        mode: 'live',
        status: 'error',
        title: 'Unable to Record Demo Request',
        message: errMsg || `The demo request service responded with status ${response.status}. Please try again shortly.`,
      };
    }

    return {
      mode: 'live',
      status: 'submitted',
      title: 'Your Demo Request Has Been Recorded',
      message:
        resJson?.message ||
        'Thank you for sharing your preferred day and time. Please note this is a request rather than a confirmed appointment—a team member will review your preferences and confirm availability.',
    };
  } catch {
    return {
      mode: 'live',
      status: 'error',
      title: 'Network Error',
      message:
        'We could not reach the demo request service. Please verify your connection and try again.',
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

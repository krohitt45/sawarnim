export interface InstitutionalInquiryPayload {
  contactPersonName: string;
  schoolName: string;
  designation?: string;
  officialEmail: string;
  phoneNumber: string;
  city: string;
  state: string;
  interestedIn: string[];
  classesOrGroups?: string;
  estimatedStudents?: string;
  message?: string;
  submittedAt: string;
}

export type InstitutionalInquiryResult =
  | {
      mode: 'live';
      status: 'submitted';
      message: string;
    }
  | {
      mode: 'preview';
      status: 'not_connected';
      message: string;
    }
  | {
      mode: 'live';
      status: 'error';
      message: string;
    };

export function getInquiryEndpoint(): string {
  if (import.meta.env.VITE_SCHOOL_INQUIRY_ENDPOINT) {
    return import.meta.env.VITE_SCHOOL_INQUIRY_ENDPOINT.trim();
  }
  const base = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:5000/api/v1' : '/api/v1');
  return `${base.replace(/\/+$/, '')}/school-inquiries`;
}

export function isLiveInquirySubmissionEnabled(): boolean {
  return true;
}

/**
 * Clean submission service abstraction for the Institutional Partnership Inquiry form.
 * - Posts JSON to backend REST API endpoint.
 * - Displays authentic confirmation from Swarnim Inotecs backend.
 */
export async function submitInstitutionalInquiry(
  payload: InstitutionalInquiryPayload,
): Promise<InstitutionalInquiryResult> {
  const endpoint = getInquiryEndpoint();

  // Brief realistic processing delay for clear UX feedback
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  const bodyData = {
    contactPerson: payload.contactPersonName,
    schoolName: payload.schoolName,
    designation: payload.designation,
    email: payload.officialEmail,
    phone: payload.phoneNumber,
    city: payload.city,
    state: payload.state,
    interestedIn: payload.interestedIn,
    classes: payload.classesOrGroups,
    estimatedStudents: payload.estimatedStudents,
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
        message: errMsg || `Unable to submit inquiry right now (server responded with status ${response.status}). Please try again shortly.`,
      };
    }

    return {
      mode: 'live',
      status: 'submitted',
      message:
        resJson?.message ||
        'Thank you. Your institutional inquiry has been received for review and partnership discussion.',
    };
  } catch {
    return {
      mode: 'live',
      status: 'error',
      message:
        'We could not reach the submission service due to a network error. Please verify your connection and try again.',
    };
  }
}

export function formatInquirySummaryText(payload: InstitutionalInquiryPayload): string {
  const lines = [
    'Swarnim Inotecs — School Partnership Inquiry',
    `Contact Person: ${payload.contactPersonName}`,
    `School / Institution: ${payload.schoolName}`,
    payload.designation ? `Designation: ${payload.designation}` : null,
    `Official Email: ${payload.officialEmail}`,
    `Phone Number: ${payload.phoneNumber}`,
    `Location: ${payload.city}, ${payload.state}`,
    `Interested In: ${payload.interestedIn.join(', ')}`,
    payload.classesOrGroups ? `Classes / Student Groups: ${payload.classesOrGroups}` : null,
    payload.estimatedStudents ? `Estimated Students: ${payload.estimatedStudents}` : null,
    payload.message ? `Requirements / Notes: ${payload.message}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}

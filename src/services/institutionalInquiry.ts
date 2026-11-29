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
  const configured = import.meta.env.VITE_SCHOOL_INQUIRY_ENDPOINT;
  return typeof configured === 'string' ? configured.trim() : '';
}

export function isLiveInquirySubmissionEnabled(): boolean {
  return getInquiryEndpoint().length > 0;
}

/**
 * Clean submission service abstraction for the Institutional Partnership Inquiry form.
 * - When VITE_SCHOOL_INQUIRY_ENDPOINT is configured, sends a JSON POST request and reports
 *   success only when the remote endpoint responds with an HTTP 2xx status.
 * - When no endpoint is configured (default static/preview mode), does NOT pretend that an
 *   inquiry was transmitted; returns a transparent `not_connected` status instead.
 */
export async function submitInstitutionalInquiry(
  payload: InstitutionalInquiryPayload,
): Promise<InstitutionalInquiryResult> {
  const endpoint = getInquiryEndpoint();

  // Brief realistic processing delay for clear UX feedback
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  if (!endpoint) {
    return {
      mode: 'preview',
      status: 'not_connected',
      message:
        'Your inquiry details passed validation, but this preview site is not connected to a live submission service yet. No information was sent to an external server.',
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
        message: `Unable to submit inquiry right now (server responded with status ${response.status}). Please try again shortly.`,
      };
    }

    return {
      mode: 'live',
      status: 'submitted',
      message:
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

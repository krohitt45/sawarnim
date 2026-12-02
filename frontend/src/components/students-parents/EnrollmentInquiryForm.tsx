import { useState, type FormEvent } from 'react';
import { ArrowRight, Info, Loader2 } from 'lucide-react';
import {
  ENROLLMENT_CLASS_OPTIONS,
  ENROLLMENT_PROGRAM_OPTIONS,
  LEARNING_MODE_OPTIONS,
} from '../../data/studentsParents';
import {
  formatEnrollmentSummary,
  isLiveEnrollmentEnabled,
  submitEnrollmentInquiry,
  type EnrollmentInquiryPayload,
  type FamilySubmissionResult,
} from '../../services/familyInquiries';
import { InquirySuccessState } from './InquirySuccessState';
import { InquiryErrorState } from './InquiryErrorState';
import { cn } from '../../lib/cn';

interface EnrollmentFields {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  currentClass: string;
  schoolName: string;
  city: string;
  programInterest: string;
  preferredMode: string;
  message: string;
  consentAccepted: boolean;
}

type EnrollmentErrors = Partial<Record<keyof EnrollmentFields, string>>;

const INITIAL_FIELDS: EnrollmentFields = {
  parentName: '',
  email: '',
  phone: '',
  studentName: '',
  currentClass: '',
  schoolName: '',
  city: '',
  programInterest: '',
  preferredMode: 'Not Sure',
  message: '',
  consentAccepted: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{7,19}$/;

function validateEnrollment(fields: EnrollmentFields): EnrollmentErrors {
  const errors: EnrollmentErrors = {};

  if (fields.parentName.trim().length < 2) {
    errors.parentName = 'Please enter the parent or guardian name.';
  }
  if (!EMAIL_PATTERN.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = fields.phone.replace(/\D/g, '');
  if (!PHONE_PATTERN.test(fields.phone.trim()) || digits.length < 8 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (8–15 digits).';
  }
  if (fields.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s name.';
  }
  if (!fields.currentClass) {
    errors.currentClass = 'Please select the student’s current class.';
  }
  if (!fields.programInterest) {
    errors.programInterest = 'Please choose a program interest.';
  }
  if (!fields.consentAccepted) {
    errors.consentAccepted = 'Please confirm consent so our team may respond to your inquiry.';
  }

  return errors;
}

export function EnrollmentInquiryForm() {
  const liveEnabled = isLiveEnrollmentEnabled();
  const [fields, setFields] = useState<EnrollmentFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<EnrollmentErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<FamilySubmissionResult | null>(null);
  const [lastPayload, setLastPayload] = useState<EnrollmentInquiryPayload | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const updateField = <K extends keyof EnrollmentFields>(key: K, value: EnrollmentFields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateEnrollment(fields);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setCopiedSummary(false);

    const payload: EnrollmentInquiryPayload = {
      parentName: fields.parentName.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      studentName: fields.studentName.trim(),
      currentClass: fields.currentClass,
      schoolName: fields.schoolName.trim() || undefined,
      city: fields.city.trim() || undefined,
      programInterest: fields.programInterest,
      preferredMode: fields.preferredMode || undefined,
      message: fields.message.trim() || undefined,
      consentAccepted: fields.consentAccepted,
      submittedAt: new Date().toISOString(),
    };

    const response = await submitEnrollmentInquiry(payload);
    setLastPayload(payload);
    setResult(response);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setFields(INITIAL_FIELDS);
    setErrors({});
    setResult(null);
    setLastPayload(null);
    setCopiedSummary(false);
  };

  const handleCopySummary = async () => {
    if (!lastPayload || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(formatEnrollmentSummary(lastPayload));
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  if (result && (result.status === 'submitted' || result.status === 'not_connected') && lastPayload) {
    return (
      <InquirySuccessState
        mode={result.mode}
        title={result.title}
        message={result.message}
        summaryTitle="Enrollment Inquiry Summary"
        summaryFields={[
          { label: 'Parent / Guardian', value: `${lastPayload.parentName} (${lastPayload.email})` },
          { label: 'Student', value: `${lastPayload.studentName} · ${lastPayload.currentClass}` },
          { label: 'Program Interest', value: lastPayload.programInterest },
          ...(lastPayload.preferredMode
            ? [{ label: 'Preferred Mode', value: lastPayload.preferredMode }]
            : []),
        ]}
        copiedSummary={copiedSummary}
        onCopySummary={handleCopySummary}
        onEdit={() => setResult(null)}
        onReset={handleReset}
        resetLabel="Start New Inquiry"
      />
    );
  }

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 shadow-[0_24px_55px_-34px_rgba(11,31,75,0.2)] sm:p-8">
      <div className="space-y-2 border-b border-[#E5E7EB] pb-5">
        <h2 className="font-display text-2xl font-bold text-[#0B1F4B]">
          Enrollment Inquiry Form
        </h2>
        <p className="text-sm text-[#64748B]">
          This form submits an inquiry so our team can share relevant guidance—no payment or
          automatic seat reservation is processed here. Fields marked with{' '}
          <span className="font-semibold text-[#2563EB]">*</span> are required.
        </p>

        {!liveEnabled && (
          <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#DCE8FF] bg-[#F8FBFF] px-3.5 py-2.5 text-xs text-[#475569]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <p>
              Preview notice: This inquiry form validates all fields locally and supports live JSON
              submission once{' '}
              <code className="font-mono text-[11px] font-semibold text-[#0B1F4B]">
                VITE_ENROLLMENT_INQUIRY_ENDPOINT
              </code>{' '}
              is configured.
            </p>
          </div>
        )}
      </div>

      {result?.status === 'error' && (
        <div className="mt-5">
          <InquiryErrorState title={result.title} message={result.message} />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-7">
        {/* Group 1: Parent / Guardian Information */}
        <fieldset className="space-y-4">
          <legend className="font-display text-sm font-bold text-[#0B1F4B]">
            1. Parent / Guardian Information
          </legend>

          <div>
            <label htmlFor="enroll-parent-name" className="block text-sm font-semibold text-[#0B1F4B]">
              Parent / Guardian Name <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="enroll-parent-name"
              type="text"
              required
              autoComplete="name"
              value={fields.parentName}
              onChange={(e) => updateField('parentName', e.target.value)}
              aria-invalid={Boolean(errors.parentName)}
              aria-describedby={errors.parentName ? 'err-enroll-parent' : undefined}
              placeholder="Full name of parent or guardian"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.parentName
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.parentName && (
              <p id="err-enroll-parent" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.parentName}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="enroll-email" className="block text-sm font-semibold text-[#0B1F4B]">
                Email Address <span className="text-[#2563EB]">*</span>
              </label>
              <input
                id="enroll-email"
                type="email"
                required
                autoComplete="email"
                value={fields.email}
                onChange={(e) => updateField('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'err-enroll-email' : undefined}
                placeholder="parent@example.com"
                className={cn(
                  'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                  errors.email
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#CBD5E1] focus:border-[#2563EB]',
                )}
              />
              {errors.email && (
                <p id="err-enroll-email" role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="enroll-phone" className="block text-sm font-semibold text-[#0B1F4B]">
                Phone Number <span className="text-[#2563EB]">*</span>
              </label>
              <input
                id="enroll-phone"
                type="tel"
                required
                autoComplete="tel"
                value={fields.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'err-enroll-phone' : undefined}
                placeholder="+91 98765 43210"
                className={cn(
                  'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                  errors.phone
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#CBD5E1] focus:border-[#2563EB]',
                )}
              />
              {errors.phone && (
                <p id="err-enroll-phone" role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {/* Group 2: Student Information */}
        <fieldset className="space-y-4 border-t border-[#E5E7EB] pt-6">
          <legend className="font-display text-sm font-bold text-[#0B1F4B]">
            2. Student Information
          </legend>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="enroll-student-name" className="block text-sm font-semibold text-[#0B1F4B]">
                Student Name <span className="text-[#2563EB]">*</span>
              </label>
              <input
                id="enroll-student-name"
                type="text"
                required
                value={fields.studentName}
                onChange={(e) => updateField('studentName', e.target.value)}
                aria-invalid={Boolean(errors.studentName)}
                aria-describedby={errors.studentName ? 'err-enroll-student' : undefined}
                placeholder="Student’s full name"
                className={cn(
                  'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                  errors.studentName
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#CBD5E1] focus:border-[#2563EB]',
                )}
              />
              {errors.studentName && (
                <p id="err-enroll-student" role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.studentName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="enroll-class" className="block text-sm font-semibold text-[#0B1F4B]">
                Current Class <span className="text-[#2563EB]">*</span>
              </label>
              <select
                id="enroll-class"
                required
                value={fields.currentClass}
                onChange={(e) => updateField('currentClass', e.target.value)}
                aria-invalid={Boolean(errors.currentClass)}
                aria-describedby={errors.currentClass ? 'err-enroll-class' : undefined}
                className={cn(
                  'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                  errors.currentClass
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#CBD5E1] focus:border-[#2563EB]',
                )}
              >
                <option value="">Select current class</option>
                {ENROLLMENT_CLASS_OPTIONS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
              {errors.currentClass && (
                <p id="err-enroll-class" role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.currentClass}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="enroll-school" className="block text-sm font-semibold text-[#0B1F4B]">
                School Name <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
              </label>
              <input
                id="enroll-school"
                type="text"
                value={fields.schoolName}
                onChange={(e) => updateField('schoolName', e.target.value)}
                placeholder="Current school name"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>

            <div>
              <label htmlFor="enroll-city" className="block text-sm font-semibold text-[#0B1F4B]">
                City <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
              </label>
              <input
                id="enroll-city"
                type="text"
                autoComplete="address-level2"
                value={fields.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="City"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>
          </div>
        </fieldset>

        {/* Group 3: Learning Interest */}
        <fieldset className="space-y-4 border-t border-[#E5E7EB] pt-6">
          <legend className="font-display text-sm font-bold text-[#0B1F4B]">
            3. Learning Interest
          </legend>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="enroll-program" className="block text-sm font-semibold text-[#0B1F4B]">
                Program Interest <span className="text-[#2563EB]">*</span>
              </label>
              <select
                id="enroll-program"
                required
                value={fields.programInterest}
                onChange={(e) => updateField('programInterest', e.target.value)}
                aria-invalid={Boolean(errors.programInterest)}
                aria-describedby={errors.programInterest ? 'err-enroll-program' : undefined}
                className={cn(
                  'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                  errors.programInterest
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#CBD5E1] focus:border-[#2563EB]',
                )}
              >
                <option value="">Select program interest</option>
                {ENROLLMENT_PROGRAM_OPTIONS.map((prog) => (
                  <option key={prog} value={prog}>
                    {prog}
                  </option>
                ))}
              </select>
              {errors.programInterest && (
                <p id="err-enroll-program" role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.programInterest}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="enroll-mode" className="block text-sm font-semibold text-[#0B1F4B]">
                Preferred Learning Mode{' '}
                <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
              </label>
              <select
                id="enroll-mode"
                value={fields.preferredMode}
                onChange={(e) => updateField('preferredMode', e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              >
                {LEARNING_MODE_OPTIONS.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="enroll-message" className="block text-sm font-semibold text-[#0B1F4B]">
              Message <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
            </label>
            <textarea
              id="enroll-message"
              rows={4}
              value={fields.message}
              onChange={(e) => updateField('message', e.target.value)}
              placeholder="Share the student’s curiosity areas, prior exposure (if any), or any questions..."
              className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>

          {/* Required Consent Checkbox */}
          <div className="space-y-1.5 pt-1">
            <label
              htmlFor="enroll-consent"
              className={cn(
                'flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed text-[#334155] cursor-pointer transition-colors',
                errors.consentAccepted
                  ? 'border-red-400 bg-red-50/40'
                  : fields.consentAccepted
                    ? 'border-[#2563EB] bg-[#EFF6FF]/60'
                    : 'border-[#CBD5E1] bg-[#F8FBFF]',
              )}
            >
              <input
                id="enroll-consent"
                type="checkbox"
                required
                checked={fields.consentAccepted}
                onChange={(e) => updateField('consentAccepted', e.target.checked)}
                aria-invalid={Boolean(errors.consentAccepted)}
                aria-describedby={errors.consentAccepted ? 'err-enroll-consent' : undefined}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#94A3B8] text-[#2563EB] focus:ring-[#2563EB]"
              />
              <span>
                I understand this is an enrollment inquiry and agree that the details provided above
                may be used by Swarnim Inotecs to respond to my inquiry.{' '}
                <span className="font-semibold text-[#2563EB]">*</span>
              </span>
            </label>
            {errors.consentAccepted && (
              <p id="err-enroll-consent" role="alert" className="text-xs font-medium text-red-600">
                {errors.consentAccepted}
              </p>
            )}
          </div>
        </fieldset>

        <div className="pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{liveEnabled ? 'Submitting Inquiry...' : 'Validating Inquiry...'}</span>
              </>
            ) : (
              <>
                <span>
                  {liveEnabled ? 'Submit Enrollment Inquiry' : 'Validate & Preview Inquiry'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

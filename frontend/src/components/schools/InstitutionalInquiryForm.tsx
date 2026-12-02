import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { INQUIRY_INTEREST_OPTIONS } from '../../data/schoolsPartnership';
import {
  formatInquirySummaryText,
  isLiveInquirySubmissionEnabled,
  submitInstitutionalInquiry,
  type InstitutionalInquiryPayload,
  type InstitutionalInquiryResult,
} from '../../services/institutionalInquiry';
import { cn } from '../../lib/cn';

interface FormFields {
  contactPersonName: string;
  schoolName: string;
  designation: string;
  officialEmail: string;
  phoneNumber: string;
  city: string;
  state: string;
  interestedIn: string[];
  classesOrGroups: string;
  estimatedStudents: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormFields, string>>;

const INITIAL_FIELDS: FormFields = {
  contactPersonName: '',
  schoolName: '',
  designation: '',
  officialEmail: '',
  phoneNumber: '',
  city: '',
  state: '',
  interestedIn: [],
  classesOrGroups: '',
  estimatedStudents: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{7,19}$/;

function validateFields(fields: FormFields): FieldErrors {
  const errors: FieldErrors = {};

  if (fields.contactPersonName.trim().length < 2) {
    errors.contactPersonName = 'Please enter the contact person’s full name.';
  }
  if (fields.schoolName.trim().length < 2) {
    errors.schoolName = 'Please enter the school or institution name.';
  }
  if (!EMAIL_PATTERN.test(fields.officialEmail.trim())) {
    errors.officialEmail = 'Please enter a valid official email address.';
  }
  const digitsOnly = fields.phoneNumber.replace(/\D/g, '');
  if (!PHONE_PATTERN.test(fields.phoneNumber.trim()) || digitsOnly.length < 8 || digitsOnly.length > 15) {
    errors.phoneNumber = 'Please enter a valid phone number (8–15 digits).';
  }
  if (fields.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }
  if (fields.state.trim().length < 2) {
    errors.state = 'Please enter your state or region.';
  }
  if (fields.interestedIn.length === 0) {
    errors.interestedIn = 'Please select at least one area of interest.';
  }

  return errors;
}

export function InstitutionalInquiryForm() {
  const liveEnabled = isLiveInquirySubmissionEnabled();
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<InstitutionalInquiryResult | null>(null);
  const [lastPayload, setLastPayload] = useState<InstitutionalInquiryPayload | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const updateField = <K extends keyof FormFields>(key: K, value: FormFields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const toggleInterest = (option: string) => {
    const next = fields.interestedIn.includes(option)
      ? fields.interestedIn.filter((item) => item !== option)
      : [...fields.interestedIn, option];
    updateField('interestedIn', next);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateFields(fields);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setCopiedSummary(false);

    const payload: InstitutionalInquiryPayload = {
      contactPersonName: fields.contactPersonName.trim(),
      schoolName: fields.schoolName.trim(),
      designation: fields.designation.trim() || undefined,
      officialEmail: fields.officialEmail.trim(),
      phoneNumber: fields.phoneNumber.trim(),
      city: fields.city.trim(),
      state: fields.state.trim(),
      interestedIn: fields.interestedIn,
      classesOrGroups: fields.classesOrGroups.trim() || undefined,
      estimatedStudents: fields.estimatedStudents.trim() || undefined,
      message: fields.message.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    const response = await submitInstitutionalInquiry(payload);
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
      await navigator.clipboard.writeText(formatInquirySummaryText(lastPayload));
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  // Live Success State (ONLY shown when a real backend returns HTTP 2xx)
  if (result?.status === 'submitted') {
    return (
      <div className="rounded-3xl border border-[#16A34A]/30 bg-white p-6 sm:p-8 space-y-5">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16A34A]/10 text-[#16A34A]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-[#0B1F4B]">
            Institutional Inquiry Received
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">{result.message}</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#DCE8FF] bg-[#F8FBFF] px-5 text-sm font-semibold text-[#0B1F4B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Prepare Another Inquiry</span>
        </button>
      </div>
    );
  }

  // Transparent Preview / Non-Connected State (Never falsely claims submission succeeded)
  if (result?.status === 'not_connected' && lastPayload) {
    return (
      <div className="rounded-3xl border border-[#2563EB]/30 bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
            <Info className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#2563EB]">Preview Mode · No Live Endpoint Connected</p>
            <h2 className="font-display text-2xl font-bold text-[#0B1F4B]">
              Inquiry Validated — Live Submission Not Yet Configured
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">{result.message}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-5 space-y-2 text-xs text-[#334155]">
          <p className="font-display text-sm font-bold text-[#0B1F4B]">Validated Inquiry Summary</p>
          <p>
            <span className="font-semibold">Contact:</span> {lastPayload.contactPersonName}
            {lastPayload.designation ? ` (${lastPayload.designation})` : ''}
          </p>
          <p>
            <span className="font-semibold">Institution:</span> {lastPayload.schoolName} —{' '}
            {lastPayload.city}, {lastPayload.state}
          </p>
          <p>
            <span className="font-semibold">Interests:</span> {lastPayload.interestedIn.join(', ')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer whitespace-nowrap"
          >
            {copiedSummary ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied Inquiry Summary</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Inquiry Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setResult(null)}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#DCE8FF] bg-white px-5 text-sm font-semibold text-[#0B1F4B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer whitespace-nowrap"
          >
            <span>Edit Details</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-[#64748B] transition-colors hover:text-[#0B1F4B] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Form</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 shadow-[0_24px_55px_-34px_rgba(11,31,75,0.2)] sm:p-8">
      <div className="space-y-2 border-b border-[#E5E7EB] pb-5">
        <h2 className="font-display text-2xl font-bold text-[#0B1F4B]">
          Institutional Partnership Inquiry Form
        </h2>
        <p className="text-sm text-[#64748B]">
          Fields marked with <span className="font-semibold text-[#2563EB]">*</span> are required.
        </p>

        {!liveEnabled && (
          <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#DCE8FF] bg-[#F8FBFF] px-3.5 py-2.5 text-xs text-[#475569]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <p>
              Preview notice: This form validates your institutional details locally and is ready to
              connect to a live endpoint via{' '}
              <code className="font-mono text-[11px] font-semibold text-[#0B1F4B]">
                VITE_SCHOOL_INQUIRY_ENDPOINT
              </code>
              .
            </p>
          </div>
        )}
      </div>

      {result?.status === 'error' && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{result.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Row 1: Contact Person Name + School / Institution Name */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="school-contact-name"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Contact Person Name <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="school-contact-name"
              type="text"
              required
              autoComplete="name"
              value={fields.contactPersonName}
              onChange={(e) => updateField('contactPersonName', e.target.value)}
              aria-invalid={Boolean(errors.contactPersonName)}
              aria-describedby={errors.contactPersonName ? 'err-contact-name' : undefined}
              placeholder="Principal / Coordinator name"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.contactPersonName
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.contactPersonName && (
              <p id="err-contact-name" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.contactPersonName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="school-institution-name"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              School / Institution Name <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="school-institution-name"
              type="text"
              required
              autoComplete="organization"
              value={fields.schoolName}
              onChange={(e) => updateField('schoolName', e.target.value)}
              aria-invalid={Boolean(errors.schoolName)}
              aria-describedby={errors.schoolName ? 'err-school-name' : undefined}
              placeholder="Name of school or institution"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.schoolName
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.schoolName && (
              <p id="err-school-name" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.schoolName}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Designation (optional) + Official Email */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="school-designation"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Designation <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
            </label>
            <input
              id="school-designation"
              type="text"
              autoComplete="organization-title"
              value={fields.designation}
              onChange={(e) => updateField('designation', e.target.value)}
              placeholder="e.g. Principal, Academic Coordinator"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>

          <div>
            <label
              htmlFor="school-official-email"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Official Email <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="school-official-email"
              type="email"
              required
              autoComplete="email"
              value={fields.officialEmail}
              onChange={(e) => updateField('officialEmail', e.target.value)}
              aria-invalid={Boolean(errors.officialEmail)}
              aria-describedby={errors.officialEmail ? 'err-official-email' : undefined}
              placeholder="name@school.edu"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.officialEmail
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.officialEmail && (
              <p id="err-official-email" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.officialEmail}
              </p>
            )}
          </div>
        </div>

        {/* Row 3: Phone Number + City + State */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="school-phone"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Phone Number <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="school-phone"
              type="tel"
              required
              autoComplete="tel"
              value={fields.phoneNumber}
              onChange={(e) => updateField('phoneNumber', e.target.value)}
              aria-invalid={Boolean(errors.phoneNumber)}
              aria-describedby={errors.phoneNumber ? 'err-phone' : undefined}
              placeholder="+91 98765 43210"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.phoneNumber
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.phoneNumber && (
              <p id="err-phone" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.phoneNumber}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="school-city" className="block text-sm font-semibold text-[#0B1F4B]">
              City <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="school-city"
              type="text"
              required
              autoComplete="address-level2"
              value={fields.city}
              onChange={(e) => updateField('city', e.target.value)}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'err-city' : undefined}
              placeholder="City"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.city
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.city && (
              <p id="err-city" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="school-state" className="block text-sm font-semibold text-[#0B1F4B]">
              State <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="school-state"
              type="text"
              required
              autoComplete="address-level1"
              value={fields.state}
              onChange={(e) => updateField('state', e.target.value)}
              aria-invalid={Boolean(errors.state)}
              aria-describedby={errors.state ? 'err-state' : undefined}
              placeholder="State"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.state
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.state && (
              <p id="err-state" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.state}
              </p>
            )}
          </div>
        </div>

        {/* Interested In — Required Multi-Option Selection */}
        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-[#0B1F4B]">
            Interested In <span className="text-[#2563EB]">*</span>{' '}
            <span className="text-xs font-normal text-[#64748B]">(Select one or more)</span>
          </legend>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {INQUIRY_INTEREST_OPTIONS.map((option) => {
              const checked = fields.interestedIn.includes(option);
              return (
                <label
                  key={option}
                  className={cn(
                    'flex min-h-[44px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer',
                    checked
                      ? 'border-[#2563EB] bg-[#EFF6FF] text-[#0B1F4B]'
                      : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#93C5FD]',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInterest(option)}
                    className="h-4 w-4 rounded border-[#94A3B8] text-[#2563EB] focus:ring-[#2563EB]"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>

          {errors.interestedIn && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {errors.interestedIn}
            </p>
          )}
        </fieldset>

        {/* Optional Classes & Estimated Students */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="school-classes"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Classes / Student Groups{' '}
              <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
            </label>
            <input
              id="school-classes"
              type="text"
              value={fields.classesOrGroups}
              onChange={(e) => updateField('classesOrGroups', e.target.value)}
              placeholder="e.g. Classes 6–10, STEM Club"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>

          <div>
            <label
              htmlFor="school-student-estimate"
              className="block text-sm font-semibold text-[#0B1F4B]"
            >
              Estimated Number of Students{' '}
              <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
            </label>
            <input
              id="school-student-estimate"
              type="text"
              value={fields.estimatedStudents}
              onChange={(e) => updateField('estimatedStudents', e.target.value)}
              placeholder="e.g. 60–120 students"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>
        </div>

        {/* Message / Requirements (Optional) */}
        <div>
          <label
            htmlFor="school-message"
            className="block text-sm font-semibold text-[#0B1F4B]"
          >
            Message / Requirements{' '}
            <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
          </label>
          <textarea
            id="school-message"
            rows={4}
            value={fields.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Share your school’s goals, current computer facilities, or preferred discussion topics..."
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>

        {/* Submit Button */}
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
                  {liveEnabled ? 'Submit Partnership Inquiry' : 'Validate & Preview Inquiry'}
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

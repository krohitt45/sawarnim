import { useState, type FormEvent } from 'react';
import { ArrowRight, CalendarClock, Info, Loader2 } from 'lucide-react';
import {
  DEMO_DAY_OPTIONS,
  DEMO_PROGRAM_OPTIONS,
  DEMO_TIME_OPTIONS,
  ENROLLMENT_CLASS_OPTIONS,
  LEARNING_MODE_OPTIONS,
} from '../../data/studentsParents';
import {
  formatDemoRequestSummary,
  isLiveDemoRequestEnabled,
  submitDemoRequest,
  type DemoRequestPayload,
  type FamilySubmissionResult,
} from '../../services/familyInquiries';
import { InquirySuccessState } from './InquirySuccessState';
import { InquiryErrorState } from './InquiryErrorState';
import { cn } from '../../lib/cn';

interface DemoFields {
  parentName: string;
  studentName: string;
  studentClass: string;
  email: string;
  phone: string;
  city: string;
  interestedProgram: string;
  preferredMode: string;
  preferredDay: string;
  preferredTime: string;
  message: string;
}

type DemoErrors = Partial<Record<keyof DemoFields, string>>;

const INITIAL_FIELDS: DemoFields = {
  parentName: '',
  studentName: '',
  studentClass: '',
  email: '',
  phone: '',
  city: '',
  interestedProgram: '',
  preferredMode: 'Not Sure',
  preferredDay: 'Flexible',
  preferredTime: 'Flexible',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{7,19}$/;

function validateDemo(fields: DemoFields): DemoErrors {
  const errors: DemoErrors = {};

  if (fields.parentName.trim().length < 2) {
    errors.parentName = 'Please enter the parent or guardian name.';
  }
  if (fields.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s name.';
  }
  if (!fields.studentClass) {
    errors.studentClass = 'Please select the student’s class.';
  }
  if (!EMAIL_PATTERN.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = fields.phone.replace(/\D/g, '');
  if (!PHONE_PATTERN.test(fields.phone.trim()) || digits.length < 8 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (8–15 digits).';
  }
  if (!fields.interestedProgram) {
    errors.interestedProgram = 'Please select an area of interest for the demo.';
  }

  return errors;
}

export function DemoRequestForm() {
  const liveEnabled = isLiveDemoRequestEnabled();
  const [fields, setFields] = useState<DemoFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<FamilySubmissionResult | null>(null);
  const [lastPayload, setLastPayload] = useState<DemoRequestPayload | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const updateField = <K extends keyof DemoFields>(key: K, value: DemoFields[K]) => {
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
    const validationErrors = validateDemo(fields);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setCopiedSummary(false);

    const payload: DemoRequestPayload = {
      parentName: fields.parentName.trim(),
      studentName: fields.studentName.trim(),
      studentClass: fields.studentClass,
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      city: fields.city.trim() || undefined,
      interestedProgram: fields.interestedProgram,
      preferredMode: fields.preferredMode || undefined,
      preferredDay: fields.preferredDay || undefined,
      preferredTime: fields.preferredTime || undefined,
      message: fields.message.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    const response = await submitDemoRequest(payload);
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
      await navigator.clipboard.writeText(formatDemoRequestSummary(lastPayload));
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
        summaryTitle="Demo Request Preferences (Pending Team Confirmation)"
        summaryFields={[
          { label: 'Parent / Guardian', value: `${lastPayload.parentName} (${lastPayload.email})` },
          { label: 'Student', value: `${lastPayload.studentName} · ${lastPayload.studentClass}` },
          { label: 'Interested Program', value: lastPayload.interestedProgram },
          {
            label: 'Preferred Schedule',
            value: `${lastPayload.preferredDay ?? 'Flexible'} · ${lastPayload.preferredTime ?? 'Flexible'} (${lastPayload.preferredMode ?? 'Not Sure'})`,
          },
        ]}
        copiedSummary={copiedSummary}
        onCopySummary={handleCopySummary}
        onEdit={() => setResult(null)}
        onReset={handleReset}
        resetLabel="Submit Another Demo Request"
      />
    );
  }

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 shadow-[0_24px_55px_-34px_rgba(11,31,75,0.2)] sm:p-8">
      <div className="space-y-3 border-b border-[#E5E7EB] pb-5">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-[#0B1F4B]">
            Request a Free Demo Session
          </h2>
          <p className="text-sm text-[#64748B]">
            Share your preferred day, time, and learning interests. Fields marked with{' '}
            <span className="font-semibold text-[#2563EB]">*</span> are required.
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/40 bg-[#FFFBEB] px-3.5 py-2.5 text-xs text-[#78350F]">
          <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
          <p>
            <span className="font-semibold text-[#92400E]">Scheduling Note:</span> Submitting this
            form records your preferences—it is not an automatically confirmed appointment. A team
            member will need to confirm availability with your family.
          </p>
        </div>

        {!liveEnabled && (
          <div className="flex items-start gap-2.5 rounded-xl border border-[#DCE8FF] bg-[#F8FBFF] px-3.5 py-2.5 text-xs text-[#475569]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <p>
              Preview notice: No live scheduling backend is connected yet. Form entries validate
              locally and connect automatically when{' '}
              <code className="font-mono text-[11px] font-semibold text-[#0B1F4B]">
                VITE_DEMO_REQUEST_ENDPOINT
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

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Row 1: Parent Name + Student Name */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="demo-parent-name" className="block text-sm font-semibold text-[#0B1F4B]">
              Parent / Guardian Name <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="demo-parent-name"
              type="text"
              required
              autoComplete="name"
              value={fields.parentName}
              onChange={(e) => updateField('parentName', e.target.value)}
              aria-invalid={Boolean(errors.parentName)}
              aria-describedby={errors.parentName ? 'err-demo-parent' : undefined}
              placeholder="Parent or guardian name"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.parentName
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.parentName && (
              <p id="err-demo-parent" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.parentName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="demo-student-name" className="block text-sm font-semibold text-[#0B1F4B]">
              Student Name <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="demo-student-name"
              type="text"
              required
              value={fields.studentName}
              onChange={(e) => updateField('studentName', e.target.value)}
              aria-invalid={Boolean(errors.studentName)}
              aria-describedby={errors.studentName ? 'err-demo-student' : undefined}
              placeholder="Student’s name"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.studentName
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.studentName && (
              <p id="err-demo-student" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.studentName}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Student Class + Interested Program */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="demo-student-class" className="block text-sm font-semibold text-[#0B1F4B]">
              Student Class <span className="text-[#2563EB]">*</span>
            </label>
            <select
              id="demo-student-class"
              required
              value={fields.studentClass}
              onChange={(e) => updateField('studentClass', e.target.value)}
              aria-invalid={Boolean(errors.studentClass)}
              aria-describedby={errors.studentClass ? 'err-demo-class' : undefined}
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.studentClass
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            >
              <option value="">Select class</option>
              {ENROLLMENT_CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
            {errors.studentClass && (
              <p id="err-demo-class" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.studentClass}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="demo-program" className="block text-sm font-semibold text-[#0B1F4B]">
              Interested Program <span className="text-[#2563EB]">*</span>
            </label>
            <select
              id="demo-program"
              required
              value={fields.interestedProgram}
              onChange={(e) => updateField('interestedProgram', e.target.value)}
              aria-invalid={Boolean(errors.interestedProgram)}
              aria-describedby={errors.interestedProgram ? 'err-demo-program' : undefined}
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.interestedProgram
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            >
              <option value="">Select interested program</option>
              {DEMO_PROGRAM_OPTIONS.map((prog) => (
                <option key={prog} value={prog}>
                  {prog}
                </option>
              ))}
            </select>
            {errors.interestedProgram && (
              <p id="err-demo-program" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.interestedProgram}
              </p>
            )}
          </div>
        </div>

        {/* Row 3: Email + Phone + City */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="demo-email" className="block text-sm font-semibold text-[#0B1F4B]">
              Email <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="demo-email"
              type="email"
              required
              autoComplete="email"
              value={fields.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-demo-email' : undefined}
              placeholder="parent@example.com"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.email
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.email && (
              <p id="err-demo-email" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="demo-phone" className="block text-sm font-semibold text-[#0B1F4B]">
              Phone <span className="text-[#2563EB]">*</span>
            </label>
            <input
              id="demo-phone"
              type="tel"
              required
              autoComplete="tel"
              value={fields.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'err-demo-phone' : undefined}
              placeholder="+91 98765 43210"
              className={cn(
                'mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20',
                errors.phone
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]',
              )}
            />
            {errors.phone && (
              <p id="err-demo-phone" role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="demo-city" className="block text-sm font-semibold text-[#0B1F4B]">
              City <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
            </label>
            <input
              id="demo-city"
              type="text"
              autoComplete="address-level2"
              value={fields.city}
              onChange={(e) => updateField('city', e.target.value)}
              placeholder="City"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>
        </div>

        {/* Row 4: Preferred Mode + Preferred Day + Preferred Time */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="demo-mode" className="block text-sm font-semibold text-[#0B1F4B]">
              Preferred Mode
            </label>
            <select
              id="demo-mode"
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

          <div>
            <label htmlFor="demo-day" className="block text-sm font-semibold text-[#0B1F4B]">
              Preferred Day
            </label>
            <select
              id="demo-day"
              value={fields.preferredDay}
              onChange={(e) => updateField('preferredDay', e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            >
              {DEMO_DAY_OPTIONS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="demo-time" className="block text-sm font-semibold text-[#0B1F4B]">
              Preferred Time
            </label>
            <select
              id="demo-time"
              value={fields.preferredTime}
              onChange={(e) => updateField('preferredTime', e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            >
              {DEMO_TIME_OPTIONS.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Additional Message */}
        <div>
          <label htmlFor="demo-message" className="block text-sm font-semibold text-[#0B1F4B]">
            Additional Message <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
          </label>
          <textarea
            id="demo-message"
            rows={4}
            value={fields.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Tell us what the student is excited to explore or any questions you have before the demo..."
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{liveEnabled ? 'Recording Demo Request...' : 'Validating Request...'}</span>
              </>
            ) : (
              <>
                <span>
                  {liveEnabled ? 'Request a Free Demo' : 'Validate & Preview Demo Request'}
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

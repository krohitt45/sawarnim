import { Check, CheckCircle2, Copy, Info, RotateCcw } from 'lucide-react';

interface SummaryField {
  label: string;
  value: string;
}

interface InquirySuccessStateProps {
  mode: 'live' | 'preview';
  title: string;
  message: string;
  summaryTitle: string;
  summaryFields: SummaryField[];
  copiedSummary: boolean;
  onCopySummary: () => void;
  onEdit?: () => void;
  onReset: () => void;
  resetLabel?: string;
}

export function InquirySuccessState({
  mode,
  title,
  message,
  summaryTitle,
  summaryFields,
  copiedSummary,
  onCopySummary,
  onEdit,
  onReset,
  resetLabel = 'Prepare Another Request',
}: InquirySuccessStateProps) {
  const isLive = mode === 'live';

  return (
    <div
      className={
        isLive
          ? 'rounded-3xl border border-[#16A34A]/35 bg-white p-6 sm:p-8 space-y-6'
          : 'rounded-3xl border border-[#2563EB]/30 bg-white p-6 sm:p-8 space-y-6'
      }
    >
      <div className="flex items-start gap-3.5">
        <span
          className={
            isLive
              ? 'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#16A34A]/10 text-[#16A34A]'
              : 'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]'
          }
        >
          {isLive ? (
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Info className="h-5 w-5" aria-hidden="true" />
          )}
        </span>

        <div className="space-y-1.5">
          <p
            className={
              isLive
                ? 'text-xs font-semibold text-[#16A34A]'
                : 'text-xs font-semibold text-[#2563EB]'
            }
          >
            {isLive ? 'Recorded Successfully' : 'Preview Mode · No Live Backend Connected'}
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0B1F4B]">{title}</h2>
          <p className="text-sm leading-relaxed text-[#475569]">{message}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-5 space-y-2 text-xs text-[#334155]">
        <p className="font-display text-sm font-bold text-[#0B1F4B]">{summaryTitle}</p>
        {summaryFields.map((field) => (
          <p key={field.label}>
            <span className="font-semibold text-[#0B1F4B]">{field.label}:</span> {field.value}
          </p>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onCopySummary}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer whitespace-nowrap"
        >
          {copiedSummary ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Summary Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Summary</span>
            </>
          )}
        </button>

        {!isLive && onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#DCE8FF] bg-white px-5 text-sm font-semibold text-[#0B1F4B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer whitespace-nowrap"
          >
            <span>Edit Details</span>
          </button>
        )}

        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-[#64748B] transition-colors hover:text-[#0B1F4B] cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{resetLabel}</span>
        </button>
      </div>
    </div>
  );
}

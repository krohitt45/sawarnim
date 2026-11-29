import { AlertCircle } from 'lucide-react';

interface InquiryErrorStateProps {
  title?: string;
  message: string;
}

export function InquiryErrorState({
  title = 'Submission Error',
  message,
}: InquiryErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
    >
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="space-y-0.5">
        <p className="font-semibold text-red-800">{title}</p>
        <p className="text-xs leading-relaxed text-red-700 sm:text-sm">{message}</p>
      </div>
    </div>
  );
}

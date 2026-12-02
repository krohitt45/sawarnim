import { useState } from 'react';
import { X, Calendar, Clock, Loader2, CheckCircle2 } from 'lucide-react';
import { api } from '../../services/apiClient';

interface FollowUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  inquiryType: 'STUDENT' | 'DEMO' | 'SCHOOL' | 'CONTACT';
  inquiryId: string;
  inquiryTitle: string;
  onScheduled?: () => void;
}

export function FollowUpModal({
  isOpen,
  onClose,
  inquiryType,
  inquiryId,
  inquiryTitle,
  onScheduled,
}: FollowUpModalProps) {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const [followUpDate, setFollowUpDate] = useState(tomorrow);
  const [followUpTime, setFollowUpTime] = useState('11:00');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUpDate) {
      setError('Please select a date.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await api.createFollowUp({
        inquiryType,
        inquiryId,
        followUpDate,
        followUpTime,
        notes: notes.trim(),
      });

      if (res.success) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          onScheduled?.();
          onClose();
        }, 1200);
      } else {
        setError(res.message || 'Failed to schedule follow-up.');
      }
    } catch {
      setError('An error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E2E8F0]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#EFF6FF] text-[#2563EB]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0B1F4B]">Schedule Follow-Up</h3>
              <p className="text-xs text-[#64748B] truncate max-w-xs">{inquiryTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#E2E8F0] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {success ? (
          <div className="p-8 flex flex-col items-center justify-center gap-3 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-[#0B1F4B]">Follow-Up Scheduled!</h4>
            <p className="text-xs text-[#64748B]">Reminder added to your follow-ups calendar.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#0B1F4B] uppercase tracking-wider mb-1.5">
                Target Date *
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1F4B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F4B] uppercase tracking-wider mb-1.5">
                Target Time (Optional)
              </label>
              <div className="relative">
                <input
                  type="time"
                  value={followUpTime}
                  onChange={(e) => setFollowUpTime(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1F4B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F4B] uppercase tracking-wider mb-1.5">
                Agenda / Note
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Call parent regarding weekend batch preference or share curriculum brochure..."
                rows={3}
                className="w-full rounded-xl border border-[#CBD5E1] p-3 text-sm text-[#0B1F4B] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-hidden resize-none"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-[#64748B] hover:bg-[#F1F5F9] transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition flex items-center gap-1.5"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Save Follow-Up</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

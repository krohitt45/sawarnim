import React from 'react';

interface StatusBadgeProps {
  status: string;
}

const statusConfig: Record<string, { label: string; bg: string; text: string; border: string }> = {
  // Common & Student
  NEW: { label: 'New', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  CONTACTED: { label: 'Contacted', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  FOLLOW_UP: { label: 'Follow Up', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  CONVERTED: { label: 'Converted', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  CLOSED: { label: 'Closed', bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-300' },

  // Demos
  REQUESTED: { label: 'Requested', bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  CONFIRMED: { label: 'Confirmed', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  COMPLETED: { label: 'Completed', bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  CANCELLED: { label: 'Cancelled', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },

  // Schools
  DISCUSSION: { label: 'In Discussion', bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },

  // Contacts
  READ: { label: 'Read', bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  RESPONDED: { label: 'Responded', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },

  // Follow-ups
  PENDING: { label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || {
    label: status,
    bg: 'bg-gray-50',
    text: 'text-gray-700',
    border: 'border-gray-200',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80" />
      {config.label}
    </span>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { AdminLayout } from '../components/AdminLayout';
import { adminApi, type EmailLogRecord, type EmailStatus } from '../../services/apiClient';
import {
  Send,
  Search,
  RefreshCw,
  Mail,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  RotateCw,
  X,
  FileText,
  User,
  Hash,
} from 'lucide-react';

export function AdminEmailsPage() {
  const [emails, setEmails] = useState<EmailLogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedEmail, setSelectedEmail] = useState<EmailLogRecord | null>(null);
  const [previewTab, setPreviewTab] = useState<'html' | 'text'>('html');
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeLoading, setComposeLoading] = useState(false);
  const [retryLoadingId, setRetryLoadingId] = useState<string | null>(null);

  // Compose form state
  const [composeForm, setComposeForm] = useState({
    recipientEmail: '',
    recipientName: '',
    subject: '',
    messageBody: '',
  });
  const [composeError, setComposeError] = useState('');
  const [composeSuccess, setComposeSuccess] = useState('');

  const fetchEmails = useCallback(async () => {
    try {
      setLoading(true);
      const query: Record<string, any> = {};
      if (search.trim()) query.search = search.trim();
      if (statusFilter !== 'ALL') query.status = statusFilter;

      const res = await adminApi.getEmailLogs(query);
      if (res.success && res.data) {
        setEmails(Array.isArray(res.data) ? res.data : (res.data as any).items || []);
      }
    } catch (err: any) {
      console.error('Failed to load email logs:', err);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    fetchEmails();
  }, [fetchEmails]);

  const handleRetry = async (id: string) => {
    try {
      setRetryLoadingId(id);
      await adminApi.retryEmail(id);
      await fetchEmails();
      if (selectedEmail && selectedEmail.id === id) {
        const updated = await adminApi.getEmailLogById(id);
        if (updated.success && updated.data) {
          setSelectedEmail(updated.data);
        }
      }
    } catch (err: any) {
      alert(err.message || 'Failed to retry email');
    } finally {
      setRetryLoadingId(null);
    }
  };

  const handleSendCompose = async (e: React.FormEvent) => {
    e.preventDefault();
    setComposeError('');
    setComposeSuccess('');

    if (!composeForm.recipientEmail || !composeForm.subject || !composeForm.messageBody) {
      setComposeError('Please fill in all required fields.');
      return;
    }

    try {
      setComposeLoading(true);
      const res = await adminApi.sendManualEmail(composeForm);
      if (res.success) {
        setComposeSuccess('Email has been queued for immediate delivery!');
        setComposeForm({ recipientEmail: '', recipientName: '', subject: '', messageBody: '' });
        setTimeout(() => {
          setIsComposeOpen(false);
          setComposeSuccess('');
          fetchEmails();
        }, 1200);
      }
    } catch (err: any) {
      setComposeError(err.message || 'Failed to dispatch email.');
    } finally {
      setComposeLoading(false);
    }
  };

  const getStatusBadge = (status: EmailStatus) => {
    switch (status) {
      case 'SENT':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> Sent
          </span>
        );
      case 'PROCESSING':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <RotateCw className="w-3.5 h-3.5 animate-spin" /> Processing
          </span>
        );
      case 'QUEUED':
      case 'RETRYING':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5" /> {status === 'RETRYING' ? 'Retrying' : 'Queued'}
          </span>
        );
      case 'FAILED':
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertCircle className="w-3.5 h-3.5" /> {status}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
            {status}
          </span>
        );
    }
  };

  const formatEmailType = (type: string) => {
    return type
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  };

  return (
    <AdminLayout
      title="Email Logs & Communications"
      subtitle="Monitor automated triggers, transactional messages, and manual follow-ups"
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchEmails()}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={() => setIsComposeOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-600 shadow-sm transition"
          >
            <Send className="w-4 h-4" />
            Send Custom Email
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Filters and Search Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search recipient, email, or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {['ALL', 'SENT', 'QUEUED', 'FAILED', 'RETRYING'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  statusFilter === status
                    ? 'bg-[#0B1F4B] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Email Logs Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          {loading && emails.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <RotateCw className="w-8 h-8 animate-spin mx-auto text-[#2563EB] mb-3" />
              Loading communication records...
            </div>
          ) : emails.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <Mail className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="font-semibold text-slate-700">No email logs found</p>
              <p className="text-sm mt-1">
                Automated emails will appear here when inquiries, demo requests, or follow-ups are triggered.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-600 font-semibold text-xs uppercase tracking-wider">
                    <th className="py-3 px-4">Recipient</th>
                    <th className="py-3 px-4">Subject & Trigger</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Entity</th>
                    <th className="py-3 px-4">Date / Time</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {emails.map((email) => (
                    <tr key={email.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-900">
                          {email.recipientName || 'Recipient'}
                        </div>
                        <div className="text-xs text-slate-500 flex items-center gap-1">
                          <Mail className="w-3 h-3 text-slate-400" />
                          {email.recipientEmail}
                        </div>
                      </td>
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-medium text-slate-900 truncate" title={email.subject}>
                          {email.subject}
                        </div>
                        <span className="inline-block mt-0.5 text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                          {formatEmailType(email.emailType)}
                        </span>
                      </td>
                      <td className="py-3 px-4">{getStatusBadge(email.status)}</td>
                      <td className="py-3 px-4 text-xs text-slate-500">
                        {email.relatedEntityType ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                            <Hash className="w-3 h-3 text-slate-400" />
                            {email.relatedEntityType}
                          </span>
                        ) : (
                          <span className="text-slate-400">Direct</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">
                        <div>{new Date(email.createdAt).toLocaleDateString()}</div>
                        <div className="text-[11px] text-slate-400">
                          {new Date(email.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                        <button
                          onClick={() => {
                            setSelectedEmail(email);
                            setPreviewTab('html');
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
                          title="View Details & Preview"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                        {email.status === 'FAILED' && (
                          <button
                            onClick={() => handleRetry(email.id)}
                            disabled={retryLoadingId === email.id}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition"
                            title="Retry Delivery"
                          >
                            <RotateCw
                              className={`w-3.5 h-3.5 ${retryLoadingId === email.id ? 'animate-spin' : ''}`}
                            />
                            Retry
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* View Email Detail Modal */}
      {selectedEmail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Email Record
                  </span>
                  {getStatusBadge(selectedEmail.status)}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{selectedEmail.subject}</h3>
              </div>
              <button
                onClick={() => setSelectedEmail(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              {/* Meta details */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">To Recipient</span>
                  <span className="font-semibold text-slate-800 break-all">
                    {selectedEmail.recipientName ? `${selectedEmail.recipientName} <${selectedEmail.recipientEmail}>` : selectedEmail.recipientEmail}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Provider</span>
                  <span className="font-semibold text-slate-800 uppercase">
                    {selectedEmail.provider}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Attempts</span>
                  <span className="font-semibold text-slate-800">
                    {selectedEmail.attemptCount} / {selectedEmail.maxAttempts}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Created</span>
                  <span className="font-semibold text-slate-800">
                    {new Date(selectedEmail.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Error warning if failed */}
              {selectedEmail.errorMessage && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-semibold">Delivery Failure Diagnostic:</strong>
                    <p className="mt-0.5 text-xs text-rose-700">{selectedEmail.errorMessage}</p>
                  </div>
                </div>
              )}

              {/* Tab Selector */}
              <div className="flex border-b border-slate-200">
                <button
                  onClick={() => setPreviewTab('html')}
                  className={`px-4 py-2 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition ${
                    previewTab === 'html'
                      ? 'border-[#2563EB] text-[#2563EB]'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  Visual HTML Preview
                </button>
                <button
                  onClick={() => setPreviewTab('text')}
                  className={`px-4 py-2 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition ${
                    previewTab === 'text'
                      ? 'border-[#2563EB] text-[#2563EB]'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Plain Text View
                </button>
              </div>

              {/* Preview Container */}
              {previewTab === 'html' ? (
                <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-100 min-h-[350px]">
                  {selectedEmail.htmlContent ? (
                    <iframe
                      title="Email Preview"
                      srcDoc={selectedEmail.htmlContent}
                      className="w-full h-[400px] border-none bg-white"
                      sandbox="allow-same-origin"
                    />
                  ) : (
                    <div className="p-12 text-center text-slate-400 text-sm">
                      No HTML content recorded.
                    </div>
                  )}
                </div>
              ) : (
                <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl text-xs overflow-x-auto whitespace-pre-wrap font-mono min-h-[200px]">
                  {selectedEmail.textContent || selectedEmail.htmlContent || 'No text content.'}
                </pre>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <div className="text-xs text-slate-400 font-mono">
                ID: {selectedEmail.id}
              </div>
              <div className="flex items-center gap-2">
                {selectedEmail.status === 'FAILED' && (
                  <button
                    onClick={() => handleRetry(selectedEmail.id)}
                    disabled={retryLoadingId === selectedEmail.id}
                    className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition"
                  >
                    <RotateCw
                      className={`w-3.5 h-3.5 ${retryLoadingId === selectedEmail.id ? 'animate-spin' : ''}`}
                    />
                    Retry Delivery
                  </button>
                )}
                <button
                  onClick={() => setSelectedEmail(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compose Custom Email Modal */}
      {isComposeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Send className="w-5 h-5 text-[#2563EB]" />
                <h3 className="font-bold text-slate-900">Compose Custom Email</h3>
              </div>
              <button
                onClick={() => setIsComposeOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSendCompose} className="p-6 space-y-4">
              {composeError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {composeError}
                </div>
              )}
              {composeSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {composeSuccess}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Recipient Email *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="parent@example.com"
                    value={composeForm.recipientEmail}
                    onChange={(e) =>
                      setComposeForm({ ...composeForm, recipientEmail: e.target.value })
                    }
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Recipient Name (Optional)
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="e.g. Rajesh Sharma"
                    value={composeForm.recipientName}
                    onChange={(e) =>
                      setComposeForm({ ...composeForm, recipientName: e.target.value })
                    }
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Subject *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Swarnim Inotecs Robotics Cohort Schedule"
                  value={composeForm.subject}
                  onChange={(e) => setComposeForm({ ...composeForm, subject: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Message Content *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Write your email message here. It will be delivered in our official branded email template..."
                  value={composeForm.messageBody}
                  onChange={(e) =>
                    setComposeForm({ ...composeForm, messageBody: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsComposeOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={composeLoading}
                  className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-600 rounded-lg shadow-sm transition disabled:opacity-50"
                >
                  <Send className={`w-3.5 h-3.5 ${composeLoading ? 'animate-spin' : ''}`} />
                  {composeLoading ? 'Dispatching...' : 'Dispatch Email'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

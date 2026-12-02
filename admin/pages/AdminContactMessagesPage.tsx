import { useState, useEffect } from 'react';
import {
  Search,
  Download,
  Filter,
  MessageSquare,
  Trash2,
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
} from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { StatusBadge } from '../components/StatusBadge';
import { NotesModal } from '../components/NotesModal';
import {
  api,
  type ContactMessageRecord,
  type PaginationMeta,
} from '@/src/services/apiClient';

export function AdminContactMessagesPage() {
  const [data, setData] = useState<ContactMessageRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 1,
  });

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  // Modals
  const [selectedMessage, setSelectedMessage] = useState<ContactMessageRecord | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [notesModalOpen, setNotesModalOpen] = useState(false);

  const fetchData = async (page = 1) => {
    setLoading(true);
    try {
      const res = await api.getContactMessages({
        page,
        limit: pagination.limit,
        search: search.trim() || undefined,
        status: status || undefined,
      });

      if (res.success && res.data) {
        setData(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      console.error('Error fetching contact messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(1);
  }, [status]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData(1);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await api.updateContactMessageStatus(id, newStatus);
      if (res.success && res.data) {
        setData((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: res.data!.status } : item)),
        );
        if (selectedMessage?.id === id) {
          setSelectedMessage((prev) => (prev ? { ...prev, status: res.data!.status } : null));
        }
      }
    } catch {
      alert('Failed to update status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this contact message?')) return;
    try {
      const res = await api.deleteContactMessage(id);
      if (res.success) {
        setData((prev) => prev.filter((item) => item.id !== id));
        setPagination((prev) => ({ ...prev, total: prev.total - 1 }));
        setDetailModalOpen(false);
      }
    } catch {
      alert('Failed to delete message.');
    }
  };

  const handleExportCsv = () => {
    const url = api.getExportUrl('contacts', {
      search: search.trim() || undefined,
      status: status || undefined,
    });
    window.open(url, '_blank');
  };

  return (
    <AdminLayout
      title="Contact Messages & Inquiries"
      subtitle="General inquiries, visitor queries, and parent support requests from /contact."
      actions={
        <button
          onClick={handleExportCsv}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-xs font-semibold shadow-xs transition"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      }
    >
      <div className="space-y-6">
        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
          <form onSubmit={handleSearchSubmit} className="w-full md:w-96 relative">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sender name, email, subject, text..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-4 py-2 text-xs text-[#0B1F4B] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#2563EB] outline-hidden transition"
            />
          </form>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
              <Filter className="w-3.5 h-3.5" />
              <span>Status:</span>
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1F4B] focus:border-[#2563EB] outline-hidden"
            >
              <option value="">All Statuses</option>
              <option value="NEW">New</option>
              <option value="READ">Read</option>
              <option value="RESPONDED">Responded</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-7 h-7 text-[#2563EB] animate-spin mb-2" />
              <p className="text-xs text-[#64748B]">Loading contact messages from database...</p>
            </div>
          ) : data.length === 0 ? (
            <div className="p-16 text-center space-y-2">
              <p className="text-sm font-bold text-[#0B1F4B]">No messages match your criteria.</p>
              <p className="text-xs text-[#64748B]">New inquiries sent via the Contact page will appear here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] font-bold text-[#64748B] uppercase tracking-wider border-b border-[#E2E8F0]">
                  <tr>
                    <th className="px-5 py-3.5">Sender</th>
                    <th className="px-5 py-3.5">Subject</th>
                    <th className="px-5 py-3.5">Message Snippet</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {data.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F8FAFC] transition">
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#0B1F4B] text-sm flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>{item.name}</span>
                        </p>
                        <p className="text-[#64748B]">{item.email} {item.phone ? `• ${item.phone}` : ''}</p>
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#0B1F4B]">
                        {item.subject || 'General Inquiry'}
                      </td>
                      <td className="px-5 py-4 max-w-sm text-[#334155] truncate">
                        {item.message}
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          className="text-xs font-semibold rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-[#0B1F4B] focus:border-[#2563EB] outline-hidden cursor-pointer"
                        >
                          <option value="NEW">New</option>
                          <option value="READ">Read</option>
                          <option value="RESPONDED">Responded</option>
                          <option value="CLOSED">Closed</option>
                        </select>
                      </td>
                      <td className="px-5 py-4 text-[#64748B] whitespace-nowrap">
                        {new Date(item.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedMessage(item);
                              setDetailModalOpen(true);
                              if (item.status === 'NEW') {
                                handleStatusChange(item.id, 'READ');
                              }
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition"
                            title="View Full Message"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedMessage(item);
                              setNotesModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition"
                            title="Internal Notes"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Delete Message"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {!loading && pagination.total > 0 && (
            <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between text-xs text-[#64748B]">
              <span>
                Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
                {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} records
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => fetchData(pagination.page - 1)}
                  disabled={pagination.page <= 1}
                  className="px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-[#0B1F4B] hover:bg-[#F1F5F9] disabled:opacity-40 transition flex items-center gap-1 font-semibold"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <span className="font-bold text-[#0B1F4B] px-2">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <button
                  onClick={() => fetchData(pagination.page + 1)}
                  disabled={pagination.page >= pagination.totalPages}
                  className="px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-[#0B1F4B] hover:bg-[#F1F5F9] disabled:opacity-40 transition flex items-center gap-1 font-semibold"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Details View Modal */}
      {detailModalOpen && selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E2E8F0] flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <div>
                <h3 className="text-base font-bold text-[#0B1F4B]">Message Details</h3>
                <p className="text-xs text-[#64748B]">From: {selectedMessage.name}</p>
              </div>
              <button
                onClick={() => setDetailModalOpen(false)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#E2E8F0] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-sm">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                <p className="text-xs text-[#64748B]">Sender Email: <strong className="text-[#0B1F4B]">{selectedMessage.email}</strong></p>
                {selectedMessage.phone && (
                  <p className="text-xs text-[#64748B]">Phone: <strong className="text-[#0B1F4B]">{selectedMessage.phone}</strong></p>
                )}
                <p className="text-xs text-[#64748B]">Topic/Subject: <strong className="text-[#2563EB]">{selectedMessage.subject || 'General'}</strong></p>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Message</h4>
                <p className="text-[#334155] whitespace-pre-wrap leading-relaxed">{selectedMessage.message}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>Received: {new Date(selectedMessage.createdAt).toLocaleString()}</span>
                <StatusBadge status={selectedMessage.status} />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
              <button
                onClick={() => handleDelete(selectedMessage.id)}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700"
              >
                Delete Message
              </button>
              <button
                onClick={() => {
                  setDetailModalOpen(false);
                  setNotesModalOpen(true);
                }}
                className="px-3 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0B1F4B] hover:bg-[#F1F5F9]"
              >
                Internal Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Internal Notes Modal */}
      {selectedMessage && (
        <NotesModal
          isOpen={notesModalOpen}
          onClose={() => setNotesModalOpen(false)}
          inquiryType="CONTACT"
          inquiryId={selectedMessage.id}
          inquiryTitle={`Message: ${selectedMessage.name} (${selectedMessage.subject || 'General'})`}
        />
      )}
    </AdminLayout>
  );
}

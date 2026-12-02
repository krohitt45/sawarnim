import { useState, useEffect } from 'react';
import {
  Search,
  Download,
  Filter,
  MessageSquare,
  Calendar,
  Trash2,
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle,
} from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { StatusBadge } from '../components/StatusBadge';
import { NotesModal } from '../components/NotesModal';
import { FollowUpModal } from '../components/FollowUpModal';
import {
  api,
  type DemoRequestRecord,
  type PaginationMeta,
} from '@/src/services/apiClient';

export function AdminDemoRequestsPage() {
  const [data, setData] = useState<DemoRequestRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 1,
  });

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  // Modals state
  const [selectedDemo, setSelectedDemo] = useState<DemoRequestRecord | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmedDate, setConfirmedDate] = useState('');
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [followUpModalOpen, setFollowUpModalOpen] = useState(false);

  const fetchData = async (page = 1) => {
    setLoading(true);
    try {
      const res = await api.getDemoRequests({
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
      console.error('Error fetching demo requests:', err);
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

  const handleStatusChange = async (item: DemoRequestRecord, newStatus: string) => {
    if (newStatus === 'CONFIRMED') {
      setSelectedDemo(item);
      setConfirmedDate(new Date().toISOString().split('T')[0]);
      setConfirmModalOpen(true);
      return;
    }

    try {
      const res = await api.updateDemoRequestStatus(item.id, newStatus);
      if (res.success && res.data) {
        setData((prev) =>
          prev.map((d) => (d.id === item.id ? { ...d, status: res.data!.status } : d)),
        );
      }
    } catch {
      alert('Failed to update status.');
    }
  };

  const handleConfirmDemoSubmit = async () => {
    if (!selectedDemo) return;
    try {
      const res = await api.updateDemoRequestStatus(
        selectedDemo.id,
        'CONFIRMED',
        confirmedDate ? new Date(confirmedDate).toISOString() : new Date().toISOString(),
      );
      if (res.success && res.data) {
        setData((prev) =>
          prev.map((d) => (d.id === selectedDemo.id ? { ...d, status: 'CONFIRMED', confirmedAt: res.data!.confirmedAt } : d)),
        );
        setConfirmModalOpen(false);
      }
    } catch {
      alert('Failed to confirm demo.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this demo request?')) return;
    try {
      const res = await api.deleteDemoRequest(id);
      if (res.success) {
        setData((prev) => prev.filter((item) => item.id !== id));
        setPagination((prev) => ({ ...prev, total: prev.total - 1 }));
        setDetailModalOpen(false);
      }
    } catch {
      alert('Failed to delete demo request.');
    }
  };

  const handleExportCsv = () => {
    const url = api.getExportUrl('demos', {
      search: search.trim() || undefined,
      status: status || undefined,
    });
    window.open(url, '_blank');
  };

  return (
    <AdminLayout
      title="Free Demo Class Requests"
      subtitle="Review preferred demo slots, confirm appointments, and follow up with parents."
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
              placeholder="Search by student, parent, email, phone, city..."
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
              <option value="CONTACTED">Contacted</option>
              <option value="REQUESTED">Requested</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-7 h-7 text-[#2563EB] animate-spin mb-2" />
              <p className="text-xs text-[#64748B]">Loading demo requests from database...</p>
            </div>
          ) : data.length === 0 ? (
            <div className="p-16 text-center space-y-2">
              <p className="text-sm font-bold text-[#0B1F4B]">No demo requests found.</p>
              <p className="text-xs text-[#64748B]">New demo class requests will be listed here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] font-bold text-[#64748B] uppercase tracking-wider border-b border-[#E2E8F0]">
                  <tr>
                    <th className="px-5 py-3.5">Student / Parent</th>
                    <th className="px-5 py-3.5">Contact Details</th>
                    <th className="px-5 py-3.5">Preferred Slot</th>
                    <th className="px-5 py-3.5">Program Track</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Requested Date</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {data.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F8FAFC] transition">
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#0B1F4B] text-sm">{item.studentName}</p>
                        <p className="text-[#64748B]">{item.studentClass} • Parent: {item.parentName}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-[#0B1F4B]">{item.email}</p>
                        <p className="text-[#64748B] font-mono">{item.phone}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#0B1F4B]">
                          {item.preferredDay || 'Flexible Day'}
                        </p>
                        <p className="text-[#64748B]">{item.preferredTime || 'Any Time'} ({item.preferredMode || 'Online'})</p>
                      </td>
                      <td className="px-5 py-4 font-medium text-[#334155] max-w-xs truncate">
                        {item.interestedProgram}
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={item.status}
                          onChange={(e) => handleStatusChange(item, e.target.value)}
                          className="text-xs font-semibold rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-[#0B1F4B] focus:border-[#2563EB] outline-hidden cursor-pointer"
                        >
                          <option value="NEW">New</option>
                          <option value="CONTACTED">Contacted</option>
                          <option value="REQUESTED">Requested</option>
                          <option value="CONFIRMED">Confirmed</option>
                          <option value="COMPLETED">Completed</option>
                          <option value="CANCELLED">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-5 py-4 text-[#64748B] whitespace-nowrap">
                        {new Date(item.requestedAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedDemo(item);
                              setDetailModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition"
                            title="View Full Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedDemo(item);
                              setNotesModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition"
                            title="Internal Notes"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedDemo(item);
                              setFollowUpModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-amber-600 hover:bg-amber-50 transition"
                            title="Schedule Follow-Up"
                          >
                            <Calendar className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Delete Record"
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

      {/* Confirmation Modal */}
      {confirmModalOpen && selectedDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0B1F4B]">Confirm Demo Session</h3>
                <p className="text-xs text-[#64748B]">
                  Confirming demo for {selectedDemo.studentName} ({selectedDemo.studentClass})
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F4B] uppercase tracking-wider mb-1.5">
                Confirmed Date
              </label>
              <input
                type="date"
                value={confirmedDate}
                onChange={(e) => setConfirmedDate(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1F4B] outline-hidden focus:border-[#2563EB]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#64748B] hover:bg-[#F1F5F9]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDemoSubmit}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                Confirm Appointment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Details View Modal */}
      {detailModalOpen && selectedDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E2E8F0] flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <div>
                <h3 className="text-base font-bold text-[#0B1F4B]">Demo Request Details</h3>
                <p className="text-xs text-[#64748B]">ID: {selectedDemo.id}</p>
              </div>
              <button
                onClick={() => setDetailModalOpen(false)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#E2E8F0] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">Student</h4>
                  <p className="font-semibold text-[#0B1F4B]">{selectedDemo.studentName}</p>
                  <p className="text-xs text-[#64748B]">Class: {selectedDemo.studentClass}</p>
                  {selectedDemo.city && <p className="text-xs text-[#64748B]">City: {selectedDemo.city}</p>}
                </div>
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">Parent</h4>
                  <p className="font-semibold text-[#0B1F4B]">{selectedDemo.parentName}</p>
                  <p className="text-xs text-[#64748B]">Email: {selectedDemo.email}</p>
                  <p className="text-xs text-[#64748B]">Phone: {selectedDemo.phone}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Preferred Preferences</h4>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] font-semibold text-[#0B1F4B]">
                    Day: {selectedDemo.preferredDay || 'Flexible'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] font-semibold text-[#0B1F4B]">
                    Time: {selectedDemo.preferredTime || 'Flexible'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] font-semibold text-[#0B1F4B]">
                    Mode: {selectedDemo.preferredMode || 'Online'}
                  </span>
                </div>
                <p className="text-xs text-[#334155] pt-1">
                  <strong className="text-[#0B1F4B]">Program:</strong> {selectedDemo.interestedProgram}
                </p>
                {selectedDemo.message && (
                  <p className="text-xs text-[#64748B] pt-2 border-t border-[#E2E8F0]">
                    Note from family: {selectedDemo.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>Requested: {new Date(selectedDemo.requestedAt).toLocaleString()}</span>
                <StatusBadge status={selectedDemo.status} />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
              <button
                onClick={() => handleDelete(selectedDemo.id)}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700"
              >
                Delete Request
              </button>
              <button
                onClick={() => {
                  setDetailModalOpen(false);
                  setNotesModalOpen(true);
                }}
                className="px-3 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0B1F4B] hover:bg-[#F1F5F9]"
              >
                Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Internal Notes Modal */}
      {selectedDemo && (
        <NotesModal
          isOpen={notesModalOpen}
          onClose={() => setNotesModalOpen(false)}
          inquiryType="DEMO"
          inquiryId={selectedDemo.id}
          inquiryTitle={`Demo: ${selectedDemo.studentName} (${selectedDemo.interestedProgram})`}
        />
      )}

      {/* Follow-up Scheduler Modal */}
      {selectedDemo && (
        <FollowUpModal
          isOpen={followUpModalOpen}
          onClose={() => setFollowUpModalOpen(false)}
          inquiryType="DEMO"
          inquiryId={selectedDemo.id}
          inquiryTitle={`Demo: ${selectedDemo.studentName} (${selectedDemo.phone})`}
          onScheduled={() => fetchData(pagination.page)}
        />
      )}
    </AdminLayout>
  );
}

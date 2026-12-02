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
} from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { StatusBadge } from '../components/StatusBadge';
import { NotesModal } from '../components/NotesModal';
import { FollowUpModal } from '../components/FollowUpModal';
import { SendEmailModal } from '../components/SendEmailModal';
import { Mail } from 'lucide-react';
import {
  api,
  type StudentInquiryRecord,
  type PaginationMeta,
} from '@/src/services/apiClient';

export function AdminStudentInquiriesPage() {
  const [data, setData] = useState<StudentInquiryRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 1,
  });

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [loading, setLoading] = useState(true);

  // Modals state
  const [selectedInquiry, setSelectedInquiry] = useState<StudentInquiryRecord | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [followUpModalOpen, setFollowUpModalOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  const fetchData = async (page = 1) => {
    setLoading(true);
    try {
      const res = await api.getStudentInquiries({
        page,
        limit: pagination.limit,
        search: search.trim() || undefined,
        status: status || undefined,
        studentClass: studentClass || undefined,
      });

      if (res.success && res.data) {
        setData(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      console.error('Error fetching student inquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(1);
  }, [status, studentClass]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData(1);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await api.updateStudentInquiryStatus(id, newStatus);
      if (res.success && res.data) {
        setData((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: res.data!.status } : item)),
        );
        if (selectedInquiry?.id === id) {
          setSelectedInquiry((prev) => (prev ? { ...prev, status: res.data!.status } : null));
        }
      }
    } catch {
      alert('Failed to update status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this inquiry? This will soft-delete the record.')) {
      return;
    }
    try {
      const res = await api.deleteStudentInquiry(id);
      if (res.success) {
        setData((prev) => prev.filter((item) => item.id !== id));
        setPagination((prev) => ({ ...prev, total: prev.total - 1 }));
        setDetailModalOpen(false);
      }
    } catch {
      alert('Failed to delete inquiry.');
    }
  };

  const handleExportCsv = () => {
    const url = api.getExportUrl('students', {
      search: search.trim() || undefined,
      status: status || undefined,
      studentClass: studentClass || undefined,
    });
    window.open(url, '_blank');
  };

  return (
    <AdminLayout
      title="Student Enrollment Inquiries"
      subtitle="Manage student admissions, parent inquiries, and curriculum leads."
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

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
              <Filter className="w-3.5 h-3.5" />
              <span>Filters:</span>
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1F4B] focus:border-[#2563EB] outline-hidden"
            >
              <option value="">All Statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="FOLLOW_UP">Follow Up</option>
              <option value="CONVERTED">Converted</option>
              <option value="CLOSED">Closed</option>
            </select>

            <select
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1F4B] focus:border-[#2563EB] outline-hidden"
            >
              <option value="">All Classes</option>
              <option value="Class 6">Class 6</option>
              <option value="Class 7">Class 7</option>
              <option value="Class 8">Class 8</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-7 h-7 text-[#2563EB] animate-spin mb-2" />
              <p className="text-xs text-[#64748B]">Fetching inquiries from database...</p>
            </div>
          ) : data.length === 0 ? (
            <div className="p-16 text-center space-y-2">
              <p className="text-sm font-bold text-[#0B1F4B]">No inquiries match your criteria.</p>
              <p className="text-xs text-[#64748B]">Try clearing your search query or status filters.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] font-bold text-[#64748B] uppercase tracking-wider border-b border-[#E2E8F0]">
                  <tr>
                    <th className="px-5 py-3.5">Student / Parent</th>
                    <th className="px-5 py-3.5">Contact Details</th>
                    <th className="px-5 py-3.5">Class & City</th>
                    <th className="px-5 py-3.5">Interested Program</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {data.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F8FAFC] transition">
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#0B1F4B] text-sm">{item.studentName}</p>
                        <p className="text-[#64748B]">Parent: {item.parentName}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-[#0B1F4B]">{item.email}</p>
                        <p className="text-[#64748B] font-mono">{item.phone}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-semibold text-[#0B1F4B]">{item.studentClass}</span>
                        {item.city && <p className="text-[#64748B]">{item.city}</p>}
                      </td>
                      <td className="px-5 py-4 font-medium text-[#334155] max-w-xs truncate">
                        {item.interestedProgram}
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          className="text-xs font-semibold rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-[#0B1F4B] focus:border-[#2563EB] outline-hidden cursor-pointer"
                        >
                          <option value="NEW">New</option>
                          <option value="CONTACTED">Contacted</option>
                          <option value="FOLLOW_UP">Follow Up</option>
                          <option value="CONVERTED">Converted</option>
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
                              setSelectedInquiry(item);
                              setDetailModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition"
                            title="View Full Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedInquiry(item);
                              setNotesModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition"
                            title="Internal Notes"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedInquiry(item);
                              setFollowUpModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-amber-600 hover:bg-amber-50 transition"
                            title="Schedule Follow-Up"
                          >
                            <Calendar className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedInquiry(item);
                              setEmailModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition"
                            title="Send Direct Email"
                          >
                            <Mail className="w-4 h-4" />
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

          {/* Pagination Footer */}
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
      {detailModalOpen && selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E2E8F0] flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <div>
                <h3 className="text-base font-bold text-[#0B1F4B]">Student Inquiry Details</h3>
                <p className="text-xs text-[#64748B]">ID: {selectedInquiry.id}</p>
              </div>
              <button
                onClick={() => setDetailModalOpen(false)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#E2E8F0] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Student Information
                  </h4>
                  <p className="font-semibold text-[#0B1F4B] text-base">{selectedInquiry.studentName}</p>
                  <p className="text-xs text-[#64748B]">Class: {selectedInquiry.studentClass}</p>
                  {selectedInquiry.schoolName && (
                    <p className="text-xs text-[#64748B]">School: {selectedInquiry.schoolName}</p>
                  )}
                  {selectedInquiry.city && (
                    <p className="text-xs text-[#64748B]">City: {selectedInquiry.city}</p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Parent Contact
                  </h4>
                  <p className="font-semibold text-[#0B1F4B] text-base">{selectedInquiry.parentName}</p>
                  <p className="text-xs text-[#64748B]">Email: {selectedInquiry.email}</p>
                  <p className="text-xs text-[#64748B]">Phone: {selectedInquiry.phone}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Program & Inquiry
                </h4>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#0B1F4B]">{selectedInquiry.interestedProgram}</span>
                  {selectedInquiry.learningMode && (
                    <span className="px-2 py-0.5 rounded text-[11px] bg-blue-100 text-blue-700 font-medium">
                      {selectedInquiry.learningMode}
                    </span>
                  )}
                </div>
                {selectedInquiry.message && (
                  <div className="mt-3 pt-3 border-t border-[#E2E8F0]">
                    <p className="text-xs font-semibold text-[#64748B] mb-1">Message from Parent:</p>
                    <p className="text-xs text-[#334155] whitespace-pre-wrap">{selectedInquiry.message}</p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-[#64748B] pt-2">
                <span>Submitted: {new Date(selectedInquiry.createdAt).toLocaleString()}</span>
                <StatusBadge status={selectedInquiry.status} />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
              <button
                onClick={() => handleDelete(selectedInquiry.id)}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700"
              >
                Delete Inquiry
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setDetailModalOpen(false);
                    setEmailModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-xl border border-blue-200 bg-blue-50 text-xs font-semibold text-[#2563EB] hover:bg-blue-100 flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email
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
                <button
                  onClick={() => {
                    setDetailModalOpen(false);
                    setFollowUpModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8]"
                >
                  Schedule Follow-Up
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Internal Notes Modal */}
      {selectedInquiry && (
        <NotesModal
          isOpen={notesModalOpen}
          onClose={() => setNotesModalOpen(false)}
          inquiryType="STUDENT"
          inquiryId={selectedInquiry.id}
          inquiryTitle={`Student: ${selectedInquiry.studentName} (${selectedInquiry.parentName})`}
        />
      )}

      {/* Follow-up Scheduler Modal */}
      {selectedInquiry && (
        <FollowUpModal
          isOpen={followUpModalOpen}
          onClose={() => setFollowUpModalOpen(false)}
          inquiryType="STUDENT"
          inquiryId={selectedInquiry.id}
          inquiryTitle={`Student: ${selectedInquiry.studentName} (${selectedInquiry.phone})`}
          onScheduled={() => fetchData(pagination.page)}
        />
      )}

      {/* Send Email Modal */}
      {selectedInquiry && (
        <SendEmailModal
          isOpen={emailModalOpen}
          onClose={() => setEmailModalOpen(false)}
          recipientEmail={selectedInquiry.email}
          recipientName={selectedInquiry.parentName}
          relatedEntityType="STUDENT_INQUIRY"
          relatedEntityId={selectedInquiry.id}
        />
      )}
    </AdminLayout>
  );
}

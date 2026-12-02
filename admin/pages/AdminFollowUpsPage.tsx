import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  XCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { StatusBadge } from '../components/StatusBadge';
import {
  api,
  type InquiryFollowUpRecord,
  type PaginationMeta,
} from '@/src/services/apiClient';

export function AdminFollowUpsPage() {
  const [data, setData] = useState<InquiryFollowUpRecord[]>([]);
  const [scope, setScope] = useState<'today' | 'overdue' | 'upcoming' | 'all'>('today');
  const [status, setStatus] = useState<string>('PENDING');
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 1,
  });

  const fetchFollowUps = async (page = 1) => {
    setLoading(true);
    try {
      const res = await api.getFollowUps({
        scope: scope,
        status: status || undefined,
        page,
        limit: pagination.limit,
      });

      if (res.success && res.data) {
        setData(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      console.error('Failed to load follow-ups:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFollowUps(1);
  }, [scope, status]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await api.updateFollowUp(id, { status: newStatus });
      if (res.success) {
        fetchFollowUps(pagination.page);
      }
    } catch {
      alert('Failed to update follow-up status.');
    }
  };

  const getTargetUrl = (type: string) => {
    switch (type) {
      case 'STUDENT':
        return '/admin/inquiries/students';
      case 'DEMO':
        return '/admin/inquiries/demos';
      case 'SCHOOL':
        return '/admin/inquiries/schools';
      case 'CONTACT':
        return '/admin/inquiries/contacts';
      default:
        return '/admin/inquiries/students';
    }
  };

  return (
    <AdminLayout
      title="Follow-Up Management"
      subtitle="Track scheduled parent consultations, school review calls, and demo appointments."
    >
      <div className="space-y-6">
        {/* Scope Tabs */}
        <div className="bg-white p-2 rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setScope('today')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                scope === 'today'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#F8FAFC]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Today's Follow-Ups</span>
            </button>
            <button
              onClick={() => setScope('overdue')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                scope === 'overdue'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#F8FAFC]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Overdue Follow-Ups</span>
            </button>
            <button
              onClick={() => setScope('upcoming')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                scope === 'upcoming'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#F8FAFC]'
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Upcoming</span>
            </button>
            <button
              onClick={() => setScope('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                scope === 'all'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#F8FAFC]'
              }`}
            >
              <span>All Records</span>
            </button>
          </div>

          <div className="px-2">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0B1F4B] focus:border-[#2563EB] outline-hidden"
            >
              <option value="">All Statuses</option>
              <option value="PENDING">Pending</option>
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
              <p className="text-xs text-[#64748B]">Loading follow-ups from CRM database...</p>
            </div>
          ) : data.length === 0 ? (
            <div className="p-16 text-center space-y-2">
              <p className="text-sm font-bold text-[#0B1F4B]">No follow-ups scheduled in this view.</p>
              <p className="text-xs text-[#64748B]">
                {scope === 'today'
                  ? 'Great job! You have zero pending follow-ups scheduled for today.'
                  : 'Schedule follow-up reminders directly from any inquiry list or detail modal.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] font-bold text-[#64748B] uppercase tracking-wider border-b border-[#E2E8F0]">
                  <tr>
                    <th className="px-5 py-3.5">Scheduled Date & Time</th>
                    <th className="px-5 py-3.5">Channel Type</th>
                    <th className="px-5 py-3.5">Notes / Agenda</th>
                    <th className="px-5 py-3.5">Assigned Admin</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {data.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F8FAFC] transition">
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#0B1F4B] text-sm flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>{item.followUpDate}</span>
                        </p>
                        <p className="text-[#64748B]">{item.followUpTime || 'Any Time'}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#F1F5F9] text-[#475569]">
                          {item.inquiryType}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#334155] max-w-sm">
                        <p className="truncate font-medium">{item.notes || 'No agenda note specified.'}</p>
                      </td>
                      <td className="px-5 py-4 text-[#64748B]">
                        {item.assignedAdmin?.name || 'Staff'}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {item.status === 'PENDING' && (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(item.id, 'COMPLETED')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold transition"
                                title="Mark Completed"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Done</span>
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(item.id, 'CANCELLED')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 font-semibold transition"
                                title="Cancel Follow-Up"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Cancel</span>
                              </button>
                            </>
                          )}
                          <Link
                            to={getTargetUrl(item.inquiryType)}
                            className="inline-flex items-center gap-1 text-[#2563EB] hover:text-[#1D4ED8] font-semibold pl-2"
                          >
                            <span>Open</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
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
                  onClick={() => fetchFollowUps(pagination.page - 1)}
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
                  onClick={() => fetchFollowUps(pagination.page + 1)}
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
    </AdminLayout>
  );
}

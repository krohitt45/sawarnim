import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Sparkles,
  Building2,
  CalendarClock,
  ArrowRight,
  TrendingUp,
  Inbox,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { StatusBadge } from '../components/StatusBadge';
import {
  api,
  type DashboardStats,
  type RecentInquiryItem,
} from '@/src/services/apiClient';
import { useAdminAuth } from '../context/AdminAuthContext';

export function AdminDashboardPage() {
  const { admin } = useAdminAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recent, setRecent] = useState<RecentInquiryItem[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, recentRes, analyticsRes] = await Promise.all([
        api.getDashboardStats(),
        api.getRecentInquiries(8),
        api.getDashboardAnalytics(),
      ]);

      if (statsRes.success && statsRes.data) setStats(statsRes.data);
      if (recentRes.success && recentRes.data) setRecent(recentRes.data);
      if (analyticsRes.success && analyticsRes.data) setAnalytics(analyticsRes.data);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const getInquiryUrl = (type: string) => {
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
      title={`Welcome, ${admin?.name || 'Administrator'}`}
      subtitle="Here is an overview of student inquiries, demo bookings, and school leads."
      actions={
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0B1F4B] hover:bg-[#F8FAFC] transition shadow-xs disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#2563EB] ${refreshing ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      }
    >
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#2563EB] animate-spin mb-3" />
          <p className="text-sm font-medium text-[#64748B]">Loading business statistics from database...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* KPI Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Card 1: Total & New Inquiries */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Total Inquiries
                </span>
                <div className="p-2.5 rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Inbox className="w-5 h-5" />
                </div>
              </div>
              <div>
                <span className="text-3xl font-extrabold text-[#0B1F4B]">
                  {stats?.overview.totalInquiries ?? 0}
                </span>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-blue-100 text-blue-700">
                    {stats?.overview.newInquiries ?? 0} New
                  </span>
                  <span className="text-xs text-[#64748B]">Across all channels</span>
                </div>
              </div>
            </div>

            {/* Card 2: Student Inquiries */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Student Inquiries
                </span>
                <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>
              <div>
                <span className="text-3xl font-extrabold text-[#0B1F4B]">
                  {stats?.students.total ?? 0}
                </span>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-indigo-100 text-indigo-700">
                    {stats?.students.new ?? 0} Pending Review
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3: Free Demo Requests */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Demo Requests
                </span>
                <div className="p-2.5 rounded-xl bg-sky-50 text-sky-600">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
              <div>
                <span className="text-3xl font-extrabold text-[#0B1F4B]">
                  {stats?.demos.total ?? 0}
                </span>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-sky-100 text-sky-700">
                    {stats?.demos.new ?? 0} Unconfirmed
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4: Follow-Ups Due */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Follow-Ups Due
                </span>
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
                  <CalendarClock className="w-5 h-5" />
                </div>
              </div>
              <div>
                <span className="text-3xl font-extrabold text-[#0B1F4B]">
                  {stats?.overview.followUpsToday ?? 0}
                </span>
                <div className="flex items-center gap-2 mt-2">
                  {(stats?.overview.followUpsOverdue ?? 0) > 0 ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-rose-100 text-rose-700">
                      {stats?.overview.followUpsOverdue} Overdue
                    </span>
                  ) : (
                    <span className="text-xs text-emerald-600 font-semibold">All caught up</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link
              to="/admin/inquiries/students"
              className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/40 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-[#2563EB]" />
                <span className="text-xs font-semibold text-[#0B1F4B]">Enrollments</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition" />
            </Link>

            <Link
              to="/admin/inquiries/demos"
              className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/40 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
                <span className="text-xs font-semibold text-[#0B1F4B]">Demo Bookings</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition" />
            </Link>

            <Link
              to="/admin/inquiries/schools"
              className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/40 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-[#2563EB]" />
                <span className="text-xs font-semibold text-[#0B1F4B]">School Leads</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition" />
            </Link>

            <Link
              to="/admin/follow-ups"
              className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/40 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-4 h-4 text-[#2563EB]" />
                <span className="text-xs font-semibold text-[#0B1F4B]">Follow-Ups</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition" />
            </Link>
          </div>

          {/* Recent Inquiries Table */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
              <div>
                <h3 className="text-base font-bold text-[#0B1F4B]">Latest Submissions</h3>
                <p className="text-xs text-[#64748B]">Real-time submissions across all public website channels</p>
              </div>
              <span className="text-xs font-semibold text-[#64748B]">
                Showing {recent.length} records
              </span>
            </div>

            {recent.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0B1F4B]">Your dashboard is ready.</p>
                <p className="text-xs text-[#64748B]">
                  New inquiries submitted from the website forms will automatically appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8FAFC] text-[11px] font-bold text-[#64748B] uppercase tracking-wider border-b border-[#E2E8F0]">
                    <tr>
                      <th className="px-6 py-3.5">Name / Contact</th>
                      <th className="px-6 py-3.5">Channel</th>
                      <th className="px-6 py-3.5">Program / Subject</th>
                      <th className="px-6 py-3.5">Status</th>
                      <th className="px-6 py-3.5">Date</th>
                      <th className="px-6 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {recent.map((item) => (
                      <tr key={`${item.type}-${item.id}`} className="hover:bg-[#F8FAFC] transition">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-[#0B1F4B]">{item.name}</p>
                          <p className="text-xs text-[#64748B]">{item.email} • {item.phone}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#F1F5F9] text-[#475569]">
                            {item.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs text-[#334155] max-w-xs truncate">
                          {item.details}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="px-6 py-4 text-xs text-[#64748B]">
                          {new Date(item.createdAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link
                            to={getInquiryUrl(item.type)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                          >
                            <span>Manage</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

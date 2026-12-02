import { useState, useEffect } from 'react';
import { Database, ShieldCheck, Server, CheckCircle2, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { api, type HealthStatusResponse } from '../../services/apiClient';

export function AdminSettingsPage() {
  const [health, setHealth] = useState<HealthStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.checkHealth()
      .then((res) => {
        if (res.success && res.data) setHealth(res.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout
      title="System Settings & Diagnostics"
      subtitle="View operational configurations, security parameters, and database connectivity."
    >
      <div className="max-w-4xl space-y-6">
        {/* System Diagnostics */}
        <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-50 text-[#2563EB]">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0B1F4B]">Backend API Service</h3>
              <p className="text-xs text-[#64748B]">Operational diagnostics and database connection health</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Service Status
              </span>
              <div className="flex items-center gap-1.5 pt-1">
                {health?.status === 'healthy' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-sm font-bold text-emerald-700">Healthy & Online</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <span className="text-sm font-bold text-amber-700">Connecting / Standby</span>
                  </>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Database Engine
              </span>
              <div className="flex items-center gap-1.5 pt-1">
                <Database className="w-4 h-4 text-[#2563EB]" />
                <span className="text-sm font-bold text-[#0B1F4B]">Neon Cloud PostgreSQL</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                API Architecture
              </span>
              <div className="flex items-center gap-1.5 pt-1">
                <span className="text-sm font-bold text-[#0B1F4B]">REST / Prisma Client</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Summary */}
        <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0B1F4B]">Security Foundation</h3>
              <p className="text-xs text-[#64748B]">Active protection mechanisms across admin and public APIs</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#334155] pt-1">
            <div className="p-3.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between">
              <span className="font-semibold text-[#0B1F4B]">HTTP-Only Secure Cookies</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">Enabled</span>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between">
              <span className="font-semibold text-[#0B1F4B]">Brute-Force Login Rate Limiting</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">Active (5 req/15m)</span>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between">
              <span className="font-semibold text-[#0B1F4B]">Public Inquiries Rate Limiting</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">Active (10 req/15m)</span>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between">
              <span className="font-semibold text-[#0B1F4B]">CSV Injection Formula Shield</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">Active</span>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between">
              <span className="font-semibold text-[#0B1F4B]">Password Hash Algorithm</span>
              <span className="text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded">Bcrypt Salt 12</span>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between">
              <span className="font-semibold text-[#0B1F4B]">Audit Logging Engine</span>
              <span className="text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded">Active (Prisma DB)</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

import { useState, type FormEvent } from 'react';
import { User, Lock, CheckCircle2, Shield, Loader2 } from 'lucide-react';
import { AdminLayout } from '../components/AdminLayout';
import { useAdminAuth } from '../context/AdminAuthContext';
import { api } from '@/src/services/apiClient';

export function AdminProfilePage() {
  const { admin, refreshProfile } = useAdminAuth();

  const [name, setName] = useState(admin?.name || '');
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [updatingProfile, setUpdatingProfile] = useState(false);

  // Change Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const handleUpdateProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setUpdatingProfile(true);
    setProfileMsg(null);
    try {
      const res = await api.updateAdminProfile(name.trim());
      if (res.success) {
        setProfileMsg({ type: 'success', text: 'Profile name updated successfully.' });
        await refreshProfile();
      } else {
        setProfileMsg({ type: 'error', text: res.message || 'Failed to update profile.' });
      }
    } catch {
      setProfileMsg({ type: 'error', text: 'An unexpected error occurred.' });
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordMsg(null);

    if (newPassword.length < 8) {
      setPasswordMsg({ type: 'error', text: 'New password must be at least 8 characters long.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    setUpdatingPassword(true);
    try {
      const res = await api.changeAdminPassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });

      if (res.success) {
        setPasswordMsg({ type: 'success', text: res.message || 'Password changed successfully.' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPasswordMsg({ type: 'error', text: res.message || 'Failed to change password.' });
      }
    } catch {
      setPasswordMsg({ type: 'error', text: 'An unexpected error occurred.' });
    } finally {
      setUpdatingPassword(false);
    }
  };

  return (
    <AdminLayout
      title="Administrator Profile"
      subtitle="Manage your administrative credentials and security settings."
    >
      <div className="max-w-4xl space-y-8">
        {/* Account Details Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#E2E8F0]">
            <div className="w-16 h-16 rounded-2xl bg-[#0B1F4B] text-white flex items-center justify-center text-xl font-bold">
              {admin?.name?.charAt(0) || 'A'}
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#0B1F4B]">{admin?.name}</h3>
              <p className="text-xs text-[#64748B]">{admin?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EFF6FF] text-[#2563EB] border border-blue-200">
                  <Shield className="w-3 h-3" />
                  <span>{admin?.role}</span>
                </span>
                {admin?.lastLoginAt && (
                  <span className="text-xs text-[#94A3B8]">
                    Last active: {new Date(admin.lastLoginAt).toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Edit Name Form */}
          <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-lg">
            <h4 className="text-sm font-bold text-[#0B1F4B] flex items-center gap-2">
              <User className="w-4 h-4 text-[#2563EB]" />
              <span>Update Profile Name</span>
            </h4>

            {profileMsg && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold ${
                  profileMsg.type === 'success'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {profileMsg.text}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#0B1F4B] uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1F4B] focus:border-[#2563EB] outline-hidden"
              />
            </div>

            <button
              type="submit"
              disabled={updatingProfile}
              className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5"
            >
              {updatingProfile && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Name</span>
            </button>
          </form>
        </div>

        {/* Change Password Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-lg">
            <div className="mb-4">
              <h4 className="text-sm font-bold text-[#0B1F4B] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#2563EB]" />
                <span>Change Administrator Password</span>
              </h4>
              <p className="text-xs text-[#64748B] mt-1">
                Password must be at least 8 characters and include uppercase, lowercase, and numeric characters.
              </p>
            </div>

            {passwordMsg && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold ${
                  passwordMsg.type === 'success'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {passwordMsg.text}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#0B1F4B] uppercase tracking-wider mb-1.5">
                Current Password
              </label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1F4B] focus:border-[#2563EB] outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F4B] uppercase tracking-wider mb-1.5">
                New Password
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1F4B] focus:border-[#2563EB] outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F4B] uppercase tracking-wider mb-1.5">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1F4B] focus:border-[#2563EB] outline-hidden"
              />
            </div>

            <button
              type="submit"
              disabled={updatingPassword}
              className="px-5 py-2 bg-[#0B1F4B] hover:bg-[#15347B] disabled:opacity-50 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5"
            >
              {updatingPassword && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Update Password</span>
            </button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';
import {
  api,
  type AdminUser,
  getStoredAdminToken,
  removeStoredAdminToken,
} from '../../services/apiClient';

interface AdminAuthContextType {
  admin: AdminUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: { email: string; password: string }) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const checkAuth = async () => {
    try {
      const res = await api.getAdminMe();
      if (res.success && res.data) {
        setAdmin(res.data);
      } else {
        setAdmin(null);
        removeStoredAdminToken();
      }
    } catch {
      setAdmin(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (credentials: { email: string; password: string }) => {
    setIsLoading(true);
    try {
      const res = await api.adminLogin(credentials);
      if (res.success && res.data) {
        setAdmin(res.data.admin);
        return { success: true, message: res.message };
      } else {
        return { success: false, message: res.message || 'Login failed.' };
      }
    } catch (err: any) {
      return { success: false, message: err.message || 'An error occurred during login.' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.adminLogout();
    } finally {
      setAdmin(null);
    }
  };

  const refreshProfile = async () => {
    const res = await api.getAdminMe();
    if (res.success && res.data) {
      setAdmin(res.data);
    }
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        isLoading,
        isAuthenticated: !!admin,
        login,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}

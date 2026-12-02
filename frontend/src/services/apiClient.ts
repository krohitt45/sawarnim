/**
 * Swarnim Inotecs Unified Frontend API Client
 * Connects frontend forms, public UI, and the secure Admin Dashboard
 * directly to the backend REST APIs (/api/v1).
 */

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Array<{ field?: string; message: string }>;
  timestamp?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationMeta;
}

// ---------------------------------------------------------------------------
// PUBLIC MODELS
// ---------------------------------------------------------------------------

export interface StudentInquiryPayload {
  parentName: string;
  studentName: string;
  email: string;
  phone: string;
  studentClass: string;
  schoolName?: string;
  city?: string;
  interestedProgram: string;
  learningMode?: string;
  message?: string;
  consent: boolean;
}

export interface DemoRequestPayload {
  parentName: string;
  studentName: string;
  studentClass: string;
  email: string;
  phone: string;
  city?: string;
  interestedProgram: string;
  preferredMode?: string;
  preferredDay?: string;
  preferredTime?: string;
  message?: string;
  consent?: boolean;
}

export interface SchoolInquiryPayload {
  contactPerson: string;
  schoolName: string;
  designation?: string;
  email: string;
  phone: string;
  city?: string;
  state?: string;
  interestedIn: string[];
  classes?: string;
  estimatedStudents?: string;
  message?: string;
  consent?: boolean;
}

export interface ContactMessagePayload {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  consent?: boolean;
}

export interface HealthStatusResponse {
  status: 'healthy' | 'degraded';
  service: string;
  version: string;
  uptime: number;
  timestamp: string;
  database: {
    status: 'connected' | 'disconnected';
  };
}

export type EmailStatus = 'QUEUED' | 'PROCESSING' | 'SENT' | 'FAILED' | 'RETRYING' | 'CANCELLED';

export interface EmailLogRecord {
  id: string;
  recipientEmail: string;
  recipientName?: string | null;
  subject: string;
  emailType: string;
  relatedEntityType?: string | null;
  relatedEntityId?: string | null;
  provider: string;
  providerMessageId?: string | null;
  status: EmailStatus;
  htmlContent?: string | null;
  textContent?: string | null;
  attemptCount: number;
  maxAttempts: number;
  lastAttemptAt?: string | null;
  sentAt?: string | null;
  failedAt?: string | null;
  errorMessage?: string | null;
  metadata?: any;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// ADMIN MODELS
// ---------------------------------------------------------------------------

export type AdminRole = 'SUPER_ADMIN' | 'ADMIN' | 'STAFF';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  isActive?: boolean;
  lastLoginAt?: string | null;
  createdAt?: string;
}

export interface StudentInquiryRecord {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  studentClass: string;
  schoolName: string | null;
  city: string | null;
  interestedProgram: string;
  learningMode: string | null;
  message: string | null;
  status: 'NEW' | 'CONTACTED' | 'FOLLOW_UP' | 'CONVERTED' | 'CLOSED';
  createdAt: string;
  updatedAt: string;
}

export interface DemoRequestRecord {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  studentClass: string;
  city: string | null;
  interestedProgram: string;
  preferredMode: string | null;
  preferredDay: string | null;
  preferredTime: string | null;
  message: string | null;
  status: 'NEW' | 'CONTACTED' | 'REQUESTED' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  requestedAt: string;
  confirmedAt: string | null;
  createdAt: string;
}

export interface SchoolInquiryRecord {
  id: string;
  schoolName: string;
  contactPerson: string;
  designation: string | null;
  email: string;
  phone: string;
  city: string | null;
  state: string | null;
  interestedIn: string[];
  classes: string | null;
  estimatedStudents: string | null;
  message: string | null;
  status: 'NEW' | 'CONTACTED' | 'FOLLOW_UP' | 'DISCUSSION' | 'CONVERTED' | 'CLOSED';
  createdAt: string;
}

export interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: 'NEW' | 'READ' | 'RESPONDED' | 'CLOSED';
  createdAt: string;
}

export interface InquiryNoteRecord {
  id: string;
  inquiryType: 'STUDENT' | 'DEMO' | 'SCHOOL' | 'CONTACT';
  inquiryId: string;
  adminId: string;
  note: string;
  createdAt: string;
  admin: {
    id: string;
    name: string;
    email: string;
    role: AdminRole;
  };
}

export interface InquiryFollowUpRecord {
  id: string;
  inquiryType: 'STUDENT' | 'DEMO' | 'SCHOOL' | 'CONTACT';
  inquiryId: string;
  assignedAdminId: string | null;
  followUpDate: string;
  followUpTime: string | null;
  notes: string | null;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
  assignedAdmin?: {
    id: string;
    name: string;
    email: string;
    role: AdminRole;
  } | null;
}

export interface DashboardStats {
  overview: {
    totalInquiries: number;
    newInquiries: number;
    totalConverted: number;
    pendingFollowUps: number;
    followUpsToday: number;
    followUpsOverdue: number;
  };
  students: {
    total: number;
    new: number;
    converted: number;
  };
  demos: {
    total: number;
    new: number;
  };
  schools: {
    total: number;
    new: number;
    converted: number;
  };
  contacts: {
    total: number;
    new: number;
  };
}

export interface RecentInquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'STUDENT' | 'DEMO' | 'SCHOOL' | 'CONTACT';
  details: string;
  status: string;
  createdAt: string;
}

const TOKEN_KEY = 'swarnim_admin_jwt';

export function getStoredAdminToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredAdminToken(token: string, persist = true): void {
  try {
    if (persist) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      sessionStorage.setItem(TOKEN_KEY, token);
    }
  } catch {
    // Ignore storage issues
  }
}

export function removeStoredAdminToken(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore
  }
}

const getApiBaseUrl = (): string => {
  if (typeof import.meta.env.VITE_API_BASE_URL === 'string' && import.meta.env.VITE_API_BASE_URL.trim()) {
    return import.meta.env.VITE_API_BASE_URL.trim().replace(/\/+$/, '');
  }
  return import.meta.env.DEV ? 'http://localhost:5000/api/v1' : '/api/v1';
};

export const API_BASE_URL = getApiBaseUrl();

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const token = getStoredAdminToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token && !headers['Authorization']) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include', // Includes HTTP-only cookies
    });

    const data: ApiResponse<T> = await response.json().catch(() => ({
      success: response.ok,
      message: response.statusText || 'An unexpected error occurred.',
    }));

    if (!response.ok) {
      return {
        success: false,
        message: data.message || `Request failed with status ${response.status}`,
        errors: data.errors,
      };
    }

    return data;
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'Unable to connect to the server. Please check your network connection.',
    };
  }
}

export const api = {
  // Public
  checkHealth: () => request<HealthStatusResponse>('/health', { method: 'GET' }),
  createStudentInquiry: (payload: StudentInquiryPayload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  createDemoRequest: (payload: DemoRequestPayload) =>
    request('/demo-requests', { method: 'POST', body: JSON.stringify(payload) }),
  createSchoolInquiry: (payload: SchoolInquiryPayload) =>
    request('/school-inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  createContactMessage: (payload: ContactMessagePayload) =>
    request('/contact', { method: 'POST', body: JSON.stringify(payload) }),

  // Admin Auth
  adminLogin: async (credentials: { email: string; password: string }) => {
    const res = await request<{ token: string; admin: AdminUser }>('/admin/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    if (res.success && res.data?.token) {
      setStoredAdminToken(res.data.token);
    }
    return res;
  },
  adminLogout: async () => {
    try {
      await request('/admin/auth/logout', { method: 'POST' });
    } finally {
      removeStoredAdminToken();
    }
  },
  getAdminMe: () => request<AdminUser>('/admin/auth/me', { method: 'GET' }),
  updateAdminProfile: (name: string) =>
    request<AdminUser>('/admin/auth/profile', { method: 'PATCH', body: JSON.stringify({ name }) }),
  changeAdminPassword: (passwords: { currentPassword: string; newPassword: string; confirmPassword: string }) =>
    request('/admin/auth/change-password', { method: 'PATCH', body: JSON.stringify(passwords) }),

  // Dashboard
  getDashboardStats: () => request<DashboardStats>('/admin/dashboard/stats', { method: 'GET' }),
  getRecentInquiries: (limit = 10) =>
    request<RecentInquiryItem[]>(`/admin/dashboard/recent-inquiries?limit=${limit}`, { method: 'GET' }),
  getDashboardAnalytics: () => request<any>('/admin/dashboard/analytics', { method: 'GET' }),

  // Inquiries - Students
  getStudentInquiries: (query: Record<string, any> = {}) => {
    const qs = new URLSearchParams(query as any).toString();
    return request<PaginatedResult<StudentInquiryRecord>>(`/admin/inquiries/students?${qs}`, { method: 'GET' });
  },
  getStudentInquiryById: (id: string) =>
    request<StudentInquiryRecord>(`/admin/inquiries/students/${id}`, { method: 'GET' }),
  updateStudentInquiryStatus: (id: string, status: string) =>
    request<StudentInquiryRecord>(`/admin/inquiries/students/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteStudentInquiry: (id: string) =>
    request(`/admin/inquiries/students/${id}`, { method: 'DELETE' }),

  // Inquiries - Demos
  getDemoRequests: (query: Record<string, any> = {}) => {
    const qs = new URLSearchParams(query as any).toString();
    return request<PaginatedResult<DemoRequestRecord>>(`/admin/inquiries/demos?${qs}`, { method: 'GET' });
  },
  getDemoRequestById: (id: string) =>
    request<DemoRequestRecord>(`/admin/inquiries/demos/${id}`, { method: 'GET' }),
  updateDemoRequestStatus: (id: string, status: string, confirmedAt?: string | null) =>
    request<DemoRequestRecord>(`/admin/inquiries/demos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, confirmedAt }),
    }),
  deleteDemoRequest: (id: string) =>
    request(`/admin/inquiries/demos/${id}`, { method: 'DELETE' }),

  // Inquiries - Schools
  getSchoolInquiries: (query: Record<string, any> = {}) => {
    const qs = new URLSearchParams(query as any).toString();
    return request<PaginatedResult<SchoolInquiryRecord>>(`/admin/inquiries/schools?${qs}`, { method: 'GET' });
  },
  getSchoolInquiryById: (id: string) =>
    request<SchoolInquiryRecord>(`/admin/inquiries/schools/${id}`, { method: 'GET' }),
  updateSchoolInquiryStatus: (id: string, status: string) =>
    request<SchoolInquiryRecord>(`/admin/inquiries/schools/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteSchoolInquiry: (id: string) =>
    request(`/admin/inquiries/schools/${id}`, { method: 'DELETE' }),

  // Inquiries - Contacts
  getContactMessages: (query: Record<string, any> = {}) => {
    const qs = new URLSearchParams(query as any).toString();
    return request<PaginatedResult<ContactMessageRecord>>(`/admin/inquiries/contacts?${qs}`, { method: 'GET' });
  },
  getContactMessageById: (id: string) =>
    request<ContactMessageRecord>(`/admin/inquiries/contacts/${id}`, { method: 'GET' }),
  updateContactMessageStatus: (id: string, status: string) =>
    request<ContactMessageRecord>(`/admin/inquiries/contacts/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteContactMessage: (id: string) =>
    request(`/admin/inquiries/contacts/${id}`, { method: 'DELETE' }),

  // Notes
  getNotes: (inquiryType: string, inquiryId: string) =>
    request<InquiryNoteRecord[]>(`/admin/notes/${inquiryType}/${inquiryId}`, { method: 'GET' }),
  addNote: (inquiryType: string, inquiryId: string, note: string) =>
    request<InquiryNoteRecord>('/admin/notes', {
      method: 'POST',
      body: JSON.stringify({ inquiryType, inquiryId, note }),
    }),
  deleteNote: (id: string) => request(`/admin/notes/${id}`, { method: 'DELETE' }),

  // Follow-ups
  getFollowUps: (query: Record<string, any> = {}) => {
    const qs = new URLSearchParams(query as any).toString();
    return request<PaginatedResult<InquiryFollowUpRecord>>(`/admin/follow-ups?${qs}`, { method: 'GET' });
  },
  createFollowUp: (data: {
    inquiryType: string;
    inquiryId: string;
    followUpDate: string;
    followUpTime?: string;
    notes?: string;
    assignedAdminId?: string;
  }) => request<InquiryFollowUpRecord>('/admin/follow-ups', { method: 'POST', body: JSON.stringify(data) }),
  updateFollowUp: (id: string, data: { status?: string; notes?: string; followUpDate?: string; followUpTime?: string }) =>
    request<InquiryFollowUpRecord>(`/admin/follow-ups/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),

  // CSV Exports Helper
  getExportUrl: (resource: 'students' | 'demos' | 'schools' | 'contacts', query: Record<string, any> = {}) => {
    const qs = new URLSearchParams(query as any).toString();
    const token = getStoredAdminToken();
    const tokenQuery = token ? `&token=${encodeURIComponent(token)}` : '';
    return `${API_BASE_URL}/admin/inquiries/${resource}/export?${qs}${tokenQuery}`;
  },

  // Phase 11: Email System
  getEmailLogs: (query: Record<string, any> = {}) => {
    const qs = new URLSearchParams(query as any).toString();
    return request<EmailLogRecord[]>(`/admin/emails?${qs}`, { method: 'GET' });
  },
  getEmailLogById: (id: string) =>
    request<EmailLogRecord>(`/admin/emails/${id}`, { method: 'GET' }),
  retryEmail: (id: string) =>
    request<EmailLogRecord>(`/admin/emails/${id}/retry`, { method: 'POST' }),
  sendManualEmail: (data: {
    recipientEmail: string;
    recipientName?: string;
    subject: string;
    messageBody: string;
    relatedEntityType?: string;
    relatedEntityId?: string;
  }) =>
    request<EmailLogRecord>('/admin/emails/send-manual', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  triggerReminders: () =>
    request('/admin/emails/reminders/trigger', { method: 'POST' }),
};

export const adminApi = api;

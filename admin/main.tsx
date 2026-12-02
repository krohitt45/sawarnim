import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import '../frontend/src/styles/globals.css';
import {
  AdminAuthProvider,
  AdminProtectedRoute,
  AdminLoginPage,
  AdminDashboardPage,
  AdminStudentInquiriesPage,
  AdminDemoRequestsPage,
  AdminSchoolInquiriesPage,
  AdminContactMessagesPage,
  AdminFollowUpsPage,
  AdminEmailsPage,
  AdminProfilePage,
  AdminSettingsPage,
} from './index';

function AdminStandaloneApp() {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboardPage />
              </AdminProtectedRoute>
            }
          />
          <Route path="/admin/inquiries" element={<Navigate to="/admin/inquiries/students" replace />} />
          <Route
            path="/admin/inquiries/students"
            element={
              <AdminProtectedRoute>
                <AdminStudentInquiriesPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/inquiries/demos"
            element={
              <AdminProtectedRoute>
                <AdminDemoRequestsPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/inquiries/schools"
            element={
              <AdminProtectedRoute>
                <AdminSchoolInquiriesPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/inquiries/contacts"
            element={
              <AdminProtectedRoute>
                <AdminContactMessagesPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/follow-ups"
            element={
              <AdminProtectedRoute>
                <AdminFollowUpsPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/emails"
            element={
              <AdminProtectedRoute>
                <AdminEmailsPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/profile"
            element={
              <AdminProtectedRoute>
                <AdminProfilePage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <AdminProtectedRoute>
                <AdminSettingsPage />
              </AdminProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </AdminAuthProvider>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AdminStandaloneApp />
  </StrictMode>,
);

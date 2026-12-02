# Swarnim Inotecs — Admin CRM Control Panel Module

> Official administrative control panel, CRM lead management, and email tracking dashboard for **Swarnim Inotecs** (*"Don't Just Learn Technology. Build It."*).

---

## 📁 Module Organization

```text
admin/
├── components/                 # Reusable Admin UI Components & Modals
│   ├── AdminLayout.tsx         # Deep Navy Sidebar + Topbar Responsive Shell
│   ├── AdminProtectedRoute.tsx # Session Guard & Role Verification
│   ├── FollowUpModal.tsx       # Date & Time Follow-Up Scheduler
│   ├── NotesModal.tsx          # Internal Counselor Notes
│   ├── SendEmailModal.tsx      # Direct Branded Email Dispatcher
│   └── StatusBadge.tsx         # CRM Lead Status Pills (NEW, CONTACTED, etc.)
│
├── context/                    # Authentication & Session Management
│   └── AdminAuthContext.tsx    # Secure Admin Session Context & Tokens
│
├── pages/                      # Full CRM Dashboard Views
│   ├── AdminLoginPage.tsx      # Secure Administrator Login
│   ├── AdminDashboardPage.tsx  # KPI Counters, Metrics & Analytics
│   ├── AdminStudentInquiriesPage.tsx # Student Enrollment Inquiries
│   ├── AdminDemoRequestsPage.tsx    # Free Demo Session Requests
│   ├── AdminSchoolInquiriesPage.tsx  # School Partnership Inquiries
│   ├── AdminContactMessagesPage.tsx  # General Support & Contact Messages
│   ├── AdminFollowUpsPage.tsx       # Overdue, Today & Upcoming Follow-ups
│   ├── AdminEmailsPage.tsx          # Email Delivery Logs & Custom Dispatch
│   ├── AdminProfilePage.tsx         # Account Details & Change Password
│   └── AdminSettingsPage.tsx        # System Health & Connectivity Diagnostics
│
└── index.ts                    # Module Barrel Export
```

---

## 🔑 Accessing the Admin Panel

- **Local:** `http://localhost:5173/admin/login`
- **Production:** `https://swarniminotecs.com/admin/login`
- **Initial Super Admin:** `admin@swarniminotecs.com` / `SwarnimAdmin2026!`

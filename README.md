# Swarnim Inotecs — Full-Stack Educational Platform & Admin CRM

> *"Don't Just Learn Technology. Build It."*

Official web application, CRM control panel, and backend API service for **Swarnim Inotecs**, an innovative technology education institution for students in Classes 6–12 across Coding, AI, Robotics, Electronics, IoT, Web Development, and Automation.

---

## 🌟 Overview

The Swarnim Inotecs platform is a modern full-stack web application designed for high performance, accessibility, security, and delightful user experience.

- **Public Website (Phases 1–8)**: Multi-page React application covering Programs, Projects, About Us, Learning Journey, Schools, Students, Parents, Enrollment, and Demo Booking.
- **Backend API (Phase 9)**: Node.js, Express.js, TypeScript, Prisma ORM, Neon Cloud PostgreSQL, Zod validation, Helmet, CORS, and Rate Limiting.
- **Admin Dashboard & CRM (Phase 10)**: Secure administrative portal with JWT + HTTP-only cookies, inquiry lead management, internal notes, follow-up scheduler, CSV data export, and real database KPIs.
- **Email Notifications & Communication System (Phase 11)**: Transactional & automated email engine powered by Resend (with zero-crash mock fallback), 14 responsive branded email templates, database-backed queue & retry processor, inbound delivery webhooks, and Admin Email CRM dashboard (`/admin/emails`).

---

## 🚀 Quick Start (Development)

### 1. Prerequisites
- Node.js 18+ (Node 20 or 22 recommended)
- Cloud or local PostgreSQL (Neon connection already preconfigured in `backend/.env`)

### 2. Run the Backend API Server
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install --legacy-peer-deps

# Generate Prisma Client & sync DB schema
npx prisma generate
npx prisma db push

# Start the development server
npm run dev
# Backend runs on: http://localhost:5000
# REST API Base: http://localhost:5000/api/v1
```

### 3. Create the Initial Administrator Account
Admin accounts cannot be registered publicly. Create the first administrator using the secure backend CLI:

```bash
cd backend
npm run admin:create -- "Admin Name" "admin@swarniminotecs.com" "SecurePassword123!" "SUPER_ADMIN"
```

### 4. Run the Frontend Application
```bash
# In the root project directory:
npm install --legacy-peer-deps

# Start Vite dev server
npm run dev
# Public site: http://localhost:3000
# Admin Login: http://localhost:3000/admin/login
```

---

## 🛡️ Admin Dashboard & CRM Features

Access the control panel at `/admin/login`:

- **Dashboard Overview**: Live KPI metrics for total inquiries, unread submissions, demo requests, school leads, and overdue follow-ups.
- **Student Inquiries (`/admin/inquiries/students`)**: Searchable, paginated lead table with class/program filters, real-time status management, and CSV export.
- **Demo Requests (`/admin/inquiries/demos`)**: Manage free demo class bookings with appointment confirmation workflows.
- **School Leads (`/admin/inquiries/schools`)**: Institutional partnerships and STEM lab setup requests.
- **Contact Center (`/admin/inquiries/contacts`)**: General inquiry message center.
- **Follow-Ups Manager (`/admin/follow-ups`)**: CRM follow-up calendar (Today, Overdue, Upcoming) with quick-complete actions.
- **Internal Notes**: Team communication panel for any inquiry record.
- **Admin Profile & Settings**: Display name updates, password change with strength validation, and system diagnostics.

---

## 🧪 Testing

The backend includes an automated test suite covering all public REST endpoints and Phase 10 Admin CRM operations:

```bash
cd backend
npm test
```

---

## 📦 Production Builds

```bash
# Build Frontend
npm run build

# Build Backend
cd backend
npm run build
```

---

## 📡 REST API Reference (`/api/v1`)

### Public Endpoints
| Method | Endpoint | Description | Rate Limit |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Service health & Neon DB probe | 60 req / min |
| `POST` | `/api/v1/inquiries` | Student/Parent Enrollment Inquiry | 10 req / 15 min |
| `POST` | `/api/v1/demo-requests` | Free Demo Class Booking Request | 10 req / 15 min |
| `POST` | `/api/v1/school-inquiries` | Institutional Partnership Inquiry | 10 req / 15 min |
| `POST` | `/api/v1/contact` | General Contact Message | 10 req / 15 min |

### Admin Endpoints (Protected)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/auth/login` | Administrator authentication |
| `POST` | `/api/v1/admin/auth/logout` | Session invalidation |
| `GET` | `/api/v1/admin/auth/me` | Fetch active admin profile |
| `PATCH` | `/api/v1/admin/auth/profile` | Update profile display name |
| `PATCH` | `/api/v1/admin/auth/change-password` | Change administrator password |
| `GET` | `/api/v1/admin/dashboard/stats` | Real database KPI statistics |
| `GET` | `/api/v1/admin/dashboard/recent-inquiries` | Recent inquiries stream |
| `GET` | `/api/v1/admin/dashboard/analytics` | Status & channel analytics |
| `GET` | `/api/v1/admin/inquiries/students` | List student inquiries with pagination |
| `PATCH` | `/api/v1/admin/inquiries/students/:id` | Update student inquiry status |
| `DELETE`| `/api/v1/admin/inquiries/students/:id` | Soft delete student inquiry |
| `GET` | `/api/v1/admin/inquiries/students/export` | Export student inquiries as CSV |
| `GET` | `/api/v1/admin/inquiries/demos` | List demo requests |
| `PATCH` | `/api/v1/admin/inquiries/demos/:id` | Confirm/update demo request status |
| `DELETE`| `/api/v1/admin/inquiries/demos/:id` | Soft delete demo request |
| `GET` | `/api/v1/admin/inquiries/demos/export` | Export demo requests as CSV |
| `GET` | `/api/v1/admin/inquiries/schools` | List school partnership inquiries |
| `PATCH` | `/api/v1/admin/inquiries/schools/:id` | Update school inquiry status |
| `DELETE`| `/api/v1/admin/inquiries/schools/:id` | Soft delete school inquiry |
| `GET` | `/api/v1/admin/inquiries/schools/export` | Export school inquiries as CSV |
| `GET` | `/api/v1/admin/inquiries/contacts` | List general contact messages |
| `PATCH` | `/api/v1/admin/inquiries/contacts/:id` | Update contact message status |
| `DELETE`| `/api/v1/admin/inquiries/contacts/:id` | Soft delete contact message |
| `GET` | `/api/v1/admin/inquiries/contacts/export`| Export contact messages as CSV |
| `POST` | `/api/v1/admin/notes` | Add internal note to an inquiry |
| `GET` | `/api/v1/admin/notes/:type/:id` | List internal notes for an inquiry |
| `DELETE`| `/api/v1/admin/notes/:id` | Delete internal note |
| `GET` | `/api/v1/admin/follow-ups` | List follow-ups by scope (today/overdue/upcoming) |
| `POST` | `/api/v1/admin/follow-ups` | Schedule follow-up |
| `PATCH` | `/api/v1/admin/follow-ups/:id` | Update follow-up status |

---

## 📄 Phase Documentation

- [Phase 1: Brand & Layout](PHASE_1_COMPLETION.md)
- [Phase 3: Programs Catalog](PHASE_3_COMPLETION.md)
- [Phase 4: Learning Journey & Class Stages](PHASE_4_COMPLETION.md)
- [Phase 5: Projects & Student Inventions](PHASE_5_COMPLETION.md)
- [Phase 6: About Us & Brand Storytelling](PHASE_6_COMPLETION.md)
- [Phase 7: School Partnerships](PHASE_7_COMPLETION.md)
- [Phase 8: Students, Parents & Demo Flow](PHASE_8_COMPLETION.md)
- [Phase 9: Full-Stack Backend, Neon DB & APIs](PHASE_9_COMPLETION.md)
- [Phase 10: Admin Dashboard, Auth & CRM](PHASE_10_COMPLETION.md)

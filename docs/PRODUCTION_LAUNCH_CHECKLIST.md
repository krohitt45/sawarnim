# PRODUCTION LAUNCH CHECKLIST
## SWARNIM INOTECS — FINAL VERIFICATION GATE

Use this checklist prior to officially announcing the launch of `swarniminotecs.com`.

---

### 1. Infrastructure & Hosting
- [ ] Vercel project deployed and connected to `main` branch.
- [ ] Render / Railway backend deployed and healthy.
- [ ] Health probe `GET https://api.swarniminotecs.com/health` returns status `200` healthy.
- [ ] Database health probe `GET https://api.swarniminotecs.com/health/db` returns status `200` connected.
- [ ] Custom domain `swarniminotecs.com` active with valid SSL certificates.
- [ ] Subdomains `www.swarniminotecs.com` and `api.swarniminotecs.com` resolving properly.

### 2. Security Hardening
- [ ] Backend `NODE_ENV` is set to `production`.
- [ ] Helmet security headers active (HSTS, X-Content-Type-Options: nosniff, Frameguard).
- [ ] CORS strictly limits access to configured domains (`FRONTEND_ORIGIN`).
- [ ] Public inquiry forms rate-limited (preventing spam & DoS).
- [ ] Admin login endpoint protected by strict brute-force rate limiter.
- [ ] `JWT_SECRET` configured with a unique, cryptographically secure 64-character string.
- [ ] Admin authentication cookie marked `httpOnly: true`, `secure: true`, and `sameSite: none`.
- [ ] No `.env` files committed to version control.
- [ ] Error messages in production do not reveal server stack traces or internal paths.

### 3. Database & Persistence
- [ ] Neon PostgreSQL database schema fully synchronized (`prisma db push`).
- [ ] Connection pooling enabled with `-pooler` connection string.
- [ ] Multi-column indexes created for fast lead querying and status filtering.
- [ ] Automated daily snapshots verified in Neon Console.
- [ ] Manual database backup procedure tested and documented.

### 4. Email Communication System
- [ ] Resend API key generated and configured in backend environment.
- [ ] Sender domain `swarniminotecs.com` verified with SPF, DKIM, and DMARC DNS records.
- [ ] Test email sent successfully to external inbox.
- [ ] Student enrollment auto-acknowledgment received by test parent.
- [ ] Admin alert email received at `admin@swarniminotecs.com`.
- [ ] Demo booking confirmation email tested.
- [ ] Email logs verified in Admin CRM (`/admin/emails`).

### 5. Frontend & User Experience
- [ ] Production Vite build successful without any compilation warnings.
- [ ] Single Page Application rewrites working on all page refreshes (`vercel.json`).
- [ ] All 8 program tracks load correctly with interactive curricula.
- [ ] All 8 project case study pages render interactive components.
- [ ] Student Enrollment Inquiry form submits cleanly with validation feedback.
- [ ] Free Demo Booking form submits cleanly with date/time pickers.
- [ ] School Partnership Inquiry form captures institutional requirements.
- [ ] Contact Form sends feedback and stores in CRM.
- [ ] Mobile navigation drawer opens, navigates, and closes smoothly.
- [ ] Desktop navigation and dropdown menus operate without layout shift.
- [ ] Favicon, title, and Open Graph previews render accurately on WhatsApp/LinkedIn.

### 6. Admin Portal & CRM Control Panel
- [ ] Initial Super Admin account created via secure CLI tool.
- [ ] Login at `/admin/login` succeeds with valid credentials.
- [ ] Unauthenticated access to `/admin/*` redirects to login immediately.
- [ ] KPI Dashboard displays accurate live counters from PostgreSQL database.
- [ ] Student, Demo, School, and Contact tables support pagination, search, and status updates.
- [ ] Internal inquiry notes and follow-up reminders function as expected.
- [ ] CSV Export generates valid spreadsheets for lead auditing.
- [ ] Logout invalidates both JWT cookie and database session record.

### 7. Search Engine Optimization & Privacy
- [ ] `robots.txt` disallows `/admin`, `/admin/*`, and `/api/*` from search engine crawlers.
- [ ] `sitemap.xml` lists all 32 public marketing URLs with appropriate priorities.
- [ ] Canonical URLs point to `https://swarniminotecs.com/`.
- [ ] Privacy Policy and Terms of Service accessible in site footer.

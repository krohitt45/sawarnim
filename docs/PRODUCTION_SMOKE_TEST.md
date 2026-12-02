# PRODUCTION SMOKE TEST PROTOCOL
## SWARNIM INOTECS — 15-POINT POST-DEPLOYMENT VERIFICATION

Execute this smoke test immediately after completing a production deployment to verify end-to-end functionality across all systems.

---

### Test Matrix

| Step | Action | Expected Result | Pass / Fail |
| :---: | :--- | :--- | :---: |
| **1** | Open `https://swarniminotecs.com/` in clean incognito browser | Hero section loads, animations play smoothly, logo and fonts render crisp. | [ ] |
| **2** | Navigate through top navigation to Programs, Projects, About Us, and Schools | Pages load immediately without client-side exceptions or broken styling. | [ ] |
| **3** | Refresh any deep route (e.g., `https://swarniminotecs.com/programs/robotics`) | Route loads without 404 (verifies `vercel.json` SPA rewrites). | [ ] |
| **4** | Send `GET https://api.swarniminotecs.com/health` in browser or curl | Status `200 OK` with JSON `{ "status": "healthy", "service": "Swarnim Inotecs API" }`. | [ ] |
| **5** | Send `GET https://api.swarniminotecs.com/health/db` in browser or curl | Status `200 OK` with JSON `{ "database": "connected" }`. | [ ] |
| **6** | Submit Student Inquiry on `/enroll` with test details: `test.student@example.com` | Success toast appears, form clears, submission accepted in under 1 second. | [ ] |
| **7** | Submit Demo Request on `/book-demo` | Success confirmation card displays with selected track and slot. | [ ] |
| **8** | Verify Inboxes (Parent + Admin) | Parent receives branded acknowledgment email; admin receives lead alert. | [ ] |
| **9** | Navigate to `https://swarniminotecs.com/admin/dashboard` while logged out | Automatically redirected to `/admin/login` (verifies protected route guard). | [ ] |
| **10** | Log in with authorized admin credentials | Successfully redirected to `/admin/dashboard`; KPI counters display live metrics. | [ ] |
| **11** | Open `/admin/inquiries/students` | The newly submitted test student inquiry is visible at the top of the table. | [ ] |
| **12** | Update test student status to `CONTACTED` and add an internal note | Status badge turns blue; note appears with timestamp and admin name. | [ ] |
| **13** | Open `/admin/emails` | Email logs show `STUDENT_INQUIRY_PARENT_ACK` and `ADMIN_ALERT` in `SENT` status. | [ ] |
| **14** | Test mobile layout (Chrome DevTools toggle device: iPhone 14 / Pixel 7) | Navigation burger menu toggles smoothly; tables scroll horizontally without breaking layout. | [ ] |
| **15** | Click "Logout" in admin profile dropdown | Admin cookie is removed, database session revoked, redirected to login page. | [ ] |

---

### Emergency Contacts & Incident Escalation
If any smoke test step fails:
1. Check backend logs on [Render Logs](https://dashboard.render.com/) or [Railway Deployments](https://railway.app/).
2. Check frontend console for network or CORS errors.
3. If database is unreachable, check Neon Console status at [Neon Console](https://console.neon.tech/).
4. Refer to [PRODUCTION_ROLLBACK_GUIDE.md](file:///C:/Users/rohit/Downloads/sawarnim-main/sawarnim-main/docs/PRODUCTION_ROLLBACK_GUIDE.md).

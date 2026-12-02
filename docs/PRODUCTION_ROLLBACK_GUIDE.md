# PRODUCTION ROLLBACK GUIDE
## SWARNIM INOTECS — FAST RECOVERY PROCEDURES

In the event that an unexpected bug, critical regression, or outage occurs during or immediately after a production release, follow this guide to rapidly revert to the last known healthy state.

---

## 1. Frontend Rollback (Vercel)

Vercel provides **instant zero-downtime rollback** because every Git push produces a permanent immutable deployment URL.

### Instant Dashboard Rollback
1. Go to [Vercel Dashboard](https://vercel.com/dashboard) > Select **`sawarnim`**.
2. Click the **Deployments** tab.
3. Locate the previous stable deployment (the last deployment before the failing one).
4. Click the three dots (`...`) on the right side of the stable deployment row.
5. Select **Instant Rollback** (or **Promote to Production**).
6. Confirm the promotion.
7. Traffic will be routed to the previous build within **1 to 3 seconds**.

---

## 2. Backend Rollback (Render / Railway)

### On Render.com:
1. Go to [Render Dashboard](https://dashboard.render.com/) > Select **`swarnim-inotecs-api`**.
2. Go to **Events** or **Deploy History**.
3. Find the previous successful deployment.
4. Click **Roll back to this deploy**.
5. Render will immediately redeploy the previous Docker container / commit.

### Via Git:
If dashboard rollback is unavailable:
```bash
# Revert the latest commit
git revert HEAD --no-edit
git push origin main
```
Render and Vercel will detect the push and automatically deploy the clean reverted codebase.

---

## 3. Database Schema Rollback

If a Prisma schema change caused an issue:
1. **Never reset the database** (`prisma migrate reset` will drop production tables).
2. If using Neon Point-In-Time recovery, restore the branch to the exact timestamp before the schema push.
3. Update `DATABASE_URL` in backend hosting environment variables to point to the restored branch.
4. Restart the backend service.

---

## 4. Emergency Email Killswitch

If the email system begins sending duplicate emails, or encounters a severe loop:
1. Open your backend hosting environment variables (Render / Railway).
2. Change:
   ```env
   EMAIL_ENABLED=false
   ```
3. Save and redeploy.
4. This immediately instructs `EmailService.queueEmail` and `EmailService.processEmailQueue` to stop sending emails while preserving user submissions safely in the database.

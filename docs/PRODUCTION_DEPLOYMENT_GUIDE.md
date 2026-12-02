# PRODUCTION DEPLOYMENT GUIDE
## SWARNIM INOTECS — FULL-STACK CLOUD DEPLOYMENT PROTOCOL

This guide provides the official step-by-step instructions to deploy the Swarnim Inotecs application to production with high availability, security hardening, automated backups, and SSL encryption.

---

## Architecture Overview

```text
                        ┌──────────────────────────────────────────────┐
                        │              Custom Domain                   │
                        │            swarniminotecs.com                │
                        └──────────────────────┬───────────────────────┘
                                               │
                       ┌───────────────────────┴───────────────────────┐
                       │                                               │
                       ▼                                               ▼
     ┌───────────────────────────────────┐           ┌───────────────────────────────────┐
     │         Frontend Hosting          │           │          Backend Hosting          │
     │         (Vercel Platform)         │           │       (Render.com / Railway)      │
     │   swarniminotecs.com / www        │           │        api.swarniminotecs.com     │
     │                                   │           │                                   │
     │ - React 19 + Vite Static Bundle   │           │ - Node.js + Express API           │
     │ - Client-Side Routing (SPA)       │ ──REST──> │ - Helmet Security + Rate Limiting │
     │ - CDN Edge Caching                │           │ - Background Email Queue          │
     └───────────────────────────────────┘           └─────────────────┬─────────────────┘
                                                                       │
                                                       ┌───────────────┴───────────────┐
                                                       │                               │
                                                       ▼                               ▼
                                     ┌───────────────────────────────────┐   ┌───────────────────┐
                                     │         Database Cloud            │   │   Email Delivery  │
                                     │    (Neon Serverless Postgres)     │   │      (Resend)     │
                                     │                                   │   │                   │
                                     │ - Connection Pooling (-pooler)    │   │ - Transactional   │
                                     │ - Point-In-Time Recovery          │   │ - Parent Acks     │
                                     │ - Automated Daily Snapshots       │   │ - Admin Alerts    │
                                     └───────────────────────────────────┘   └───────────────────┘
```

---

## Step 1: Prepare GitHub Repository

1. Commit and push the verified codebase to your GitHub organization or personal repository:
   ```bash
   git add .
   git commit -m "feat: complete Phase 12 production deployment configuration"
   git push origin main
   ```
2. Verify that `.env` files are ignored by git (`.gitignore` verified).

---

## Step 2: Prepare Neon PostgreSQL Database

1. Sign in to your [Neon Console](https://console.neon.tech/).
2. Create or select the project for Swarnim Inotecs.
3. Under **Connection Details**, obtain:
   - **Pooled connection string** (ends with `-pooler`): Use for `DATABASE_URL`.
   - **Direct connection string**: Use for `DIRECT_URL`.
   Example:
   ```env
   DATABASE_URL="postgresql://user:password@ep-wispy-scene-bembu93i-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require"
   DIRECT_URL="postgresql://user:password@ep-wispy-scene-bembu93i.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require"
   ```

---

## Step 3: Deploy Backend API (Render.com / Railway)

### Option A: Deploying on Render (Recommended)
1. Go to [Render Dashboard](https://dashboard.render.com/) and click **New + > Web Service**.
2. Connect your GitHub repository: `sawarnim-main`.
3. Configure settings:
   - **Name**: `swarnim-inotecs-api`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install --legacy-peer-deps && npm run build`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/health`
4. Add Environment Variables (see Step 4 below).
5. Click **Create Web Service**.

### Option B: Deploying with Docker
A production multi-stage `Dockerfile` is provided in `backend/Dockerfile`:
```bash
docker build -t swarniminotecs-api:latest ./backend
docker run -p 5000:5000 --env-file backend/.env swarniminotecs-api:latest
```

---

## Step 4: Configure Backend Environment Variables

In your Render / Railway dashboard, add the following production variables:

| Variable | Recommended Value | Purpose |
| :--- | :--- | :--- |
| `NODE_ENV` | `production` | Enables production security & logging |
| `PORT` | `5000` | Port server listens on |
| `DATABASE_URL` | *Neon Pooled Connection String* | PostgreSQL database access |
| `DIRECT_URL` | *Neon Direct Connection String* | Prisma schema operations |
| `BACKEND_URL` | `https://api.swarniminotecs.com` | Public URL of backend |
| `CORS_ORIGINS` | `https://swarniminotecs.com,https://www.swarniminotecs.com,https://sawarnim.vercel.app` | Whitelist allowed domains |
| `JWT_SECRET` | *Strong 64-character random string* | Admin authentication tokens |
| `ADMIN_COOKIE_NAME` | `swarnim_admin_token` | HTTP-only session cookie name |
| `EMAIL_PROVIDER` | `resend` | Active email provider |
| `RESEND_API_KEY` | `re_...` | Live Resend API key |
| `EMAIL_FROM_NAME` | `Swarnim Inotecs` | Sender display name |
| `EMAIL_FROM_ADDRESS` | `admissions@swarniminotecs.com` | Verified domain sender address |
| `ADMIN_NOTIFICATION_EMAIL` | `admin@swarniminotecs.com` | Internal alert recipient |
| `EMAIL_ENABLED` | `true` | Master toggle for email system |

---

## Step 5: Deploy Frontend to Vercel

1. Log into your [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Add New > Project** and import the GitHub repository.
3. Configure the build settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./` (leave default)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install --legacy-peer-deps`
4. Add Frontend Environment Variable:
   - `VITE_API_BASE_URL`: `https://api.swarniminotecs.com/api/v1` (or your Render URL: `https://swarnim-inotecs-api.onrender.com/api/v1`)
   - `VITE_APP_ENV`: `production`
5. Click **Deploy**.

---

## Step 6: Connect Custom Domain & Configure DNS

In your domain registrar (e.g., GoDaddy, Namecheap, Cloudflare):

| Type | Name / Host | Value / Target | Purpose |
| :--- | :--- | :--- | :--- |
| **A** | `@` | `76.76.21.21` (Vercel IP) | Root domain `swarniminotecs.com` |
| **CNAME** | `www` | `cname.vercel-dns.com` | Subdomain `www.swarniminotecs.com` |
| **CNAME** | `api` | `swarnim-inotecs-api.onrender.com` | Backend API `api.swarniminotecs.com` |

---

## Step 7: Run Database Migrations in Production

From your local machine or hosting deployment hook, run:

```bash
cd backend
npx prisma db push
```
Or for migrations:
```bash
npx prisma migrate deploy
```

> ⚠️ **CAUTION**: Never run `npx prisma migrate reset` in production, as it deletes all records!

---

## Step 8: Initialize First Administrator Account

Admin accounts cannot be registered publicly. To create your initial Super Admin:

```bash
cd backend
npm run admin:create -- "Rohit Kumar" "admin@swarniminotecs.com" "YourStrongPassword2026!" "SUPER_ADMIN"
```

Once created, log in at `https://swarniminotecs.com/admin/login` and verify CRM access.

---

## Step 9: Post-Deployment Smoke Test

Follow [PRODUCTION_SMOKE_TEST.md](file:///C:/Users/rohit/Downloads/sawarnim-main/sawarnim-main/docs/PRODUCTION_SMOKE_TEST.md) to execute the 15-point verification checklist.

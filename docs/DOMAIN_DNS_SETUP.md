# DOMAIN AND DNS SETUP GUIDE
## SWARNIM INOTECS — CUSTOM DOMAIN ROUTING (`swarniminotecs.com`)

This guide explains how to map your custom domain `swarniminotecs.com` to the Vercel frontend and Render / Railway backend API.

---

## 1. Domain Structure & Routing Topology

- **`swarniminotecs.com`** (Apex / Root): Serves the public React web application.
- **`www.swarniminotecs.com`**: Automatically redirects to `https://swarniminotecs.com` (or serves website with SSL).
- **`api.swarniminotecs.com`**: Routes all REST API requests (`/api/v1/*`) to the backend server.
- **`/admin`**: The Admin Dashboard and CRM are accessed at `https://swarniminotecs.com/admin`.

---

## 2. DNS Records Configuration Table

Add the following DNS records in your domain registrar's DNS management panel (Cloudflare, GoDaddy, Namecheap, Hostinger, etc.):

| Type | Name / Host | Target / Value | TTL | Description |
| :--- | :--- | :--- | :--- | :--- |
| **A** | `@` | `76.76.21.21` | Auto (or 300) | Points root apex to Vercel global edge network |
| **CNAME** | `www` | `cname.vercel-dns.com` | Auto (or 300) | Points `www` subdomain to Vercel |
| **CNAME** | `api` | `swarnim-inotecs-api.onrender.com` | Auto (or 300) | Points `api` subdomain to backend hosting |
| **TXT** | `@` | `v=spf1 include:_spf.resend.com ~all` | Auto | SPF record for email deliverability |
| **CNAME** | `resend._domainkey` | `dkim.resend.com` | Auto | DKIM record for cryptographic email verification |
| **TXT** | `_dmarc` | `v=DMARC1; p=none;` | Auto | DMARC policy for anti-spoofing protection |

*(Note: Replace `swarnim-inotecs-api.onrender.com` with your exact backend hosting URL if using Railway, Fly.io, or AWS).*

---

## 3. Configuring Vercel Custom Domain

1. Open your project in the [Vercel Dashboard](https://vercel.com/).
2. Navigate to **Settings > Domains**.
3. Type `swarniminotecs.com` and click **Add**.
4. Select the option to add both `swarniminotecs.com` and `www.swarniminotecs.com` (with redirect).
5. Vercel will verify the DNS records and issue an automated Let's Encrypt SSL certificate.

---

## 4. Configuring Render Backend Custom Domain

1. Open your backend service in the [Render Dashboard](https://dashboard.render.com/).
2. Navigate to **Settings > Custom Domains**.
3. Click **Add Custom Domain** and enter `api.swarniminotecs.com`.
4. Render will verify the CNAME record and provision an automated SSL certificate.

---

## 5. SSL & DNS Verification Commands

Verify that DNS has propagated and SSL certificates are active:

```bash
# Check Apex A record
nslookup swarniminotecs.com

# Check API CNAME record
nslookup api.swarniminotecs.com

# Verify HTTPS SSL handshake
curl -I https://swarniminotecs.com
curl -I https://api.swarniminotecs.com/health
```

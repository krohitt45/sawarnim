# EMAIL PRODUCTION SETUP GUIDE
## SWARNIM INOTECS — RESEND CONFIGURATION & SENDER DOMAIN VERIFICATION

This guide details how to configure Resend for production email delivery, verify your custom domain `swarniminotecs.com`, and ensure emails never land in spam folders.

---

## 1. Create Resend Account & API Key

1. Sign up or log into [Resend](https://resend.com/).
2. Navigate to **API Keys** and click **Create API Key**.
3. Name: `Swarnim Inotecs Production API`.
4. Permission: **Full access** (or Sending access).
5. Copy the generated key (`re_...`).
6. Add it to your backend environment variables:
   ```env
   EMAIL_PROVIDER=resend
   RESEND_API_KEY=re_your_api_key_here
   EMAIL_FROM_NAME="Swarnim Inotecs"
   EMAIL_FROM_ADDRESS="admissions@swarniminotecs.com"
   ADMIN_NOTIFICATION_EMAIL="admin@swarniminotecs.com"
   EMAIL_ENABLED=true
   ```

---

## 2. Add and Verify Custom Domain

To send emails from `@swarniminotecs.com` rather than the default `onboarding@resend.dev`:

1. In the Resend Dashboard, go to **Domains > Add Domain**.
2. Enter: `swarniminotecs.com` (or a sending subdomain like `mail.swarniminotecs.com`).
3. Select your region (e.g., North America or Europe).
4. Resend will display three required DNS records:
   - **DKIM** (CNAME): Cryptographically verifies email authenticity.
   - **SPF** (TXT / MX): Authorizes Resend mail servers to send on your behalf.
   - **DMARC** (TXT): Specifies how receiving servers should treat unauthenticated mail.
5. Add each record in your DNS provider (Cloudflare, GoDaddy, Namecheap).
6. Click **Verify DNS Records** in the Resend dashboard.
7. Verification typically takes between 2 to 30 minutes. Once marked **Verified**, all emails sent from `admissions@swarniminotecs.com` will achieve 99%+ deliverability directly into parent inboxes.

---

## 3. Configuring Inbound Delivery Webhooks (Optional)

To track email delivery, bounces, and opens in real-time within your Admin CRM:

1. In the Resend Dashboard, go to **Webhooks > Add Webhook**.
2. **Endpoint URL**: `https://api.swarniminotecs.com/api/v1/webhooks/email`
3. **Events to listen for**:
   - `email.delivered`
   - `email.bounced`
   - `email.complained`
4. Copy the webhook signing secret and set it in your backend environment:
   ```env
   RESEND_WEBHOOK_SECRET=whsec_...
   ```
5. Click **Create Webhook**.

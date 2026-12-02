# ADMINISTRATOR SETUP & SECURITY MANAGEMENT
## SWARNIM INOTECS — SECURE ACCOUNT PROVISIONING & ACCESS POLICY

This document explains the security architecture of the Swarnim Inotecs Admin Portal and how to initialize and maintain authorized administrators.

---

## 1. Security Philosophy

1. **No Public Registration**: There is no self-registration endpoint for administrators. All admin accounts must be created using the secure server CLI tool or directly provisioned by an existing Super Admin.
2. **Cryptographic Hashing**: All passwords are encrypted with `bcrypt` (12 salt rounds), making them impervious to dictionary and rainbow table attacks.
3. **Double-Layer Authentication**:
   - HTTP-only session cookies with `secure: true` and `sameSite: none` (prevents cross-site scripting / token theft).
   - Database-backed session tokens in table `admin_sessions` with automatic expiration and revocation on logout.
4. **Audit Logging**: Every administrative action (status updates, deletion, follow-ups, internal notes) is permanently logged in `admin_audit_logs`.

---

## 2. Creating the Initial Super Administrator

To create the initial Super Administrator on a new production or staging environment:

1. Open your terminal in the `backend` directory.
2. Execute the CLI command:
   ```bash
   npm run admin:create -- "Full Name" "admin@swarniminotecs.com" "YourStrongPassword2026!" "SUPER_ADMIN"
   ```
3. The command will output:
   ```text
   [ADMIN SETUP] Creating administrator account:
     Name: Full Name
     Email: admin@swarniminotecs.com
     Role: SUPER_ADMIN
   ✅ Successfully created Super Admin: admin@swarniminotecs.com (ID: abc-123)
   ```

### Role Hierarchy
- **`SUPER_ADMIN`**: Full access to all CRM inquiries, admin profile management, system settings, data export, and lead deletion.
- **`ADMIN`**: Full access to manage student inquiries, demos, school leads, schedule follow-ups, and dispatch emails.
- **`STAFF`**: Read-only access to view inquiries and add internal notes.

---

## 3. Logging into the Control Panel

1. Navigate to: `https://swarniminotecs.com/admin/login`
2. Enter your email and password.
3. Upon successful verification:
   - An HTTP-only secure cookie is issued.
   - You are redirected to `/admin/dashboard`.
   - Your login timestamp is updated in the database.

---

## 4. Password Policy & Rotation

- Minimum length: 8 characters.
- Must include at least 1 uppercase letter, 1 number, and 1 special symbol.
- Administrators can change their password at any time by navigating to `/admin/profile`.
- When an administrator changes their password, all existing active sessions are terminated immediately.

# DATABASE BACKUP AND DISASTER RECOVERY
## SWARNIM INOTECS — NEON POSTGRESQL PERSISTENCE & RESTORE GUIDE

This document details the automated snapshot strategy, manual export procedures, and disaster recovery processes for the Swarnim Inotecs production database.

---

## 1. Automated Cloud Backup Strategy (Neon PostgreSQL)

Neon provides native storage-level point-in-time recovery and continuous backup:

1. **Continuous WAL Archiving**: Every transaction is archived continuously to cloud storage.
2. **Point-In-Time Restore (PITR)**: Neon supports restoring the database state to any exact second within the retention window (typically 7–30 days depending on the plan).
3. **Branching as Instant Snapshots**:
   - Before applying risky migrations or schema updates, create a branch in the Neon Console:
     `Branches > Create Branch > Name: "pre-phase-12-backup"`.
   - Creating a branch takes ~1 second and creates an isolated copy-on-write snapshot of the entire database.

---

## 2. Scheduled Manual Backups via `pg_dump`

In addition to Neon cloud snapshots, perform periodic manual backups of the PostgreSQL database before major releases.

### Prerequisites
- Install PostgreSQL client utilities (`pg_dump` / `psql`).

### Export Script (Windows PowerShell)
```powershell
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$dbUrl = "YOUR_NEON_DIRECT_DATABASE_URL"
$backupFile = "swarnim_backup_$timestamp.sql"

pg_dump "$dbUrl" --format=custom --file=$backupFile --verbose
Write-Host "Backup successfully saved to $backupFile"
```

### Export Script (Linux / macOS Bash)
```bash
#!/bin/bash
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="swarnim_backup_${TIMESTAMP}.sql"

pg_dump "$DATABASE_URL" \
  --format=custom \
  --compress=9 \
  --file="$BACKUP_FILE" \
  --verbose

echo "Backup saved to: $BACKUP_FILE"
```

---

## 3. Disaster Recovery & Database Restoration

### Scenario A: Restoring via Neon Point-In-Time Recovery (Console)
1. Navigate to [Neon Console](https://console.neon.tech/).
2. Select your project: `Swarnim Inotecs`.
3. Go to **Branches** > **Create Branch**.
4. Select **Restore from a point in time**.
5. Choose the exact date and timestamp prior to the incident.
6. Update your backend `DATABASE_URL` environment variable on Render / Railway to point to the restored branch.
7. Restart the backend service.

### Scenario B: Restoring from a `pg_dump` File
To restore a manual SQL dump to a fresh database:

```bash
pg_restore --clean --if-exists --no-owner --no-privileges \
  --dbname="YOUR_TARGET_DATABASE_URL" \
  "swarnim_backup_20261129_140000.sql"
```

---

## 4. Backup Frequency & Retention Policy

| Backup Type | Frequency | Retention Window | Storage Target |
| :--- | :--- | :--- | :--- |
| **Neon Automated WAL** | Continuous | 7–30 Days | Neon Cloud Storage |
| **Pre-Deployment Branch** | Before schema changes | 14 Days | Neon Isolated Branch |
| **Weekly Offline Dump** | Every Sunday | 90 Days | Encrypted S3 / Secure Storage |

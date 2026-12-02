# PRODUCTION MONITORING AND OBSERVABILITY
## SWARNIM INOTECS — SYSTEM HEALTH & UPTIME MONITORING

This document outlines the monitoring strategy, health check probes, error reporting, and alerting setup for Swarnim Inotecs production services.

---

## 1. Built-In Health Check Endpoints

The API provides two dedicated, zero-leakage health probes designed for load balancers and uptime monitoring services:

### A. General Application Health Probe
- **URL**: `GET https://api.swarniminotecs.com/health` (or `/api/v1/health`)
- **Success Status**: `200 OK`
- **Response**:
  ```json
  {
    "success": true,
    "message": "API service is healthy and operational.",
    "data": {
      "status": "healthy",
      "service": "Swarnim Inotecs API",
      "version": "1.0.0",
      "uptime": 12485.42,
      "timestamp": "2026-11-29T08:00:00.000Z",
      "database": {
        "status": "connected"
      }
    }
  }
  ```

### B. Dedicated Database Health Probe
- **URL**: `GET https://api.swarniminotecs.com/health/db` (or `/api/v1/health/db`)
- **Success Status**: `200 OK`
- **Response**:
  ```json
  {
    "success": true,
    "message": "Database is connected and responding to queries.",
    "data": {
      "database": "connected",
      "timestamp": "2026-11-29T08:00:00.000Z"
    }
  }
  ```

---

## 2. Setting Up External Uptime Monitoring (Free)

To receive immediate email or SMS alerts if the site or API ever goes down, set up a free monitoring service like **UptimeRobot** or **Better Stack**:

1. Create a free account at [Better Stack](https://betterstack.com/) or [UptimeRobot](https://uptimerobot.com/).
2. Create Monitor 1:
   - **Type**: HTTP(s)
   - **URL**: `https://swarniminotecs.com`
   - **Interval**: 3 minutes
3. Create Monitor 2:
   - **Type**: HTTP(s)
   - **URL**: `https://api.swarniminotecs.com/health`
   - **Interval**: 1 minute
4. Configure alerts: send notifications to `admin@swarniminotecs.com` and developer phones on outage.

---

## 3. Production Logging Strategy

The backend uses structured timestamped logging (`backend/src/utils/logger.ts`):
- **Server Startup**: Confirms port, environment, and database handshake.
- **Request Profiling**: Logs HTTP method, URL, status code, and response time in milliseconds.
- **Security Alerts**: Logs rate-limit breaches and CORS origin rejections with client IP.
- **Redaction**: Passwords, JWT secrets, full credit cards, and minor student PII are never printed to logs.

To view live production logs:
- **Render**: Dashboard > Web Service > Logs tab.
- **Railway**: Project > Deployments > View Logs.
- **Docker**: `docker logs -f swarnim-inotecs-backend`.

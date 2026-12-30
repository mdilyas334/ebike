# Data Retention, Privacy & Deletion Policy

## 1. Purpose
Punjab E-Bike Tracking & Community is an independent applicant-support platform. Personal data is collected only for applicant tracking, private evidence review, anonymized community statistics, and evidence-based reports.

## 2. What is collected
- Account: email, Firebase UID, full name, WhatsApp number, role, timestamps.
- Application: application number, category, district/tehsil/city/address, balloting result, BOP SMS details, reported stage, consent version/timestamp.
- Evidence: uploaded files in private Drive folder `Punjab-EBike-Evidence` + metadata/classification/review notes.
- Operations: status history, correction requests, admin logs, reports, announcements.

## 3. Access
- Applicants can access only their own dashboard records.
- Admin access is restricted to emails in `CFG.ADMINS` and verified per request via Firebase ID token.
- Public statistics are aggregated and anonymized; no names, emails, phone numbers, addresses, application numbers, or evidence files are exposed.

## 4. Evidence classification & honesty
- `self_reported`: applicant entered, unreviewed.
- `screenshot_supported`: admin received supporting file.
- `admin_verified`: admin reviewed evidence for stated claim.
- Admin verification is never presented as government verification.

## 5. Retention
- Active applicant records are retained while the account/application remains relevant to the community platform.
- Status history is append-only and preserved.
- Admin logs retained for accountability.
- Reports may retain aggregate figures even after individual deletion requests.

## 6. Deletion & correction requests
- Applicants can update contact details, SMS info, progress, and evidence directly in Dashboard.
- Full name and application number changes require admin approval (`CorrectionRequests`).
- Account deletion: Dashboard → Profile & Corrections → **Request account deletion**.
  - Admin reviews in Admin → **Corrections** tab.
  - On approval, personal identifying fields in `Applicants` are anonymized (`[deleted]`, address/WhatsApp cleared) and evidence review notes marked `[account deleted]`.
  - Aggregate counts (district, balloting, stage, SMS status) may remain to preserve statistics integrity.
  - Firebase Auth account should be manually deleted in Firebase Console by admin if full account removal is required.

## 7. Backups
- Manual dated backups via Admin → Google Sheets → **Create backup copy**.
- Google Sheets version history provides restore points.
- Evidence remains in Drive under owner control.

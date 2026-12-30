# Security & Launch Testing Checklist

## Applicant Isolation
- [ ] Applicant A cannot open Applicant B's data by changing `application_id` in requests (backend always keys by verified email).
- [ ] `getMyData` returns only rows matching the caller's email.
- [ ] `updateStatus`, `updateContact`, `uploadEvidence`, `requestCorrection` require sign-in and use the token email.
- [ ] Public stats/announcements/reports never contain personal identifiers.

## Admin Authorization
- [ ] Non-admin signed-in user calling `adminOverview` / `adminList` gets `Forbidden: admin only`.
- [ ] `adminClassify`, `adminResolveCorrection`, `adminGenerateReport`, `adminUpdateSettings`, `adminRunBackup` reject non-admin tokens.
- [ ] `CFG.ADMINS` contains the real admin email (no placeholder).
- [ ] Admin `role` in `Applicants` sheet matches `admin`.

## Duplicate Prevention
- [ ] Submitting an application number already used by another account is rejected (`This application number is already registered.`).
- [ ] Same account cannot submit twice (`You already have an application on file.`).
- [ ] Duplicate attempt appears in `AdminLogs` and increments Admin Overview counter.
- [ ] Concurrent submission test: two quick submits for same number → only one succeeds (`LockService`).

## Evidence Privacy
- [ ] Uploaded files live in private folder `Punjab-EBike-Evidence`.
- [ ] File viewers restricted to uploader email + admin emails.
- [ ] `fileUrlFor` returns `null` if caller is not viewer/editor.
- [ ] Inline preview works for uploader and admin; other users cannot preview.
- [ ] Redaction warning displayed before upload.

## Authentication
- [ ] Register / Login / Logout / Forgot Password work.
- [ ] Password reset email received and link works.
- [ ] Email verification banner shown for unverified users; resend works.
- [ ] Firebase authorized domains include Cloudflare worker domain.

## Statistics & Reports
- [ ] Public stats match `Applicants` sheet counts.
- [ ] Small-sample warning appears when `n < 5`.
- [ ] Public reports show Methodology / Limitations when present.
- [ ] PDF and CSV exports download correctly and contain no personal data.
- [ ] Unpublished reports are not returned by `listReports`.

## Backup & Recovery
- [ ] Admin → Google Sheets → Create backup copy creates dated copy in Drive.
- [ ] `AdminLogs` records `run_backup`.
- [ ] Test restoring a backup copy in a safe test sheet.

## Deployment Checks
- [ ] `Code.gs` deployed as **New version** after last edit.
- [ ] `setup()` run after schema changes.
- [ ] `APPS_SCRIPT_URL` set as Worker runtime Secret (not Build variable).
- [ ] `npm run build` succeeds (Linux case-sensitive filenames: `HowItWorks.jsx`).
- [ ] `/privacy`, `/terms`, `/whatsapp` load and link correctly.

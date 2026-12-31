# Punjab E-Bike Tracking & Community

**Track Progress. Share Evidence. Raise Your Voice.**

An  independent applicant-support platform for the Punjab Student E-Bike Scheme.

> **Disclaimer:** This is an independent applicant community platform and is **not affiliated with the Punjab Government, Bank of Punjab (BOP), or any official government portal**. Admin verification on this platform is not government verification.

---

## Live Architecture
Browser (React + Vite + Tailwind)
│
▼
Cloudflare Workers + Static Assets
├── /api/* → worker.js proxy
└── /* → dist/ (SPA fallback)
│
▼
Google Apps Script Web App (Code.gs)
├── Firebase ID token verification
├── Google Sheets (primary data store)
└── Google Drive (private evidence storage)

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, React Router 6, Recharts 2, Lucide icons, jsPDF (lazy-loaded)
- **Authentication:** Firebase Auth (email/password + password reset + email verification)
- **Backend:** Google Apps Script JSON API (`doPost` single endpoint, action-based dispatch)
- **Database:** Google Sheets (`Applicants` single row per person + support tabs)
- **Evidence storage:** Private Google Drive folder `Punjab-EBike-Evidence`
- **Hosting:** Cloudflare Workers & Static Assets
- **Repository:** GitHub (`mdilyas334/ebike`)

---

## Website Progress — Full Log (Phases 1–5)

### Core Foundation (Initial Build)
- [x] Vite + React + Tailwind project structure
- [x] Firebase Auth integration (`AuthContext`, `ProtectedRoute`, `AdminRoute`)
- [x] Cloudflare Worker `/api` proxy with manual 302 handling + `APPS_SCRIPT_URL` secret
- [x] `Code.gs` action-based API with Firebase token verification and admin role check
- [x] Consolidated `Applicants` sheet (one row per applicant) + support tabs
- [x] Application onboarding form with privacy consent (`PRIVACY_VERSION`)
- [x] 10-stage progress tracking with append-only `StatusHistory`
- [x] Private evidence upload (JPG/PNG/PDF, max 3 MB, Drive viewer ACLs)
- [x] Admin dashboard: Overview, Applicants, Evidence Review, Reports, Announcements, Sheets, Logs
- [x] Public stats + charts, announcements, reports
- [x] CSV exports and duplicate application-number protection (`LockService`)

### Phase 1 — Public Site & Homepage (Complete)
- [x] Homepage hero aligned to spec + 6 live community stats cards from `publicStats`
- [x] Latest 3 announcements preview on homepage
- [x] WhatsApp community invitation card
- [x] New public pages: `/privacy` (Privacy Policy), `/terms` (Terms & Conditions), `/whatsapp` (standalone WhatsApp page)
- [x] Updated navigation & footer links (desktop + mobile)
- [x] Statistics upgrades: "Last updated" timestamp, sample size `n`, small-sample warning (`n < 5`), `SelectedNoSmsBar` chart, district "Small sample" badges, data-limitations card

### Phase 2 — Applicant Experience (Complete)
- [x] BOP SMS status changed from boolean to 3-state: `yes` / `no` / `not_sure`
- [x] Migration helper `migrateSmsStatus()` in `Code.gs`
- [x] Link uploaded evidence to status updates (`StatusHistory.evidence_id`)
- [x] History view displays linked evidence filename
- [x] Email verification banner + resend verification email (`AuthContext.resendVerification`)
- [x] Account deletion request flow (`field: account_deletion`)
- [x] Admin applicant filters: district, balloting, SMS (yes/no/not sure)
- [x] Admin table & detail modal show 3-state SMS + linked evidence

### Phase 3 — Admin Upgrades & System Settings (Complete)
- [x] Applicant filters + filtered CSV export
- [x] Evidence internal review notes (`Evidence.review_notes`, admin-only)
- [x] Duplicate submission attempt counter on Admin Overview (logged to `AdminLogs`)
- [x] System Settings tab — admin can edit WhatsApp link via `ScriptProperties`
- [x] `SettingsContext` + `getSettings` / `adminUpdateSettings` actions; dynamic WhatsApp links site-wide
- [x] Dedicated Admin **Corrections & Deletion Requests** tab with Approve/Reject
- [x] Account deletion approval anonymizes personal fields while preserving aggregate counts

### Phase 4 — Reports & Exports (Complete)
- [x] Structured report fields: `reporting_period`, `methodology`, `limitations`
- [x] Public Reports page renders Methodology & Limitations sections when present
- [x] Client-side PDF export via lazy-loaded `jsPDF` (`src/lib/reportPdf.js`)
- [x] CSV export for any report (structured fields)
- [x] Report generator auto-fills methodology & limitations defaults
- [x] Admin report cards show Draft / Published status and PDF/CSV/Publish/Delete actions

### Phase 5 — Final Hardening & Documentation (Complete)
- [x] Inline evidence preview modal (`EvidencePreviewModal.jsx`) using private Google Drive `/preview` iframe
  - Available to applicant in Dashboard → Evidence
  - Available to admin in Evidence Review and Applicant Detail modal
  - Keeps "Open in Drive" fallback button
- [x] One-click spreadsheet backup from Admin → Google Sheets (`adminRunBackup`), creates dated copy in Drive and logs to `AdminLogs`
- [x] `README.md` complete progress & architecture documentation
- [x] `RETENTION.md` data retention, privacy, and deletion policy
- [x] `SECURITY_TESTING.md` security & launch testing checklist

---

## Google Sheets Data Model

### `Applicants` (one row per person; application fields blank until submitted)
`email, uid, full_name, whatsapp, role, user_created_at, application_id, application_number, normalized, category, app_created_at, district, tehsil, city, address, balloting_result, balloting_reported_at, sms_received, sms_sender, sms_date, sms_type, current_stage, last_update_date, status_reported_at, consent_version, consent_accepted_at`

### Support Tabs
- `StatusHistory`: `application_id, stage, note, evidence_id, reported_at` (append-only)
- `Evidence`: `evidence_id, application_id, email, drive_file_id, file_name, classification, uploaded_at, reviewed_by, reviewed_at, review_notes`
- `CorrectionRequests`: `request_id, email, application_id, field, new_value, status, created_at, reviewed_by, reviewed_at`
- `Announcements`: `id, title, body, published, created_at`
- `Reports`: `report_id, title, body, type, published, reporting_period, methodology, limitations, created_by, created_at`
- `AdminLogs`: `admin_email, action, details, created_at`

---

## API Actions (`POST /api`)

Request: `{ action, idToken?, data }` → Response: `{ ok: true, data }` or `{ ok: false, error }`

**Public**
- `getSettings`
- `publicStats` `{ district }`
- `listAnnouncements`
- `listReports`

**Applicant**
- `getProfile` `{ full_name?, whatsapp? }`
- `getMyData`
- `submitApplication`
- `updateStatus` `{ stage, note, evidence_id }`
- `uploadEvidence` `{ base64, file_name, mime_type }`
- `updateContact` `{ whatsapp, address }`
- `requestCorrection` `{ field, new_value }`

**Admin**
- `adminOverview`, `adminList`, `adminApplicantDetail`, `adminEvidence`, `adminClassify`
- `adminCreateAnn`, `adminUpdateAnn`, `adminDeleteAnn`
- `adminListCorrections`, `adminResolveCorrection`
- `adminLogs`, `adminSheetInfo`, `adminRunBackup`
- `adminGenerateReport`, `adminPublishReport`, `adminDeleteReport`
- `adminUpdateSettings`

---

## Setup & Deployment

### 1. Apps Script
1. Open the Google Sheet `1a1KHb1SaANko9Q5ydm-ooRni-fyL0zoaNXtJKkNgu0U`.
2. Extensions → Apps Script → paste `Code.gs`.
3. Set `CFG.ADMINS` to your real admin Google email.
4. **Run `setup()` once** (creates/updates headers).
5. If upgrading from boolean SMS: run `migrateSmsStatus()` once.
6. **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Note: after any `Code.gs` change, use **Manage deployments → Edit → New version → Deploy**.

### 2. Cloudflare Workers
1. Repository connected to Cloudflare Workers Builds (`ebike`).
2. `wrangler.jsonc` handles build (`npm run build`) and static assets (`./dist`).
3. Add runtime Secret `APPS_SCRIPT_URL` in Worker Settings → Variables and Secrets (not Build variables).
4. SPA fallback is configured via `not_found_handling: "single-page-application"`.

### 3. Firebase Auth
- Firebase Console → Authentication → Settings → Authorized domains:
  - `ebike.mdilyas334wb.workers.dev`
  - `localhost` (if local dev)
- Sign in once with the admin email so the `Applicants` row is created with `role: admin`.

---

## Backup & Recovery

See `RETENTION.md` and use:
- **Manual backup:** Admin → Google Sheets → **Create backup copy** (calls `adminRunBackup`, saves `EBike-Backup-YYYY-MM-DD-HHmmss` in Drive).
- **Automatic sheets history:** Google Sheets File → Version history (daily restore points).
- **Monthly archive:** download the dated backup copy to local storage / secondary Drive.
- **Evidence files:** Drive folder `Punjab-EBike-Evidence` remains in the owner's Drive; copy periodically.
- **Restore:** open the backup copy → File → Make a copy → replace `CFG.SHEET_ID` temporarily or copy sheets back into production sheet; redeploy Apps Script if needed.

---

## Known Limitations (Free-Tier Stack)
- Evidence upload cap is **3 MB** (base64 through Cloudflare Worker; 5 MB exceeds request limits).
- Google Sheets is the primary store (no Row-Level Security; access enforced in `Code.gs` via `verify()` + `requireAdmin()`).
- Inline Drive preview requires the viewer to be signed into the authorized Google account in the same browser; "Open in Drive" is always available as fallback.
- No automated public individual search (privacy by design).
- Firebase web API key is public by design; security relies on Apps Script token verification + authorized domains.

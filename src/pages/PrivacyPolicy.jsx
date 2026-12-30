import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, FileText, AlertTriangle } from 'lucide-react';
import { PRIVACY_VERSION, WHATSAPP_LINK } from '../lib/constants';
import { useSettings } from '../context/SettingsContext';
export default function PrivacyPolicy() {
  const { whatsapp_link } = useSettings();
const waLink = whatsapp_link || WHATSAPP_LINK;
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-900">Privacy Policy</h1>
        <p className="text-sm text-slate-600 mt-1">
          Privacy version {PRIVACY_VERSION}. Independent applicant-support platform — not affiliated with the Punjab Government or Bank of Punjab.
        </p>
      </div>

      <div className="card space-y-4 text-sm text-slate-700 leading-relaxed">
        <section>
          <h2 className="font-bold text-brand-900 text-base flex items-center gap-2">
            <ShieldCheck size={18} /> 1. Who we are
          </h2>
          <p className="mt-2">
            Punjab E-Bike Tracking &amp; Community is an independent community platform for applicants of the Punjab Student E-Bike Scheme. It is not an official Punjab Government, Bank of Punjab (BOP), or government scheme website. We do not claim official status or government verification.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">2. What information we collect</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Account details: full name, email address, WhatsApp number, and authentication identifiers.</li>
            <li>Application details: application number, applicant category, balloting result reported by you, and current reported stage.</li>
            <li>Location details: district, tehsil, city/town, and residential address you choose to provide.</li>
            <li>BOP SMS details: whether you report receiving an SMS, sender, date, and type/purpose.</li>
            <li>Supporting evidence you upload: screenshots or PDF documents.</li>
            <li>Consent records: privacy policy version and acceptance timestamp.</li>
            <li>Correction requests and status history entries you submit.</li>
          </ul>
          <p className="mt-2">
            Do not upload CNIC images, bank account details, or unrelated sensitive personal information. Redact unnecessary personal information from screenshots before uploading.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">3. Why we collect it</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>To let you track your own reported application progress.</li>
            <li>To allow platform administrators to review submitted evidence and correction requests.</li>
            <li>To generate anonymized, aggregated community statistics.</li>
            <li>To prepare evidence-based community reports, distinguishing self-reported, screenshot-supported, and admin-verified information.</li>
            <li>To operate and maintain the community WhatsApp invitation and announcements.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base flex items-center gap-2">
            <Lock size={18} /> 4. Privacy and access controls
          </h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Personal details, residential address, application number, and uploaded evidence are private and visible only to you and the platform admin.</li>
            <li>Public statistics are anonymized and aggregated; they never include names, emails, phone numbers, addresses, application numbers, or evidence files.</li>
            <li>Each applicant can access only their own dashboard records.</li>
            <li>There is no public individual applicant search.</li>
            <li>Evidence files are stored privately and shared only with the uploading applicant and platform administrators.</li>
            <li>Status history is append-only from the applicant interface so previous updates are preserved.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">5. Evidence classifications</h2>
          <p className="mt-2">
            Information is classified as <b>Self-reported / Unverified</b>, <b>Screenshot-supported</b>, or <b>Admin-verified</b>. Admin verification means a platform administrator reviewed the evidence for the stated claim. It does not mean government verification.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">6. Sharing and Google Sheets / storage</h2>
          <p className="mt-2">
            Data is stored in private administrative Google Sheets and private Google Drive evidence storage managed by the platform administrator. No applicant has direct spreadsheet access. We do not sell personal information. Personal information is not publicly displayed.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">7. Retention, correction, and deletion requests</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>You can request corrections to your full name or application number through the dashboard; these require admin approval.</li>
            <li>You can directly update editable contact details and reported progress from your dashboard.</li>
            <li>You may request deletion of your account or records by contacting the platform administrator. Some records may be retained where necessary for operational integrity, audit logs, dispute resolution, or applicable legal requirements.</li>
            <li>Administrative activity logs record important admin actions for accountability.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">8. WhatsApp community</h2>
          <p className="mt-2">
            Joining the WhatsApp group is voluntary. Group membership may expose your phone number to other members depending on WhatsApp&apos;s group privacy settings. No automated WhatsApp messages are sent by this platform.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">9. Consent and changes</h2>
          <p className="mt-2">
            Before submitting an application, you must accept this privacy policy. We store the consent version and timestamp. If this policy is updated, the privacy version value changes and updated consent may be requested where appropriate.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">10. Contact</h2>
          <p className="mt-2">
            For privacy questions, correction issues, or deletion requests, contact the platform administrator via the{' '}
            <a href={waLink} target="_blank" rel="noreferrer" className="text-brand-700 underline">
              community WhatsApp group
            </a>{' '}
            or the contact method published by the administrator.
          </p>
        </section>
      </div>

      <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs p-3 rounded-lg flex gap-2">
        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
        <span>
          This platform is an independent applicant support initiative and is not affiliated with, endorsed by, or connected to the Punjab Government, Bank of Punjab, or any official government portal.
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/terms" className="btn-secondary">
          <FileText size={15} /> Terms &amp; Conditions
        </Link>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </div>
    </div>
  );
}

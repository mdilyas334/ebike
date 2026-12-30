import { Link } from 'react-router-dom';
import { FileText, ShieldCheck, AlertTriangle } from 'lucide-react';
import { PRIVACY_VERSION, WHATSAPP_LINK } from '../lib/constants';
import { useSettings } from '../context/SettingsContext';
export default function Terms() {
  const { whatsapp_link } = useSettings();
const waLink = whatsapp_link || WHATSAPP_LINK;
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-900">Terms and Conditions</h1>
        <p className="text-sm text-slate-600 mt-1">
          Privacy policy version {PRIVACY_VERSION}. Please read these terms before using the platform.
        </p>
      </div>

      <div className="card space-y-4 text-sm text-slate-700 leading-relaxed">
        <section>
          <h2 className="font-bold text-brand-900 text-base flex items-center gap-2">
            <ShieldCheck size={18} /> 1. Independent community platform
          </h2>
          <p className="mt-2">
            Punjab E-Bike Tracking &amp; Community is an independent applicant-support community platform. It is not an official Punjab Government, Bank of Punjab (BOP), or government scheme website, and it is not affiliated with or endorsed by any government authority. Admin verification on this platform is not government verification.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">2. Community-reported information</h2>
          <p className="mt-2">
            Application progress, balloting results, BOP SMS status, locations, and supporting evidence are self-reported by applicants unless explicitly labelled otherwise. Information may be incomplete, unverified, or inaccurate. Always confirm official information through official channels.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">3. Eligibility and account rules</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Use one account per applicant and one application number per account.</li>
            <li>Duplicate application numbers are blocked globally after normalization.</li>
            <li>Provide accurate information and do not impersonate another applicant.</li>
            <li>Do not attempt to access another applicant&apos;s records or bypass access controls.</li>
            <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">4. Evidence uploads and acceptable use</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Only upload JPG, JPEG, PNG, or PDF files within the platform size limit.</li>
            <li>Redact CNIC numbers, bank details, and unnecessary personal information before uploading evidence.</li>
            <li>Do not upload malicious files, altered documents, or unrelated content.</li>
            <li>Previously uploaded evidence remains preserved for review history unless removed under a valid deletion process.</li>
            <li>Administrators may review, label, or classify evidence for the stated claim.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">5. Corrections and account changes</h2>
          <p className="mt-2">
            Contact details, reported SMS information, progress, and evidence can be updated from the dashboard. Changes to your full name and application number require administrator approval and may be rejected if they conflict with duplicate-prevention rules or cannot be verified.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">6. Public statistics and reports</h2>
          <p className="mt-2">
            Public statistics and reports are anonymized and aggregated. They are community-reported unless labelled admin-verified. Reports must distinguish self-reported, screenshot-supported, and admin-verified information and must not present unverified allegations as established facts. Do not use small-sample district figures as official rankings.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">7. WhatsApp community</h2>
          <p className="mt-2">
            Participation in the community WhatsApp group is voluntary. Joining may expose your phone number to other group members depending on WhatsApp privacy settings. Group discussions are not official platform announcements. Platform announcements are published on the Announcements page by the administrator.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">8. Account suspension and content removal</h2>
          <p className="mt-2">
            The administrator may remove content, reject correction requests, or restrict accounts that violate these terms, submit duplicates, upload abusive or malicious files, or attempt to compromise platform security or other applicants&apos; privacy.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">9. Disclaimer and limitation of liability</h2>
          <p className="mt-2">
            This platform is provided for community support and informational purposes. We do not guarantee uninterrupted availability, accuracy of applicant-reported data, or any particular outcome regarding your official application. To the extent permitted by applicable law, the platform and its volunteer administrators are not liable for decisions made in reliance on community-reported statistics or reports.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">10. Changes to these terms</h2>
          <p className="mt-2">
            These terms may be updated as the platform evolves. Continued use after updates constitutes acceptance of the revised terms. Material privacy changes may require updated consent where applicable.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-brand-900 text-base">11. Contact</h2>
          <p className="mt-2">
            Questions about these terms can be raised through the{' '}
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
          Independent applicant community platform — not affiliated with the Punjab Government or Bank of Punjab. Admin verification is not government verification.
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/privacy" className="btn-secondary">
          <FileText size={15} /> Privacy Policy
        </Link>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </div>
    </div>
  );
}

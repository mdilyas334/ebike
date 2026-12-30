import { Link } from 'react-router-dom';
import { MessageCircle, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/constants';
import { useSettings } from '../context/SettingsContext';
export default function WhatsApp() {
  const { whatsapp_link } = useSettings();
const waLink = whatsapp_link || WHATSAPP_LINK;
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-900">Join WhatsApp Group</h1>
        <p className="text-sm text-slate-600 mt-1">
          Connect with other Punjab E-Bike Scheme applicants for community discussions and updates.
        </p>
      </div>

      <div className="card bg-brand-50 border-brand-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="bg-brand-700 text-white p-3 rounded-xl shrink-0">
              <MessageCircle size={28} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-brand-900">
                Punjab E-Bike Applicants WhatsApp Community
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Join the group to participate in applicant discussions and general inquiries.
              </p>
            </div>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0"
          >
            <MessageCircle size={16} /> Join Group <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <div className="card space-y-3 text-sm text-slate-700">
        <h2 className="font-bold text-brand-900 flex items-center gap-2">
          <ShieldCheck size={18} /> Community guidelines
        </h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Treat all members with respect; no harassment or abusive language.</li>
          <li>Do not share another applicant&apos;s personal details, CNIC, phone number, address, or private screenshots without consent.</li>
          <li>Redact CNIC and bank details before sharing any screenshot.</li>
          <li>Clearly label unverified claims; do not present rumours as confirmed official information.</li>
          <li>Do not post spam, unrelated advertisements, or fraudulent links.</li>
          <li>Official announcements are published on the platform&apos;s Announcements page — verify important updates there.</li>
        </ul>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 flex gap-2">
        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
        <span>
          Joining is voluntary. WhatsApp group membership may expose your phone number to other members depending on WhatsApp&apos;s group privacy settings. No automated WhatsApp messages are sent by this platform. Joining the group does not change your account privacy settings on this website.
        </span>
      </div>

      <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 text-xs text-slate-600">
        This is an independent applicant community platform and is not affiliated with the Punjab Government or Bank of Punjab.
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/" className="btn-secondary">Back to Home</Link>
        <Link to="/privacy" className="btn-secondary">Privacy Policy</Link>
        <Link to="/terms" className="btn-secondary">Terms &amp; Conditions</Link>
      </div>
    </div>
  );
}

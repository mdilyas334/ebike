import { STAGES } from '../lib/constants';
import { CheckCircle2, ShieldCheck, FileText, AlertTriangle } from 'lucide-react';

export default function HowItWorks() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-brand-900">How It Works</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          This platform is an independent applicant-support initiative. Information submitted by applicants is self-reported unless reviewed and classified by the platform admin. Admin verification is not government verification.
        </p>
      </div>

      <section className="card">
        <h2 className="font-bold text-brand-900 flex items-center gap-2">
          <CheckCircle2 size={18} /> Application progress timeline (10 stages)
        </h2>
        <ol className="mt-4 grid sm:grid-cols-2 gap-3">
          {STAGES.map((s, i) => (
            <li key={s} className="flex items-center gap-3 border rounded-lg p-3 bg-slate-50">
              <span className="bg-brand-700 text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold shrink-0">
                {i + 1}
              </span>
              <span className="text-sm font-medium text-slate-800">{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-slate-500">
          Illustrative timeline only. Actual applicant progress depends on submitted information and official updates.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="card">
          <h2 className="font-bold text-brand-900 flex items-center gap-2">
            <FileText size={18} /> Evidence classifications
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="p-3 border rounded-lg">
              <span className="badge-slate">Self-reported / Unverified</span>
              <p className="mt-1 text-slate-600">Applicant entered the information. Not yet reviewed by admin.</p>
            </li>
            <li className="p-3 border rounded-lg">
              <span className="badge-amber">Screenshot-supported</span>
              <p className="mt-1 text-slate-600">Supporting evidence (screenshot/document) has been received.</p>
            </li>
            <li className="p-3 border rounded-lg">
              <span className="badge-green">Admin-verified</span>
              <p className="mt-1 text-slate-600">Platform admin reviewed and accepted the evidence for the stated claim.</p>
            </li>
          </ul>
          <p className="mt-3 text-xs text-slate-500">Admin verification is not government verification.</p>
        </section>

        <section className="card">
          <h2 className="font-bold text-brand-900 flex items-center gap-2">
            <ShieldCheck size={18} /> Privacy &amp; Tracking Rules
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>Personal details and evidence are never displayed publicly.</li>
            <li>Status history is append-only — previous updates are preserved.</li>
            <li>Each update receives a timestamp.</li>
            <li>Portal progress and BOP SMS information are tracked separately.</li>
            <li>One account per applicant, one application number per account.</li>
            <li>Duplicate application numbers are blocked globally.</li>
            <li>Name and application-number changes require admin approval.</li>
          </ul>
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 flex gap-2">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
            <span>When uploading evidence, redact CNIC, bank details and unnecessary personal information. Files are private and accessible only to you and the admin.</span>
          </div>
        </section>
      </div>
    </div>
  );
}
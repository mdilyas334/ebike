import { useState } from 'react';
import { Megaphone, AlertTriangle, ExternalLink, X } from 'lucide-react';

// Bump the version if you edit the card text so dismissed users see the new update again.
const STORAGE_KEY = 'ebike_phase2_card_v1';

export default function Phase2UpdateCard({ district }) {
  const [dismissed, setDismissed] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch { return false; }
  });

  if (dismissed) return null;

  const isLahore = String(district || '').trim().toLowerCase() === 'lahore';
  const districtLabel = district ? district : 'not set';

  function dismiss() {
    setDismissed(true);
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch { /* ignore */ }
  }

  return (
    <div className="card border-brand-200 bg-brand-50 relative">
      <button
        onClick={dismiss}
        className="absolute top-3 right-3 p-1 text-slate-400 hover:text-slate-700 hover:bg-white rounded"
        title="Dismiss"
        aria-label="Dismiss update"
      >
        <X size={16} />
      </button>

      <div className="flex items-start gap-3">
        <div className="bg-brand-700 text-white p-2 rounded-lg shrink-0">
          <Megaphone size={18} />
        </div>

        <div className="flex-1 space-y-3 pr-6">
          <div>
            <h2 className="font-bold text-brand-900">Phase 2 Distribution Update</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Last updated: 31 December 2026 · Community information, not an official notice
            </p>
          </div>

          <div
            className={`rounded-lg border p-3 text-sm ${
              isLahore
                ? 'bg-green-50 border-green-200 text-green-900'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            {isLahore ? (
              <p>
                <b>Lahore:</b> e-bike distribution is underway (30 Dec 2026 – 7 Jan 2027,
                9 a.m.–4 p.m., zone-wise at the distribution venue). Attend only if you have
                received an official delivery message after completing bank verification.
              </p>
            ) : (
              <p>
                <b>Your district ({districtLabel}):</b> distribution has started in Lahore
                first. Other districts will be scheduled in phases, division by division.
                The government aims to complete province-wide distribution by <b>April 2027</b>.
                Please wait for official intimation for your district — do not travel to
                Lahore without an invitation.
              </p>
            )}
          </div>

          <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5">
            <li>
              <b>Selection is not final delivery.</b> Biometric verification (guarantor) and
              physical verification (student + guarantor) are mandatory before the Bank of
              Punjab releases the bike.
            </li>
            <li>
              <b>BOP SMS (sender 9267):</b> review and accept loan terms at{' '}
              <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                dpl.bop.com.pk/pcap
              </span>{' '}
              when you receive it. This is a loan acceptance step, not a delivery confirmation.
            </li>
            <li>
              <b>Check your official status:</b>{' '}
              <a
                href="https://bikes.punjab.gov.pk"
                target="_blank"
                rel="noreferrer"
                className="text-brand-700 underline inline-flex items-center gap-1"
              >
                bikes.punjab.gov.pk <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <b>Helplines:</b> 042-99030288 (verification issues) · 042-99212260 (general)
            </li>
          </ul>

          <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs p-2.5 rounded-lg flex gap-2">
            <AlertTriangle size={14} className="shrink-0 mt-0.5" />
            <span>
              The genuine process never asks for your OTP, PIN, or password. Never pay any
              agent. Always type bikes.punjab.gov.pk manually in your browser.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

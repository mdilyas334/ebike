import { useEffect, useState } from 'react';
import { apiCall } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { STAGES, DISTRICTS, WHATSAPP_LINK, PRIVACY_VERSION } from '../lib/constants';
import Loading from '../components/Loading';
import EvidenceBadge from '../components/EvidenceBadge';
import EvidencePreviewModal from '../components/EvidencePreviewModal';
import Phase2UpdateCard from '../components/Phase2UpdateCard';
import {
  MessageCircle, Upload, CheckCircle2, Clock, FileText, UserCog,
  ExternalLink, AlertTriangle, Mail, Trash2
} from 'lucide-react';

function smsStatusLabel(sms) {
  const s = sms?.status || (sms?.received === true ? 'yes' : sms?.received === false ? 'no' : '');
  if (s === 'yes') return 'Received';
  if (s === 'not_sure') return 'Not sure';
  if (s === 'no') return 'Not received';
  return '—';
}

export default function Dashboard() {
  const { getToken, refreshProfile, profile, firebaseUser, resendVerification } = useAuth();
  const { whatsapp_link } = useSettings();
  const waLink = whatsapp_link || WHATSAPP_LINK;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('overview');
  const [verificationMsg, setVerificationMsg] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const token = await getToken();
      const d = await apiCall('getMyData', {}, token);
      setData(d);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleResendVerification() {
    try {
      setVerificationMsg('');
      await resendVerification();
      setVerificationMsg('Verification email sent. Please check your inbox.');
    } catch (e) {
      setVerificationMsg(e.message || 'Unable to send verification email.');
    }
  }

  const VerificationBanner = () => {
    if (!firebaseUser || firebaseUser.emailVerified) return null;
    return (
      <div className="space-y-1">
        <div className="bg-amber-50 border border-amber-200 text-amber-900 text-sm p-3 rounded-lg flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <Mail size={16} /> Your email address is not verified yet. Please check your inbox for the verification link.
          </span>
          <button onClick={handleResendVerification} className="btn-secondary text-xs">
            Resend verification email
          </button>
        </div>
        {verificationMsg && <div className="text-xs text-slate-600">{verificationMsg}</div>}
      </div>
    );
  };

  if (loading) return <Loading text="Loading your dashboard…" />;
  if (error) return <div className="card text-red-600">{error}</div>;
  if (!data) return null;

  if (!data.application) {
    return (
      <div className="space-y-4">
        <VerificationBanner />
        <OnboardingForm onCreated={load} />
      </div>
    );
  }

  const d = data;
  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'progress', label: 'Progress', icon: Clock },
    { id: 'evidence', label: 'Evidence', icon: Upload },
    { id: 'history', label: 'History', icon: CheckCircle2 },
    { id: 'profile', label: 'Profile & Corrections', icon: UserCog },
    { id: 'whatsapp', label: 'WhatsApp Community', icon: MessageCircle }
  ];

  return (
    <div className="space-y-5">
      <VerificationBanner />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-brand-900">My Dashboard</h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Application number: <span className="font-semibold text-slate-800">{d.application.application_number}</span>
          </p>
        </div>
        <a href={waLink} target="_blank" rel="noreferrer" className="btn-secondary self-start">
          <MessageCircle size={16} /> Join WhatsApp Group
        </a>
      </div>

      <div className="flex flex-wrap gap-2 border-b pb-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium ${
              tab === id ? 'bg-brand-700 text-white' : 'bg-white border text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && <OverviewTab d={d} />}
      {tab === 'progress' && <ProgressTab d={d} onUpdated={load} />}
      {tab === 'evidence' && <EvidenceTab d={d} onUploaded={load} />}
      {tab === 'history' && <HistoryTab d={d} />}
      {tab === 'profile' && <ProfileTab d={d} onUpdated={load} refreshProfile={refreshProfile} profile={profile} />}
      {tab === 'whatsapp' && <WhatsAppTab />}
    </div>
  );
}

function OverviewTab({ d }) {
  const card = (label, value) => (
    <div className="card">
      <div className="text-xs font-medium text-slate-500 uppercase">{label}</div>
      <div className="mt-1 font-semibold text-slate-900">{value || '—'}</div>
    </div>
  );
  const stageText = d.status?.current_stage
    ? `${d.status.current_stage}. ${STAGES[d.status.current_stage - 1]}` : '—';

  return (
    <div className="space-y-4">
      <Phase2UpdateCard district={d.location?.district} />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {card('Application number', d.application.application_number)}
        {card('Category', d.application.category)}
        {card('Balloting result', (d.balloting.result || '').replace('_', ' '))}
        {card('BOP SMS', smsStatusLabel(d.sms))}
        {card('Current reported stage', stageText)}
        {card('District', d.location.district)}
        {card('City / Tehsil', [d.location.city, d.location.tehsil].filter(Boolean).join(', '))}
        {card('Last update', d.status.last_update_date ? new Date(d.status.last_update_date).toLocaleDateString() : '—')}
        {card('Consent version', d.consent?.version || PRIVACY_VERSION)}
      </div>
      <div className="bg-blue-50 border border-blue-200 text-blue-900 text-sm p-3 rounded-lg">
        All information shown is self-reported unless labelled as admin-verified. Portal progress and BOP SMS information are tracked separately.
      </div>
    </div>
  );
}

function ProgressTab({ d, onUpdated }) {
  const [stage, setStage] = useState(d.status?.current_stage || 1);
  const [note, setNote] = useState('');
  const [evidenceId, setEvidenceId] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const { getToken } = useAuth();

  async function save(e) {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const token = await getToken();
      await apiCall('updateStatus', {
        stage: Number(stage),
        note,
        evidence_id: evidenceId || ''
      }, token);
      setNote('');
      setEvidenceId('');
      setMsg('Stage updated successfully.');
      await onUpdated();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  const current = d.status?.current_stage || 0;

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <form onSubmit={save} className="card space-y-4">
        <h2 className="font-bold text-brand-900">Update reported progress</h2>
        <p className="text-xs text-slate-500">Each update is timestamped. Previous status history is preserved and cannot be erased.</p>
        {msg && <div className="bg-slate-100 p-2.5 rounded text-sm">{msg}</div>}
        <div>
          <label className="label">Current stage</label>
          <select className="input" value={stage} onChange={(e) => setStage(e.target.value)}>
            {STAGES.map((s, i) => (
              <option key={s} value={i + 1}>{i + 1}. {s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Optional note</label>
          <textarea className="input" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Received call from Urban Unit" />
        </div>
        <div>
          <label className="label">Link supporting evidence (optional)</label>
          <select className="input" value={evidenceId} onChange={(e) => setEvidenceId(e.target.value)}>
            <option value="">No evidence linked</option>
            {(d.evidence || []).map(ev => (
              <option key={ev.evidence_id} value={ev.evidence_id}>{ev.file_name}</option>
            ))}
          </select>
          {(d.evidence || []).length === 0 && (
            <p className="text-xs text-slate-500 mt-1">Upload evidence in the Evidence tab first if you want to link it.</p>
          )}
        </div>
        <button disabled={busy} className="btn-primary" type="submit">
          {busy ? 'Saving…' : 'Save update'}
        </button>
        <p className="text-xs text-slate-500">
          Evidence is encouraged. Screenshot evidence is required for admin verification.
        </p>
      </form>

      <div className="card">
        <h2 className="font-bold text-brand-900 mb-2">10-stage timeline</h2>
        <p className="text-xs text-slate-500 mb-4">
          Stages before your current stage are marked completed (✓). The current stage is in progress. Later stages are pending.
        </p>
        <ol className="space-y-2">
          {STAGES.map((s, i) => {
            const n = i + 1;
            const done = current > n;
            const active = current === n;
            return (
              <li key={s} className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                active ? 'border-brand-600 bg-brand-50' :
                done ? 'border-brand-200 bg-white' : 'border-slate-200 opacity-60'
              }`}>
                <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                  done || active ? 'bg-brand-700 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {done ? '✓' : n}
                </span>
                <span className="text-sm font-medium text-slate-800">{s}</span>
                {active && <span className="ml-auto badge-green">Current</span>}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function EvidenceTab({ d, onUploaded }) {
  const { getToken } = useAuth();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [file, setFile] = useState(null);
  const [previewEv, setPreviewEv] = useState(null);

  async function upload(e) {
    e.preventDefault();
    if (!file) return setMsg('Choose a file first.');
    if (file.size > 3 * 1024 * 1024) return setMsg('File exceeds 3 MB limit.');
    if (!['image/jpeg','image/png','application/pdf'].includes(file.type)) return setMsg('Only JPG, PNG, PDF allowed.');
    setBusy(true); setMsg('');
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const token = await getToken();
        await apiCall('uploadEvidence', {
          base64: reader.result.split(',')[1],
          file_name: file.name,
          mime_type: file.type
        }, token);
        setMsg('Evidence uploaded successfully.');
        setFile(null);
        await onUploaded();
      } catch (err) {
        setMsg(err.message);
      } finally {
        setBusy(false);
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-5">
      <form onSubmit={upload} className="card space-y-3">
        <h2 className="font-bold text-brand-900">Upload private evidence</h2>
        <p className="text-xs text-slate-500">
          Supported: JPG, JPEG, PNG, PDF. Max 3 MB per file. Multiple uploads allowed. Previous files remain preserved.
        </p>
        <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs p-3 rounded-lg flex gap-2">
          <AlertTriangle size={16} className="shrink-0" />
          <span>Redact CNIC, bank details and unnecessary personal information before uploading. Files are private to you and the admin.</span>
        </div>
        {msg && <div className="bg-slate-100 p-2.5 rounded text-sm">{msg}</div>}
        <div className="flex flex-wrap items-center gap-3">
          <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} className="text-sm" />
          <button disabled={busy} className="btn-primary" type="submit">
            <Upload size={16} /> {busy ? 'Uploading…' : 'Upload'}
          </button>
        </div>
      </form>

      <div className="card">
        <h2 className="font-bold text-brand-900 mb-3">My evidence files ({d.evidence.length})</h2>

        {d.evidence.length === 0 && (
          <p className="text-sm text-slate-500">No uploads yet.</p>
        )}

        {d.evidence.length > 0 && (
          <div className="space-y-3">
            {d.evidence.map((ev) => (
              <div key={ev.evidence_id} className="border rounded-lg p-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-medium text-sm break-all">{ev.file_name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {new Date(ev.uploaded_at).toLocaleString()}
                  </div>
                  <div className="mt-1"><EvidenceBadge classification={ev.classification} /></div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ev.drive_file_id && (
                    <button
                      type="button"
                      onClick={() => setPreviewEv(ev)}
                      className="btn-primary text-xs"
                    >
                      Preview
                    </button>
                  )}
                  {ev.url && (
                    <a href={ev.url} target="_blank" rel="noreferrer" className="btn-secondary text-xs">
                      <ExternalLink size={14} /> Open in Drive
                    </a>
                  )}
                  {!ev.url && (
                    <span className="text-xs text-slate-400">Access pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <EvidencePreviewModal evidence={previewEv} onClose={() => setPreviewEv(null)} />
    </div>
  );
}
function HistoryTab({ d }) {
  const evidenceMap = Object.fromEntries((d.evidence || []).map(ev => [ev.evidence_id, ev.file_name]));
  return (
    <div className="card">
      <h2 className="font-bold text-brand-900">Status history (append-only)</h2>
      <p className="text-xs text-slate-500 mt-1 mb-4">Every update is timestamped. Previous history is preserved.</p>
      {d.history.length === 0 ? (
        <p className="text-sm text-slate-500">No history yet.</p>
      ) : (
        <ol className="space-y-3">
          {d.history.map((h) => (
            <li key={h.reported_at + h.stage} className="border-l-2 border-brand-600 pl-4 py-1">
              <div className="text-sm font-semibold text-slate-800">
                {h.stage}. {STAGES[h.stage - 1]}
              </div>
              <div className="text-xs text-slate-500">{new Date(h.reported_at).toLocaleString()}</div>
              {h.note && <div className="text-sm text-slate-700 mt-1">{h.note}</div>}
              {h.evidence_id && evidenceMap[h.evidence_id] && (
                <div className="mt-1 text-xs text-brand-700 inline-flex items-center gap-1">
                  <FileText size={12} /> Linked evidence: {evidenceMap[h.evidence_id]}
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function ProfileTab({ d, onUpdated, refreshProfile, profile }) {
  const { getToken } = useAuth();
  const [whatsapp, setWhatsapp] = useState(profile?.whatsapp || '');
  const [address, setAddress] = useState(d.location.address || '');
  const [field, setField] = useState('full_name');
  const [newValue, setNewValue] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [delBusy, setDelBusy] = useState(false);
  const [delMsg, setDelMsg] = useState('');

  async function saveContact(e) {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const token = await getToken();
      await apiCall('updateContact', { whatsapp, address }, token);
      await refreshProfile();
      await onUpdated();
      setMsg('Contact details saved.');
    } catch (err) { setMsg(err.message); }
    finally { setBusy(false); }
  }

  async function submitCorrection(e) {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const token = await getToken();
      await apiCall('requestCorrection', { field, new_value: newValue }, token);
      setNewValue('');
      await onUpdated();
      setMsg('Correction request submitted for admin approval.');
    } catch (err) { setMsg(err.message); }
    finally { setBusy(false); }
  }

  async function requestDeletion() {
    if (!confirm('Submit an account deletion request to the administrator? Some records may be retained for audit or operational requirements.')) return;
    setDelBusy(true); setDelMsg('');
    try {
      const token = await getToken();
      await apiCall('requestCorrection', {
        field: 'account_deletion',
        new_value: 'User requested account deletion'
      }, token);
      setDelMsg('Deletion request submitted to admin for review.');
      await onUpdated();
    } catch (err) { setDelMsg(err.message); }
    finally { setDelBusy(false); }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <form onSubmit={saveContact} className="card space-y-4">
        <h2 className="font-bold text-brand-900">Editable contact details</h2>
        {msg && <div className="bg-slate-100 p-2.5 rounded text-sm">{msg}</div>}
        <div>
          <label className="label">WhatsApp number</label>
          <input className="input" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
        </div>
        <div>
          <label className="label">Residential address</label>
          <textarea className="input" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <button disabled={busy} className="btn-primary" type="submit">Save contact details</button>
      </form>

      <div className="space-y-5">
        <form onSubmit={submitCorrection} className="card space-y-4">
          <h2 className="font-bold text-brand-900">Correction request</h2>
          <p className="text-xs text-slate-500">Name and application-number corrections require admin approval.</p>
          <div>
            <label className="label">Field to correct</label>
            <select className="input" value={field} onChange={(e) => setField(e.target.value)}>
              <option value="full_name">Full name</option>
              <option value="application_number">Application number</option>
            </select>
          </div>
          <div>
            <label className="label">New value</label>
            <input className="input" required value={newValue} onChange={(e) => setNewValue(e.target.value)} />
          </div>
          <button disabled={busy} className="btn-secondary" type="submit">Submit correction request</button>
        </form>

        <div className="card">
          <h2 className="font-bold text-brand-900 mb-3">My correction requests</h2>
          {(!d.corrections || d.corrections.length === 0) ? (
            <p className="text-sm text-slate-500">None yet.</p>
          ) : (
            <div className="space-y-2">
              {d.corrections.map((c) => (
                <div key={c.request_id} className="border rounded-lg p-3 text-sm flex items-center justify-between gap-2">
                  <div>
                    <div className="font-medium">{c.field.replace('_', ' ')} → {c.new_value}</div>
                    <div className="text-xs text-slate-500">{new Date(c.created_at).toLocaleString()}</div>
                  </div>
                  <span className={c.status === 'approved' ? 'badge-green' : c.status === 'rejected' ? 'badge-red' : 'badge-amber'}>
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="font-bold text-brand-900">Account deletion request</h2>
          <p className="text-xs text-slate-500 mt-1">
            You may request deletion of your account and personal records. Some records (e.g. audit logs or reports already generated) may be retained for operational or legal reasons.
          </p>
          {delMsg && <div className="bg-slate-100 p-2.5 rounded text-sm mt-2">{delMsg}</div>}
          <button onClick={requestDeletion} disabled={delBusy} className="btn-danger mt-3 text-xs">
            <Trash2 size={14} /> {delBusy ? 'Submitting…' : 'Request account deletion'}
          </button>
        </div>
      </div>
    </div>
  );
}

function WhatsAppTab() {
  const { whatsapp_link } = useSettings();
  const waLink = whatsapp_link || WHATSAPP_LINK;
  return (
    <div className="card max-w-2xl">
      <h2 className="text-lg font-bold text-brand-900 flex items-center gap-2">
        <MessageCircle size={20} /> Punjab E-Bike Applicants WhatsApp Group
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        Join the community for applicant discussions, updates and general inquiries.
      </p>
      <a href={waLink} target="_blank" rel="noreferrer" className="btn-primary mt-4">
        Join WhatsApp Group
      </a>
      <div className="mt-5 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
        Joining is voluntary. WhatsApp group membership may expose your phone number to other members depending on WhatsApp&apos;s group privacy settings. No automated WhatsApp messages are sent by this platform.
      </div>
    </div>
  );
}

function OnboardingForm({ onCreated }) {
  const { getToken } = useAuth();
  const [f, setF] = useState({
    application_number: '', category: '',
    result: 'not_sure', district: 'Lahore', tehsil: '', city: '', address: '',
    sms_received: 'not_sure', sender: '', sms_date: '', sms_type: '',
    current_stage: '1',
    consent: false
  });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  function up(k, v) { setF((x) => ({ ...x, [k]: v })); }

  async function submit(e) {
    e.preventDefault();
    setErr('');
    if (!f.consent) return setErr('You must accept the privacy consent before submission.');
    setBusy(true);
    try {
      const token = await getToken();
      await apiCall('submitApplication', {
        application_number: f.application_number.trim(),
        category: f.category.trim(),
        result: f.result,
        district: f.district,
        tehsil: f.tehsil.trim(),
        city: f.city.trim(),
        address: f.address.trim(),
        sms_received: f.sms_received,
        sender: f.sender.trim(),
        sms_date: f.sms_date,
        sms_type: f.sms_type.trim(),
        current_stage: Number(f.current_stage),
        consent_accepted: true,
        consent_version: PRIVACY_VERSION
      }, token);
      await onCreated();
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-brand-900">Submit Your Application</h1>
      <p className="text-sm text-slate-600 mt-1">
        Personal details and evidence remain private. Only anonymized statistics are published publicly.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-5">
        {err && <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-md">{err}</div>}

        <fieldset className="card space-y-4">
          <legend className="font-bold text-brand-900 -mt-7 bg-white px-2">Application</legend>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Application number *</label>
              <input className="input" required value={f.application_number} onChange={(e) => up('application_number', e.target.value)} placeholder="e.g. EB-2024-00001" />
            </div>
            <div>
              <label className="label">Category</label>
              <input className="input" value={f.category} onChange={(e) => up('category', e.target.value)} placeholder="e.g. Female, Student" />
            </div>
          </div>
        </fieldset>

        <fieldset className="card space-y-4">
          <legend className="font-bold text-brand-900 -mt-7 bg-white px-2">Balloting</legend>
          <div>
            <label className="label">Balloting result</label>
            <select className="input" value={f.result} onChange={(e) => up('result', e.target.value)}>
              <option value="selected">Selected</option>
              <option value="waiting">Waiting List</option>
              <option value="not_selected">Not Selected</option>
              <option value="not_sure">Not Sure</option>
            </select>
          </div>
        </fieldset>

        <fieldset className="card space-y-4">
          <legend className="font-bold text-brand-900 -mt-7 bg-white px-2">Location</legend>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">District *</label>
              <select className="input" value={f.district} onChange={(e) => up('district', e.target.value)}>
                {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Tehsil</label>
              <input className="input" value={f.tehsil} onChange={(e) => up('tehsil', e.target.value)} />
            </div>
            <div>
              <label className="label">City / Town</label>
              <input className="input" value={f.city} onChange={(e) => up('city', e.target.value)} />
            </div>
            <div>
              <label className="label">Full residential address (private)</label>
              <textarea className="input" rows={2} value={f.address} onChange={(e) => up('address', e.target.value)} />
            </div>
          </div>
        </fieldset>

        <fieldset className="card space-y-4">
          <legend className="font-bold text-brand-900 -mt-7 bg-white px-2">BOP SMS</legend>
          <div>
            <label className="label">Have you received an SMS from BOP?</label>
            <select className="input" value={f.sms_received} onChange={(e) => up('sms_received', e.target.value)}>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="not_sure">Not Sure</option>
            </select>
          </div>
          {f.sms_received === 'yes' && (
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="label">Sender</label>
                <input className="input" value={f.sender} onChange={(e) => up('sender', e.target.value)} />
              </div>
              <div>
                <label className="label">SMS date</label>
                <input className="input" type="date" value={f.sms_date} onChange={(e) => up('sms_date', e.target.value)} />
              </div>
              <div>
                <label className="label">SMS type / purpose</label>
                <input className="input" value={f.sms_type} onChange={(e) => up('sms_type', e.target.value)} />
              </div>
            </div>
          )}
        </fieldset>

        <fieldset className="card space-y-4">
          <legend className="font-bold text-brand-900 -mt-7 bg-white px-2">Portal status</legend>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Current reported stage</label>
              <select className="input" value={f.current_stage} onChange={(e) => up('current_stage', e.target.value)}>
                {STAGES.map((s, i) => <option key={s} value={i + 1}>{i + 1}. {s}</option>)}
              </select>
            </div>
          </div>
        </fieldset>

        <div className="card bg-slate-50">
          <label className="flex items-start gap-3 text-sm text-slate-700">
            <input type="checkbox" className="mt-1" checked={f.consent} onChange={(e) => up('consent', e.target.checked)} />
            <span>
              <b>Privacy consent (version {PRIVACY_VERSION}):</b> I consent to the collection of my application information for the stated project purpose. I understand that personal details and evidence are private, and only anonymized statistics are published publicly. One application per account; duplicate application numbers are blocked.
            </span>
          </label>
        </div>

        <button disabled={busy} className="btn-primary" type="submit">
          {busy ? 'Submitting…' : 'Submit Application'}
        </button>
      </form>
    </div>
  );
}

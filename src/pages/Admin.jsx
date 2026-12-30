import { useEffect, useState } from 'react';
import { apiCall } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { STAGES, DISTRICTS, SHEET_ID } from '../lib/constants';
import EvidencePreviewModal from '../components/EvidencePreviewModal';
import StatCard from '../components/StatCard';
import EvidenceBadge from '../components/EvidenceBadge';
import { downloadReportPdf, downloadReportCsv } from '../lib/reportPdf';
import { BallotingPie, SmsBar, StageBar, DistrictBar } from '../components/Charts';
import Loading from '../components/Loading';
import {
  Users, FileCheck2, BarChart3, Megaphone, Table2, ClipboardList, LayoutDashboard,
  ExternalLink, X, Download, Edit3, Trash2, Search, Settings, Save, AlertTriangle, Database
} from 'lucide-react';

export default function Admin() {
  const { getToken } = useAuth();
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [data, setData] = useState({
    overview: null, applicants: [], evidence: [], corrections: [],
    logs: [], sheetInfo: null, allAnns: [], reports: [], stats: null, settings: null
  });

  async function loadAll() {
    setLoading(true); setError('');
    try {
      const token = await getToken();
      const [overview, applicants, evidence, corrections, logs, sheetInfo, stats, anns, reports, settings] = await Promise.all([
        apiCall('adminOverview', {}, token),
        apiCall('adminList', {}, token),
        apiCall('adminEvidence', {}, token),
        apiCall('adminListCorrections', {}, token),
        apiCall('adminLogs', {}, token),
        apiCall('adminSheetInfo', {}, token),
        apiCall('publicStats', { district: '' }),
        apiCall('listAnnouncements'),
        apiCall('listReports'),
        apiCall('getSettings')
      ]);
      setData({ overview, applicants, evidence, corrections, logs, sheetInfo, stats,
        allAnns: anns, reports, settings });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadAll(); }, []);

  if (loading) return <Loading text="Loading admin dashboard…" />;
  if (error) return <div className="card text-red-600">{error}</div>;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'applicants', label: 'Applicants', icon: Users },
    { id: 'evidence', label: 'Evidence Review', icon: FileCheck2 },
    { id: 'stats', label: 'Statistics & Reports', icon: BarChart3 },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'sheets', label: 'Google Sheets', icon: Table2 },
    { id: 'logs', label: 'Activity Logs', icon: ClipboardList },
        { id: 'corrections', label: 'Corrections', icon: AlertTriangle },
    { id: 'settings', label: 'System Settings', icon: Settings }
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-brand-900">Main Admin Dashboard</h1>
        <p className="text-sm text-slate-600 mt-0.5">Full platform control, evidence review, statistics, reports and Google Sheets management.</p>
      </div>

      <div className="flex flex-wrap gap-2 border-b pb-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium ${
              tab === id ? 'bg-brand-700 text-white' : 'bg-white border text-slate-700 hover:bg-slate-50'
            }`}>
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && <OverviewTab data={data} onRefresh={loadAll} />}
      {tab === 'applicants' && <ApplicantsTab data={data} onRefresh={loadAll} getToken={getToken} />}
      {tab === 'evidence' && <EvidenceTabAdmin data={data} onRefresh={loadAll} getToken={getToken} />}
      {tab === 'stats' && <StatsReportsTab data={data} onRefresh={loadAll} getToken={getToken} />}
      {tab === 'announcements' && <AnnouncementsTab data={data} onRefresh={loadAll} getToken={getToken} />}
      {tab === 'sheets' && <SheetsTab data={data} onRefresh={loadAll} getToken={getToken} />}
      {tab === 'logs' && <LogsTab data={data} />}
      
      {tab === 'settings' && <SettingsTab data={data} onRefresh={loadAll} getToken={getToken} />}
            {tab === 'corrections' && <CorrectionsTab data={data} onRefresh={loadAll} getToken={getToken} />}
    </div>
  );
}

function OverviewTab({ data, onRefresh }) {
  const o = data.overview;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Total applicants" value={o.total_applicants} />
        <StatCard label="Selected" value={o.selected} />
        <StatCard label="Selected w/o SMS" value={o.selected_without_sms} accent="red" />
        <StatCard label="Pending evidence" value={o.pending_evidence} accent="amber" />
        <StatCard label="Admin-verified evidence" value={o.verified_evidence} accent="green" />
        <StatCard label="Pending corrections" value={o.pending_corrections} accent="amber" />
        <StatCard label="Announcements" value={o.announcements} accent="blue" />
        <StatCard label="Reports" value={o.reports} accent="blue" />
        <StatCard label="Duplicate submit attempts" value={o.duplicate_attempts ?? 0} accent="amber" />
      </div>
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-brand-900">Recent admin activity</h2>
          <button onClick={onRefresh} className="btn-secondary text-xs">Refresh</button>
        </div>
        {o.recent_logs.length === 0 ? (
          <p className="text-sm text-slate-500">No activity yet.</p>
        ) : (
          <div className="space-y-2">
            {o.recent_logs.map((l, i) => (
              <div key={i} className="text-sm border-b pb-2 flex justify-between gap-3">
                <div>
                  <span className="font-medium text-brand-800">{l.action}</span>
                  <span className="text-slate-600"> — {l.details}</span>
                </div>
                <span className="text-xs text-slate-500 shrink-0">{new Date(l.created_at).toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ApplicantsTab({ data, onRefresh, getToken }) {
    const [previewEv, setPreviewEv] = useState(null);
  const [q, setQ] = useState('');
  const [districtFilter, setDistrictFilter] = useState('');
  const [ballotingFilter, setBallotingFilter] = useState('');
  const [smsFilter, setSmsFilter] = useState('');
  const [detail, setDetail] = useState(null);

    const smsOf = (a) => a.sms_status || (a.sms_received ? 'yes' : 'no');
  const filtered = data.applicants.filter((a) => {
    const s = q.toLowerCase();
    const matchesSearch = !s ||
      a.application_number.toLowerCase().includes(s) ||
      a.applicant_name.toLowerCase().includes(s) ||
      a.email.toLowerCase().includes(s) ||
      (a.district || '').toLowerCase().includes(s);
    const matchesDistrict = !districtFilter || a.district === districtFilter;
    const matchesBalloting = !ballotingFilter || a.balloting === ballotingFilter;
    const st = smsOf(a);
    const matchesSms = !smsFilter ||
      (smsFilter === 'received' && st === 'yes') ||
      (smsFilter === 'not_received' && st === 'no') ||
      (smsFilter === 'not_sure' && st === 'not_sure');
    return matchesSearch && matchesDistrict && matchesBalloting && matchesSms;
  });
  async function openDetail(row) {
    setDetail({ loading: true, row });
    try {
      const token = await getToken();
      const d = await apiCall('adminApplicantDetail', { application_id: row.application_id }, token);
      setDetail(d);
    } catch (e) {
      alert(e.message);
      setDetail(null);
    }
  }

  async function resolveCorrection(reqId, status) {
    try {
      const token = await getToken();
      await apiCall('adminResolveCorrection', { request_id: reqId, status }, token);
      await onRefresh();
      if (detail && !detail.loading) {
        const token2 = await getToken();
        const d = await apiCall('adminApplicantDetail', { application_id: detail.application.application_id }, token2);
        setDetail(d);
      }
    } catch (e) { alert(e.message); }
  }

  function exportCsv() {
    const headers = ['application_number','applicant_name','email','district','balloting','sms_received','current_stage','consent_version','created_at'];
    const rows = filtered.map(a => headers.map(h => JSON.stringify(a[h] ?? '')));
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'applicants.csv'; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input className="input pl-9" placeholder="Search application, name, email, district…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select className="input w-40 text-xs" value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)}>
            <option value="">All districts</option>
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select className="input w-36 text-xs" value={ballotingFilter} onChange={(e) => setBallotingFilter(e.target.value)}>
            <option value="">All balloting</option>
            <option value="selected">Selected</option>
            <option value="waiting">Waiting List</option>
            <option value="not_selected">Not Selected</option>
            <option value="not_sure">Not Sure</option>
          </select>
                   <select className="input w-36 text-xs" value={smsFilter} onChange={(e) => setSmsFilter(e.target.value)}>
            <option value="">All SMS status</option>
            <option value="received">SMS received</option>
            <option value="not_received">No SMS</option>
            <option value="not_sure">Not sure</option>
          </select>
          <button onClick={exportCsv} className="btn-secondary text-xs"><Download size={14} /> Export CSV</button>
        </div>
      </div>

      <div className="text-xs text-slate-500">
        Showing {filtered.length} of {data.applicants.length} applicants
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-slate-600">
              <th className="p-3">Application</th>
              <th className="p-3">Applicant</th>
              <th className="p-3">District</th>
              <th className="p-3">Balloting</th>
              <th className="p-3">SMS</th>
              <th className="p-3">Stage</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={7} className="p-5 text-center text-slate-500">No applicants found.</td></tr>
            ) : filtered.map((a) => (
              <tr key={a.application_id} className="border-t hover:bg-slate-50">
                <td className="p-3 font-medium">{a.application_number}</td>
                <td className="p-3">
                  <div>{a.applicant_name}</div>
                  <div className="text-xs text-slate-500">{a.email}</div>
                </td>
                <td className="p-3">{a.district}</td>
                <td className="p-3 capitalize">{(a.balloting || '').replace('_', ' ')}</td>
                               <td className="p-3">{smsOf(a) === 'yes' ? 'Yes' : smsOf(a) === 'not_sure' ? 'Not sure' : 'No'}</td>
                <td className="p-3">{a.current_stage ? `${a.current_stage}. ${STAGES[a.current_stage - 1]}` : '—'}</td>
                <td className="p-3">
                  <button onClick={() => openDetail(a)} className="text-brand-700 text-xs font-medium hover:underline">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {detail && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setDetail(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            {detail.loading ? <Loading text="Loading applicant…" /> : (
              <>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-brand-900">{detail.application.application_number}</h2>
                    <p className="text-sm text-slate-600">{detail.profile.full_name} · {detail.application.email}</p>
                  </div>
                  <button onClick={() => setDetail(null)} className="p-1 hover:bg-slate-100 rounded"><X size={20} /></button>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <Info label="Category" value={detail.application.category} />
                  <Info label="District" value={detail.location.district} />
                  <Info label="Tehsil / City" value={[detail.location.tehsil, detail.location.city].filter(Boolean).join(', ')} />
                  <Info label="Balloting" value={(detail.balloting.result || '').replace('_', ' ')} />
                                   <Info label="SMS status" value={
                    detail.sms.status === 'yes' ? 'Received' :
                    detail.sms.status === 'not_sure' ? 'Not sure' :
                    detail.sms.status === 'no' ? 'Not received' : '—'
                  } />
                  <Info label="Current stage" value={detail.status.current_stage ? `${detail.status.current_stage}. ${STAGES[detail.status.current_stage - 1]}` : '—'} />
                </div>
                <div className="mt-5">
                  <h3 className="font-semibold text-sm text-slate-800 mb-2">Status history</h3>
                  <div className="space-y-2">
                                        {detail.history.map((h) => {
                      const ev = (detail.evidence || []).find(e => e.evidence_id === h.evidence_id);
                      return (
                        <div key={h.reported_at + h.stage} className="text-xs border-l-2 border-brand-600 pl-3">
                          <b>{h.stage}. {STAGES[h.stage - 1]}</b> — {new Date(h.reported_at).toLocaleString()}
                          {h.note && <div className="text-slate-600">{h.note}</div>}
                          {ev && <div className="text-brand-700">Linked evidence: {ev.file_name}</div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
                {detail.corrections?.length > 0 && (
                  <div className="mt-5">
                    <h3 className="font-semibold text-sm text-slate-800 mb-2">Correction requests</h3>
                    <div className="space-y-2">
                      {detail.corrections.map((c) => (
                        <div key={c.request_id} className="border rounded p-2 text-xs flex justify-between items-center">
                          <span><b>{c.field}</b> → {c.new_value} <span className="text-slate-500">({c.status})</span></span>
                          {c.status === 'pending' && (
                            <div className="flex gap-1">
                              <button onClick={() => resolveCorrection(c.request_id, 'approved')} className="px-2 py-1 bg-green-600 text-white rounded text-xs">Approve</button>
                              <button onClick={() => resolveCorrection(c.request_id, 'rejected')} className="px-2 py-1 bg-red-600 text-white rounded text-xs">Reject</button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
            <EvidencePreviewModal evidence={previewEv} onClose={() => setPreviewEv(null)} />
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="border rounded-lg p-3 bg-slate-50">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="font-medium text-slate-800 mt-0.5">{value || '—'}</div>
    </div>
  );
}

function EvidenceTabAdmin({ data, onRefresh, getToken }) {
  const [previewEv, setPreviewEv] = useState(null);

  async function classify(evId, classification, reviewNotes) {
    try {
      const token = await getToken();
      await apiCall('adminClassify', {
        evidence_id: evId,
        classification,
        review_notes: reviewNotes
      }, token);
      await onRefresh();
    } catch (e) { alert(e.message); }
  }

  async function saveNote(evId, reviewNotes) {
    try {
      const token = await getToken();
      await apiCall('adminClassify', {
        evidence_id: evId,
        review_notes: reviewNotes
      }, token);
      await onRefresh();
    } catch (e) { alert(e.message); }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-brand-900">Evidence Review ({data.evidence.length})</h2>
        <span className="text-xs text-slate-500">Admin verification is not government verification.</span>
      </div>
      {data.evidence.length === 0 ? (
        <div className="card text-center py-8 text-slate-500">No evidence uploaded yet.</div>
      ) : data.evidence.map((ev) => (
        <EvidenceCardAdmin
          key={ev.evidence_id}
          ev={ev}
          onClassify={classify}
          onSaveNote={saveNote}
          onPreview={() => setPreviewEv(ev)}
        />
      ))}
      <EvidencePreviewModal evidence={previewEv} onClose={() => setPreviewEv(null)} />
    </div>
  );
}

function EvidenceCardAdmin({ ev, onClassify, onSaveNote, onPreview }) {
  const [note, setNote] = useState(ev.review_notes || '');
  useEffect(() => { setNote(ev.review_notes || ''); }, [ev.review_notes]);

  return (
    <div className="card space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-medium text-sm break-all">{ev.file_name}</div>
          <div className="text-xs text-slate-500 mt-0.5">
            Applicant: {ev.email} · {new Date(ev.uploaded_at).toLocaleString()}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <EvidenceBadge classification={ev.classification} />
            {ev.reviewed_at && (
              <span className="text-xs text-slate-500">
                Reviewed {new Date(ev.reviewed_at).toLocaleString()}
              </span>
            )}
            {ev.reviewed_by && (
              <span className="text-xs text-slate-500">by {ev.reviewed_by}</span>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {ev.drive_file_id && (
            <button onClick={onPreview} className="btn-primary text-xs">
              Preview
            </button>
          )}
          {ev.url && (
            <a href={ev.url} target="_blank" rel="noreferrer" className="btn-secondary text-xs">
              <ExternalLink size={14} /> Open in Drive
            </a>
          )}
          <button onClick={() => onClassify(ev.evidence_id, 'screenshot_supported', note)} className="btn-secondary text-xs">
            Screenshot-supported
          </button>
          <button onClick={() => onClassify(ev.evidence_id, 'admin_verified', note)} className="btn-primary text-xs">
            Admin-verified
          </button>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <textarea
          className="input text-xs"
          rows={2}
          placeholder="Internal review notes (admin only, never shown publicly)…"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button
          onClick={() => onSaveNote(ev.evidence_id, note)}
          className="btn-secondary text-xs shrink-0 self-start sm:self-stretch"
        >
          <Save size={14} /> Save note
        </button>
      </div>
    </div>
  );
}
function StatsReportsTab({ data, onRefresh, getToken }) {
  const stats = data.stats;
  const [type, setType] = useState('district');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [reportingPeriod, setReportingPeriod] = useState('');
  const [methodology, setMethodology] = useState('');
  const [limitations, setLimitations] = useState('');
  const [published, setPublished] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pdfBusy, setPdfBusy] = useState('');

  function generatePreview() {
    if (!stats) return;
    let text = '';
    const dateStr = new Date().toLocaleDateString();
    if (type === 'district') {
      text = `District-wise Application Statistics (${dateStr})\nTotal registered applicants: ${stats.total}\n\nDistrict | Total | Selected | SMS Received\n` +
        stats.districts.map(d => `${d.district} | ${d.total} | ${d.selected} | ${d.sms_received}`).join('\n');
    } else if (type === 'no_sms') {
      text = `Selected Applicants Without BOP SMS (${dateStr})\nSelected total: ${stats.selected}\nSMS received among filtered: ${stats.sms_received}\nSelected without SMS: ${stats.selected_without_sms}\n\nNote: All figures are self-reported applicant data and require official verification.`;
    } else if (type === 'waiting') {
      text = `Waiting-List Notification Report (${dateStr})\nWaiting list applicants: ${stats.waiting}\nNot selected: ${stats.not_selected}\nNot sure: ${stats.not_sure}\n\nRequest: Relevant authorities may review waiting-list notifications and SMS delivery.`;
    } else if (type === 'evidence') {
      text = `Evidence-Backed Concerns Report (${dateStr})\nTotal applicants: ${stats.total}\nEvidence files: Self-reported ${stats.evidence_counts.self_reported}, Screenshot-supported ${stats.evidence_counts.screenshot_supported}, Admin-verified ${stats.evidence_counts.admin_verified}\n\nConcern: Selected applicants reporting no BOP SMS: ${stats.selected_without_sms}. All claims must be verified against official records.`;
    } else {
      text = body || '';
    }
    setTitle((t) => t || `${type.replace('_', ' ')} report — ${dateStr}`);
    setBody(text);
    if (!reportingPeriod) setReportingPeriod('Current month');
    if (!methodology) setMethodology(
      'Data collected from voluntary applicant submissions on this independent platform. Applicants self-report application progress, balloting result and BOP SMS status. Evidence files are reviewed by the platform admin and classified as self-reported, screenshot-supported or admin-verified.'
    );
    if (!limitations) setLimitations(
      'Figures are community-reported and not official government statistics. Samples are self-selected and may not be representative. Admin verification is not government verification. Duplicate or inaccurate entries may exist and no figure here should be treated as an official record.'
    );
  }

  async function saveReport(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return alert('Generate preview or enter title and body.');
    setBusy(true);
    try {
      const token = await getToken();
      await apiCall('adminGenerateReport', {
        title, body, type, published,
        reporting_period: reportingPeriod.trim(),
        methodology: methodology.trim(),
        limitations: limitations.trim()
      }, token);
      setTitle(''); setBody(''); setPublished(false);
      setReportingPeriod(''); setMethodology(''); setLimitations('');
      await onRefresh();
    } catch (err) { alert(err.message); }
    finally { setBusy(false); }
  }

  async function togglePublish(r) {
    try {
      const token = await getToken();
      await apiCall('adminPublishReport', {
        report_id: r.report_id,
        published: !(r.published === true || r.published === 'true')
      }, token);
      await onRefresh();
    } catch (e) { alert(e.message); }
  }

  async function deleteReport(id) {
    if (!confirm('Delete this report?')) return;
    try {
      const token = await getToken();
      await apiCall('adminDeleteReport', { id }, token);
      await onRefresh();
    } catch (e) { alert(e.message); }
  }

  async function handlePdf(r) {
    setPdfBusy(r.report_id);
    try {
      await downloadReportPdf(r);
    } catch (e) {
      alert('PDF export failed: ' + e.message);
    } finally {
      setPdfBusy('');
    }
  }

  return (
    <div className="space-y-6">
      {stats && (
        <>
          <div className="grid lg:grid-cols-2 gap-6">
            <BallotingPie stats={stats} />
            <SmsBar stats={stats} />
          </div>
          <StageBar stats={stats} />
          <DistrictBar stats={stats} />
        </>
      )}

      <div className="card space-y-4">
        <h2 className="font-bold text-brand-900">Petition &amp; Report Generator</h2>
        <p className="text-xs text-slate-500">
          Admin-only until published. Reports must distinguish self-reported, screenshot-supported and admin-verified information. Never present unverified allegations as established facts.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Report type</label>
            <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="district">District-wise application statistics</option>
              <option value="no_sms">Selected applicants without SMS</option>
              <option value="waiting">Waiting-list notification report</option>
              <option value="evidence">Evidence-backed concerns</option>
              <option value="custom">Custom report</option>
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={generatePreview} type="button" className="btn-secondary w-full">Generate preview</button>
          </div>
        </div>
        <form onSubmit={saveReport} className="space-y-3">
          <div>
            <label className="label">Report title</label>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="label">Reporting period</label>
              <input
                className="input"
                value={reportingPeriod}
                onChange={(e) => setReportingPeriod(e.target.value)}
                placeholder="e.g. December 2025"
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
                Publish to public Reports page
              </label>
            </div>
          </div>
          <div>
            <label className="label">Report body</label>
            <textarea className="input" rows={8} value={body} onChange={(e) => setBody(e.target.value)} />
          </div>
          <div>
            <label className="label">Methodology</label>
            <textarea
              className="input"
              rows={3}
              value={methodology}
              onChange={(e) => setMethodology(e.target.value)}
              placeholder="How data was collected and processed"
            />
          </div>
          <div>
            <label className="label">Limitations</label>
            <textarea
              className="input"
              rows={3}
              value={limitations}
              onChange={(e) => setLimitations(e.target.value)}
              placeholder="What this report cannot claim or conclude"
            />
          </div>
          <button disabled={busy} className="btn-primary" type="submit">
            {busy ? 'Saving…' : 'Save report'}
          </button>
        </form>
      </div>

      <div className="card">
        <h2 className="font-bold text-brand-900 mb-3">Existing reports ({data.reports.length})</h2>
        {data.reports.length === 0 ? (
          <p className="text-sm text-slate-500">No reports yet.</p>
        ) : (
          <div className="space-y-3">
            {data.reports.map((r) => {
              const isPub = r.published === true || r.published === 'true';
              return (
                <div key={r.report_id} className="border rounded-lg p-3 space-y-2">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <div className="font-medium">{r.title}</div>
                      <div className="text-xs text-slate-500">
                        {String(r.type || 'custom').replace('_', ' ')}
                        {' · '}
                        {r.created_at ? new Date(r.created_at).toLocaleString() : ''}
                        {r.reporting_period && ` · ${r.reporting_period}`}
                      </div>
                    </div>
                    <span className={isPub ? 'badge-green' : 'badge-amber'}>
                      {isPub ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handlePdf(r)}
                      disabled={pdfBusy === r.report_id}
                      className="btn-secondary text-xs"
                    >
                      <Download size={13} /> {pdfBusy === r.report_id ? 'Building PDF…' : 'PDF'}
                    </button>
                    <button onClick={() => downloadReportCsv(r)} className="btn-secondary text-xs">
                      <Download size={13} /> CSV
                    </button>
                    <button onClick={() => togglePublish(r)} className="btn-secondary text-xs">
                      {isPub ? 'Unpublish' : 'Publish'}
                    </button>
                    <button onClick={() => deleteReport(r.report_id)} className="btn-danger text-xs">
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
function AnnouncementsTab({ data, onRefresh, getToken }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [published, setPublished] = useState(true);
  const [editing, setEditing] = useState(null);

  async function create(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return alert('Title and body required');
    try {
      const token = await getToken();
      await apiCall('adminCreateAnn', { title, body, published }, token);
      setTitle(''); setBody(''); setPublished(true);
      await onRefresh();
    } catch (err) { alert(err.message); }
  }

  async function update(e) {
    e.preventDefault();
    try {
      const token = await getToken();
      await apiCall('adminUpdateAnn', { id: editing.id, title, body, published }, token);
      setEditing(null); setTitle(''); setBody(''); setPublished(true);
      await onRefresh();
    } catch (err) { alert(err.message); }
  }

  async function remove(id) {
    if (!confirm('Delete this announcement?')) return;
    try {
      const token = await getToken();
      await apiCall('adminDeleteAnn', { id }, token);
      await onRefresh();
    } catch (err) { alert(err.message); }
  }

  function startEdit(a) {
    setEditing(a);
    setTitle(a.title);
    setBody(a.body);
    setPublished(a.published === true || a.published === 'true');
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <form onSubmit={editing ? update : create} className="card space-y-3">
        <h2 className="font-bold text-brand-900">{editing ? 'Edit announcement' : 'Create announcement'}</h2>
        <div>
          <label className="label">Title</label>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="label">Body</label>
          <textarea className="input" rows={5} value={body} onChange={(e) => setBody(e.target.value)} />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
          Published
        </label>
        <div className="flex gap-2">
          <button className="btn-primary" type="submit">{editing ? 'Update' : 'Create'}</button>
          {editing && (
            <button type="button" className="btn-secondary" onClick={() => { setEditing(null); setTitle(''); setBody(''); setPublished(true); }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="card">
        <h2 className="font-bold text-brand-900 mb-3">Published announcements ({data.allAnns.length})</h2>
        {data.allAnns.length === 0 ? (
          <p className="text-sm text-slate-500">None yet.</p>
        ) : (
          <div className="space-y-3">
            {data.allAnns.map((a) => (
              <div key={a.id} className="border rounded-lg p-3">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <div className="font-medium">{a.title}</div>
                    <div className="text-xs text-slate-500">{new Date(a.created_at).toLocaleString()}</div>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => startEdit(a)} className="p-1.5 hover:bg-slate-100 rounded" title="Edit"><Edit3 size={15} /></button>
                    <button onClick={() => remove(a.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded" title="Delete"><Trash2 size={15} /></button>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-2 whitespace-pre-wrap">{a.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SheetsTab({ data, onRefresh, getToken }) {
  const info = data.sheetInfo;
  const sheetUrl = info?.sheet_url || `https://docs.google.com/spreadsheets/d/${SHEET_ID}`;
          <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={runBackup}
            disabled={backupBusy}
            className="btn-secondary"
            type="button"
          >
            <Database size={15} /> {backupBusy ? 'Creating backup…' : 'Create backup copy'}
          </button>
          {backupInfo?.backup_url && (
            <a
              href={backupInfo.backup_url}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-brand-700 underline"
            >
              Open latest backup ({backupInfo.backup_name})
            </a>
          )}
        </div>
  const [backupBusy, setBackupBusy] = useState(false);
  const [backupInfo, setBackupInfo] = useState(null);

  async function runBackup() {
    if (!confirm('Create a dated backup copy of the Google Sheet in Drive?')) return;
    setBackupBusy(true);
    setBackupInfo(null);
    try {
      const token = await getToken();
      const res = await apiCall('adminRunBackup', {}, token);
      setBackupInfo(res);
      await onRefresh();
    } catch (e) {
      alert(e.message);
    } finally {
      setBackupBusy(false);
    }
  }
  function downloadCsv(filename, headers, rows) {
    const csv = [
      headers.join(','),
      ...rows.map(r => headers.map(h => JSON.stringify(r[h] ?? '')).join(','))
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      <div className="card">
        <h2 className="font-bold text-brand-900">Google Sheets Management</h2>
        <p className="text-sm text-slate-600 mt-1">
          Google Sheets is the primary database. Every successful applicant submission or approved change writes directly to this sheet.
        </p>
        <a href={sheetUrl} target="_blank" rel="noreferrer" className="btn-secondary mt-3">
          <ExternalLink size={15} /> Open Google Sheet
        </a>
        <div className="mt-4 bg-blue-50 border border-blue-200 text-blue-900 text-xs p-3 rounded-lg">
          Never give applicants direct spreadsheet access. Database records remain safe even if exports fail. Evidence files live in Google Drive folder <b>Punjab-EBike-Evidence</b>; Sheets stores file references only.
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-brand-900">Tab row counts</h3>
          <button onClick={onRefresh} className="btn-secondary text-xs">Refresh counts</button>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {Object.entries(info?.tab_counts || {}).map(([name, count]) => (
            <div key={name} className="border rounded-lg p-3 bg-slate-50">
              <div className="text-xs text-slate-500">{name}</div>
              <div className="text-xl font-bold text-slate-800">{count}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-brand-900 mb-3">Duplicate investigation</h3>
        {(!info?.duplicates || info.duplicates.length === 0) ? (
          <p className="text-sm text-green-700">No duplicate normalized application numbers found.</p>
        ) : (
          <div className="space-y-2">
            {info.duplicates.map((d) => (
              <div key={d.normalized} className="border border-red-200 bg-red-50 rounded p-2 text-sm">
                <b>{d.normalized}</b> appears <b>{d.count}</b> times. Investigate manually in the sheet.
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3 className="font-semibold text-brand-900 mb-3">Export data (CSV)</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => downloadCsv(
              'applicants.csv',
              ['application_number','applicant_name','email','district','balloting','sms_received','current_stage','consent_version'],
              data.applicants
            )}
            className="btn-secondary text-xs">
            <Download size={14} /> Applicants CSV
          </button>
          <button
            onClick={() => downloadCsv(
              'evidence.csv',
              ['evidence_id','application_id','email','file_name','classification','uploaded_at'],
              data.evidence
            )}
            className="btn-secondary text-xs">
            <Download size={14} /> Evidence CSV
          </button>
          <button
            onClick={() => downloadCsv(
              'corrections.csv',
              ['request_id','email','field','new_value','status','created_at','reviewed_by'],
              data.corrections
            )}
            className="btn-secondary text-xs">
            <Download size={14} /> Corrections CSV
          </button>
          <button
            onClick={() => downloadCsv(
              'admin_logs.csv',
              ['admin_email','action','details','created_at'],
              data.logs
            )}
            className="btn-secondary text-xs">
            <Download size={14} /> Admin Logs CSV
          </button>
        </div>
      </div>
    </div>
  );
}

function LogsTab({ data }) {
  return (
    <div className="card overflow-x-auto p-0">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 text-left text-slate-600">
            <th className="p-3">Actor</th>
            <th className="p-3">Action</th>
            <th className="p-3">Details</th>
            <th className="p-3">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {data.logs.length === 0 ? (
            <tr><td colSpan={4} className="p-5 text-center text-slate-500">No admin activity logs yet.</td></tr>
          ) : data.logs.map((l, i) => (
            <tr key={i} className="border-t">
              <td className="p-3">{l.admin_email}</td>
              <td className="p-3 font-medium">{l.action}</td>
              <td className="p-3 text-xs text-slate-600 break-all max-w-md">{l.details}</td>
              <td className="p-3 text-xs text-slate-500">{new Date(l.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function CorrectionsTab({ data, onRefresh, getToken }) {
  const [busyId, setBusyId] = useState('');

  async function resolve(requestId, status) {
    if (status === 'approved') {
      const row = data.corrections.find(c => c.request_id === requestId);
      const msg = row?.field === 'account_deletion'
        ? 'Approve this account deletion request? This will anonymize the applicant personal details.'
        : 'Approve this correction request?';
      if (!confirm(msg)) return;
    } else {
      if (!confirm('Reject this request?')) return;
    }
    setBusyId(requestId);
    try {
      const token = await getToken();
      await apiCall('adminResolveCorrection', { request_id: requestId, status }, token);
      await onRefresh();
    } catch (e) {
      alert(e.message);
    } finally {
      setBusyId('');
    }
  }

  const pending = data.corrections.filter(c => c.status === 'pending');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-bold text-brand-900">Correction &amp; Deletion Requests</h2>
          <p className="text-xs text-slate-500">
            {pending.length} pending · {data.corrections.length} total
          </p>
        </div>
        <button onClick={onRefresh} className="btn-secondary text-xs">Refresh</button>
      </div>

      {data.corrections.length === 0 ? (
        <div className="card text-center py-8 text-slate-500">No correction requests yet.</div>
      ) : (
        <div className="space-y-3">
          {data.corrections.map((c) => (
            <div key={c.request_id} className="card flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`badge ${
                    c.field === 'account_deletion' ? 'badge-red' :
                    c.field === 'full_name' ? 'badge-blue' : 'badge-slate'
                  }`}>
                    {c.field === 'account_deletion' ? 'Account deletion' : c.field.replace('_', ' ')}
                  </span>
                  <span className={
                    c.status === 'approved' ? 'badge-green' :
                    c.status === 'rejected' ? 'badge-red' : 'badge-amber'
                  }>
                    {c.status}
                  </span>
                  <span className="text-xs text-slate-500">
                    {c.created_at ? new Date(c.created_at).toLocaleString() : ''}
                  </span>
                </div>
                <div className="text-sm">
                  <b>{c.email}</b>
                  {c.application_id && (
                    <span className="text-xs text-slate-500"> · app ID {c.application_id.slice(0, 8)}…</span>
                  )}
                </div>
                <div className="text-sm text-slate-700">
                  Requested value: <b>{c.new_value}</b>
                </div>
                {c.reviewed_by && (
                  <div className="text-xs text-slate-500">
                    Reviewed by {c.reviewed_by}
                    {c.reviewed_at ? ` · ${new Date(c.reviewed_at).toLocaleString()}` : ''}
                  </div>
                )}
                                {detail.evidence?.length > 0 && (
                  <div className="mt-5">
                    <h3 className="font-semibold text-sm text-slate-800 mb-2">
                      Uploaded evidence ({detail.evidence.length})
                    </h3>
                    <div className="space-y-2">
                      {detail.evidence.map((ev) => (
                        <div key={ev.evidence_id} className="border rounded p-2 text-xs flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="font-medium break-all">{ev.file_name}</div>
                            <div className="text-slate-500">
                              {ev.uploaded_at ? new Date(ev.uploaded_at).toLocaleString() : ''}
                            </div>
                            <div className="mt-1"><EvidenceBadge classification={ev.classification} /></div>
                          </div>
                          <div className="flex gap-1.5">
                            {ev.drive_file_id && (
                              <button
                                onClick={() => setPreviewEv(ev)}
                                className="btn-primary text-xs"
                              >
                                Preview
                              </button>
                            )}
                            {ev.url && (
                              <a href={ev.url} target="_blank" rel="noreferrer" className="btn-secondary text-xs">
                                <ExternalLink size={12} /> Drive
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {c.status === 'pending' && (
                <div className="flex gap-2 shrink-0">
                  <button
                    disabled={busyId === c.request_id}
                    onClick={() => resolve(c.request_id, 'approved')}
                    className="btn-primary text-xs"
                  >
                    {busyId === c.request_id ? 'Working…' : 'Approve'}
                  </button>
                  <button
                    disabled={busyId === c.request_id}
                    onClick={() => resolve(c.request_id, 'rejected')}
                    className="btn-danger text-xs"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function SettingsTab({ data, onRefresh, getToken }) {
  const [whatsappLink, setWhatsappLink] = useState(data.settings?.whatsapp_link || '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    setWhatsappLink(data.settings?.whatsapp_link || '');
  }, [data.settings]);

  async function save(e) {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const token = await getToken();
      await apiCall('adminUpdateSettings', { whatsapp_link: whatsappLink.trim() }, token);
      setMsg('Settings saved.');
      await onRefresh();
    } catch (err) {
      setMsg(err.message);
    } finally { setBusy(false); }
  }

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <h2 className="font-bold text-brand-900">System Settings</h2>
        <p className="text-xs text-slate-500">Admin-only configuration stored in Apps Script properties. Changes apply immediately to the public site.</p>
      </div>
      <form onSubmit={save} className="card space-y-4">
        {msg && <div className="bg-slate-100 p-2.5 rounded text-sm">{msg}</div>}
        <div>
          <label className="label">WhatsApp community link</label>
          <input
            className="input"
            value={whatsappLink}
            onChange={(e) => setWhatsappLink(e.target.value)}
            placeholder="https://chat.whatsapp.com/..."
          />
          <p className="text-xs text-slate-500 mt-1">
            Leave empty to fall back to the default link in the frontend. Updating this changes the Join WhatsApp buttons across the site.
          </p>
        </div>
        <button disabled={busy} className="btn-primary" type="submit">
          {busy ? 'Saving…' : 'Save settings'}
        </button>
      </form>
    </div>
  );
}

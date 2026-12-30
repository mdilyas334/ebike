import { useEffect, useState } from 'react';
import { apiCall } from '../lib/api';
import { FileText, Download } from 'lucide-react';
import Loading from '../components/Loading';
import { downloadReportPdf, downloadReportCsv } from '../lib/reportPdf';

export default function Reports() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pdfBusy, setPdfBusy] = useState('');

  useEffect(() => {
    apiCall('listReports')
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handlePdf(r) {
    setPdfBusy(r.report_id);
    try { await downloadReportPdf(r); }
    catch (e) { alert('PDF export failed: ' + e.message); }
    finally { setPdfBusy(''); }
  }

  if (loading) return <Loading text="Loading reports…" />;
  if (error) return <div className="card text-red-600">{error}</div>;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-brand-900">Published Reports &amp; Petitions</h1>
        <p className="text-sm text-slate-600 mt-1">
          Admin-published reports. Unverified information is clearly labelled and never presented as established fact.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="card text-center py-10 text-slate-500">No reports published yet.</div>
      ) : (
        <div className="space-y-4">
          {items.map((r) => (
            <article key={r.report_id} className="card">
              <div className="flex items-start gap-3">
                <div className="bg-brand-50 text-brand-700 p-2 rounded-lg shrink-0">
                  <FileText size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-lg text-slate-900">{r.title}</h2>
                    <span className="badge-blue">{String(r.type || 'report').replace('_', ' ')}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {r.created_at ? new Date(r.created_at).toLocaleString() : ''}
                    {r.reporting_period && ` · ${r.reporting_period}`}
                  </div>

                  <div className="mt-3">
                    <p className="whitespace-pre-wrap text-slate-700 text-sm leading-relaxed">{r.body}</p>
                  </div>

                  {r.methodology && (
                    <div className="mt-4 border-l-2 border-brand-600 pl-3">
                      <div className="text-xs font-semibold text-brand-900 uppercase tracking-wide">Methodology</div>
                      <p className="whitespace-pre-wrap text-slate-700 text-sm mt-1">{r.methodology}</p>
                    </div>
                  )}

                  {r.limitations && (
                    <div className="mt-3 border-l-2 border-amber-500 pl-3">
                      <div className="text-xs font-semibold text-amber-800 uppercase tracking-wide">Limitations</div>
                      <p className="whitespace-pre-wrap text-slate-700 text-sm mt-1">{r.limitations}</p>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => handlePdf(r)}
                      disabled={pdfBusy === r.report_id}
                      className="btn-secondary text-xs"
                    >
                      <Download size={13} /> {pdfBusy === r.report_id ? 'Building…' : 'PDF'}
                    </button>
                    <button onClick={() => downloadReportCsv(r)} className="btn-secondary text-xs">
                      <Download size={13} /> CSV
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

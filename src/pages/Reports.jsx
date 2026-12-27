import { useEffect, useState } from 'react';
import { apiCall } from '../lib/api';
import { FileText } from 'lucide-react';
import Loading from '../components/Loading';

export default function Reports() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiCall('listReports')
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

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
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-bold text-lg text-slate-900">{r.title}</h2>
                    <span className="badge-blue">{r.type || 'report'}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {new Date(r.created_at).toLocaleString()}
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-slate-700 text-sm leading-relaxed">{r.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
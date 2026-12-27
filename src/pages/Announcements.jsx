import { useEffect, useState } from 'react';
import { apiCall } from '../lib/api';
import { Megaphone } from 'lucide-react';
import Loading from '../components/Loading';

export default function Announcements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiCall('listAnnouncements')
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading text="Loading announcements…" />;
  if (error) return <div className="card text-red-600">{error}</div>;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-brand-900">Announcements</h1>
        <p className="text-sm text-slate-600 mt-1">Public updates published by the Main Admin.</p>
      </div>
      {items.length === 0 ? (
        <div className="card text-center py-10 text-slate-500">No announcements yet.</div>
      ) : (
        <div className="space-y-4">
          {items.map((a) => (
            <article key={a.id} className="card">
              <div className="flex items-start gap-3">
                <div className="bg-brand-50 text-brand-700 p-2 rounded-lg shrink-0">
                  <Megaphone size={18} />
                </div>
                <div className="flex-1">
                  <h2 className="font-bold text-lg text-slate-900">{a.title}</h2>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {new Date(a.created_at).toLocaleString()}
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-slate-700 text-sm leading-relaxed">{a.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
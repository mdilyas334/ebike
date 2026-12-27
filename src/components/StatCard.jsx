export default function StatCard({ label, value, sub, accent = 'green' }) {
  const colors = {
    green: 'text-brand-700',
    amber: 'text-amber-600',
    red: 'text-red-600',
    blue: 'text-blue-600',
    slate: 'text-slate-800'
  };
  return (
    <div className="card">
      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</div>
      <div className={`mt-1 text-2xl sm:text-3xl font-bold ${colors[accent]}`}>{value}</div>
      {sub && <div className="mt-1 text-xs text-slate-500">{sub}</div>}
    </div>
  );
}
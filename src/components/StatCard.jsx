export default function StatCard({ label, value, sub, accent = 'green', icon: Icon }) {
  const accents = {
    green: { text: 'text-brand-700', well: 'bg-brand-50 text-brand-700 ring-brand-200' },
    amber: { text: 'text-amber-600', well: 'bg-amber-50 text-amber-600 ring-amber-200' },
    red:   { text: 'text-red-600',   well: 'bg-red-50 text-red-600 ring-red-200' },
    blue:  { text: 'text-blue-600',  well: 'bg-blue-50 text-blue-600 ring-blue-200' },
    slate: { text: 'text-slate-800', well: 'bg-slate-100 text-slate-700 ring-slate-200' }
  };
  const a = accents[accent] || accents.green;

  return (
    <div className="card group relative overflow-hidden">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {label}
          </div>
          <div className={`mt-1.5 text-3xl font-extrabold tracking-tight tabular ${a.text}`}>
            {value}
          </div>
          {sub && <div className="mt-1 text-xs font-medium text-slate-500">{sub}</div>}
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-xl ring-1 ${a.well} shrink-0 transition-transform group-hover:scale-105`}>
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Loading({ text = 'Loading…' }) {
  return (
    <div className="py-16 text-center text-slate-500">
      <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
      <div className="mt-2 text-sm">{text}</div>
    </div>
  );
}
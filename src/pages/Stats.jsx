import { useEffect, useState } from 'react';
import { apiCall } from '../lib/api';
import { DISTRICTS } from '../lib/constants';
import StatCard from '../components/StatCard';
import { BallotingPie, SmsBar, StageBar, DistrictBar } from '../components/Charts';
import Loading from '../components/Loading';

export default function Stats() {
  const [district, setDistrict] = useState('');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    apiCall('publicStats', { district })
      .then((d) => { if (alive) setStats(d); })
      .catch((e) => { if (alive) setError(e.message); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [district]);

  if (loading && !stats) return <Loading text="Loading statistics…" />;
  if (error) return <div className="card text-red-600">{error}</div>;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-900">Community Statistics</h1>
          <p className="text-sm text-slate-600 mt-1">
            Anonymized aggregate data. Self-reported unless labelled otherwise. No personal information is published.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-slate-700">District:</label>
          <select className="input w-48" value={district} onChange={(e) => setDistrict(e.target.value)}>
            <option value="">All districts</option>
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Total applicants" value={stats.total} sub="Sample size (n)" />
        <StatCard label="Selected" value={stats.selected} sub="Self-reported" />
        <StatCard label="Waiting list" value={stats.waiting} sub="Self-reported" accent="amber" />
        <StatCard label="Not selected" value={stats.not_selected} sub="Self-reported" accent="red" />
        <StatCard label="BOP SMS received" value={stats.sms_received} sub="Self-reported" />
        <StatCard label="No BOP SMS" value={stats.sms_not_received} sub="Self-reported" accent="amber" />
        <StatCard label="Selected without SMS" value={stats.selected_without_sms} sub="Key indicator" accent="red" />
        <StatCard label="Districts represented" value={stats.districts.length} sub="Sample size varies" accent="blue" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <BallotingPie stats={stats} />
        <SmsBar stats={stats} />
      </div>

      <StageBar stats={stats} />
      <DistrictBar stats={stats} />

      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-slate-800">Evidence classification summary</h3>
          <span className="text-xs text-slate-500">Platform-wide</span>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <div className="border rounded-lg p-3">
            <div className="text-xs text-slate-500">Self-reported / Unverified</div>
            <div className="text-xl font-bold text-slate-800">{stats.evidence_counts?.self_reported ?? 0}</div>
          </div>
          <div className="border rounded-lg p-3">
            <div className="text-xs text-slate-500">Screenshot-supported</div>
            <div className="text-xl font-bold text-amber-600">{stats.evidence_counts?.screenshot_supported ?? 0}</div>
          </div>
          <div className="border rounded-lg p-3">
            <div className="text-xs text-slate-500">Admin-verified</div>
            <div className="text-xl font-bold text-brand-700">{stats.evidence_counts?.admin_verified ?? 0}</div>
          </div>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <h3 className="font-semibold text-slate-800 mb-3">District comparison table</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-slate-600">
              <th className="p-2.5">District</th>
              <th className="p-2.5">Total</th>
              <th className="p-2.5">Selected</th>
              <th className="p-2.5">SMS received</th>
            </tr>
          </thead>
          <tbody>
            {stats.districts.length === 0 ? (
              <tr><td colSpan={4} className="p-4 text-center text-slate-500">No district data yet.</td></tr>
            ) : stats.districts.map((d) => (
              <tr key={d.district} className="border-t">
                <td className="p-2.5 font-medium">{d.district}</td>
                <td className="p-2.5">{d.total}</td>
                <td className="p-2.5">{d.selected}</td>
                <td className="p-2.5">{d.sms_received}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
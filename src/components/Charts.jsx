import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { STAGES } from '../lib/constants';
const AXIS = { fontSize: 11, fill: '#64748b', fontWeight: 500 };
const TOOLTIP_STYLE = {
  contentStyle: {
    borderRadius: 12,
    border: '1px solid #e2e8f0',
    boxShadow: '0 10px 30px -10px rgba(15,23,42,0.2)',
    fontSize: 12,
    fontFamily: 'inherit'
  },
  labelStyle: { fontWeight: 700, color: '#0f172a', marginBottom: 4 },
  itemStyle: { color: '#334155' }
};
const COLORS = ['#15803d', '#d97706', '#dc2626', '#64748b'];

export function BallotingPie({ stats }) {
  const data = [
    { name: 'Selected', value: stats.selected },
    { name: 'Waiting List', value: stats.waiting },
    { name: 'Not Selected', value: stats.not_selected },
    { name: 'Not Sure', value: stats.not_sure }
  ];
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-800">Balloting distribution</h3>
        <span className="text-xs text-slate-500">n = {stats.total} · Self-reported</span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={85}
            label={({ name, value }) => (value ? `${name}: ${value}` : '')}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SmsBar({ stats }) {
  const data = [
    { name: 'SMS Received', count: stats.sms_received },
    { name: 'No SMS', count: stats.sms_not_received },
    { name: 'Not Sure', count: stats.sms_not_sure ?? 0 }
  ];
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-800">BOP SMS status</h3>
        <span className="text-xs text-slate-500">n = {stats.total} · Self-reported</span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#15803d" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-3 bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-900">
        Selected applicants reporting <b>no BOP SMS</b>: <b>{stats.selected_without_sms}</b>
      </div>
    </div>
  );
}

export function SelectedNoSmsBar({ stats }) {
  const withoutSms = Number(stats.selected_without_sms || 0);
  const totalSelected = Number(stats.selected || 0);
  const withSms = Math.max(0, totalSelected - withoutSms);
  const data = [
    { name: 'Selected + SMS reported', count: withSms },
    { name: 'Selected without SMS', count: withoutSms }
  ];
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-800">Selected applicants without BOP SMS</h3>
        <span className="text-xs text-slate-500">n = {stats.selected} selected · Self-reported</span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#d97706" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-3 text-xs text-slate-500">
        Counts applicants who reported a <b>Selected</b> balloting result and <b>No BOP SMS</b>. Information is community-reported and requires official verification.
      </div>
    </div>
  );
}

export function StageBar({ stats }) {
  const data = STAGES.map((s, i) => ({
    stage: `${i + 1}`,
    name: s,
    count: Number(stats.stage_distribution?.[String(i + 1)] ?? 0)
  }));
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-800">Application progress by stage</h3>
        <span className="text-xs text-slate-500">n = {stats.total} · Self-reported</span>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="stage" />
          <YAxis allowDecimals={false} />
          <Tooltip
            formatter={(v, _n, p) => [v, p.payload.name]}
            labelFormatter={(l) => `Stage ${l}`}
          />
          <Bar dataKey="count" fill="#166534" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-3 grid sm:grid-cols-2 gap-1 text-xs text-slate-500">
        {STAGES.map((s, i) => (
          <div key={s}>{i + 1}. {s}</div>
        ))}
      </div>
    </div>
  );
}

export function DistrictBar({ stats }) {
  const data = (stats.districts || []).slice().sort((a, b) => b.total - a.total).slice(0, 12);
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-800">District comparison (top 12 by total)</h3>
        <span className="text-xs text-slate-500">Self-reported</span>
      </div>
      {data.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-500">No district data yet.</div>
      ) : (
        <ResponsiveContainer width="100%" height={Math.max(260, data.length * 34)}>
          <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" allowDecimals={false} />
            <YAxis type="category" dataKey="district" width={110} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="total" name="Total" fill="#16a34a" radius={[0, 4, 4, 0]} />
            <Bar dataKey="selected" name="Selected" fill="#166534" radius={[0, 4, 4, 0]} />
            <Bar dataKey="sms_received" name="SMS received" fill="#86efac" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Line,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import MetricCard from '../components/MetricCard';
import { biggestCategory, byCategory, dailySeries, filterPeriod, highestSingleDay, sumCo2 } from '../lib/analytics';
import { CATEGORY_META } from '../lib/constants';
import { formatDate } from '../lib/dates';

export default function Footprint({ activities, onDelete }) {
  const [range, setRange] = useState(30);
  const [newestFirst, setNewestFirst] = useState(true);
  const period = useMemo(() => filterPeriod(activities, range), [activities, range]);
  const total = sumCo2(period);
  const series = dailySeries(period, range);
  const breakdown = byCategory(period);
  const biggest = biggestCategory(period);
  const highDay = highestSingleDay(period, range);
  const sorted = [...period].sort((a, b) => (newestFirst ? new Date(b.logged_at) - new Date(a.logged_at) : new Date(a.logged_at) - new Date(b.logged_at)));

  function requestDelete(id) {
    if (window.confirm('Delete this activity?')) onDelete(id);
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="pill inline-flex">History</p>
          <h1 className="mt-3 font-display text-4xl font-bold">My Footprint</h1>
        </div>
        <div className="flex rounded-lg border border-border p-1">
          {[7, 30, 90].map((days) => (
            <button
              key={days}
              type="button"
              className={`rounded-md px-4 py-2 text-sm font-semibold transition ${range === days ? 'bg-primary text-forest' : 'text-muted hover:text-text'}`}
              onClick={() => setRange(days)}
            >
              {days} Days
            </button>
          ))}
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Total CO2" value={`${total.toFixed(1)} kg`} detail={`${range} day period`} />
        <MetricCard label="Average per Day" value={`${(total / range).toFixed(1)} kg`} detail="daily mean" />
        <MetricCard label="Highest Single Day" value={`${highDay.co2.toFixed(1)} kg`} detail={highDay.label} />
        <MetricCard label="Biggest Category" value={biggest.name} detail={`${biggest.value.toFixed(1)} kg`} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="panel">
          <h2 className="font-display text-2xl font-bold">Daily CO2 Over Time</h2>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series}>
                <defs>
                  <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3BDD8C" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#3BDD8C" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1F4035" strokeDasharray="3 3" />
                <XAxis dataKey="label" stroke="#7AA68E" tick={{ fontSize: 12 }} />
                <YAxis stroke="#7AA68E" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: '#132D24', border: '1px solid #1F4035', borderRadius: 8 }} />
                <ReferenceLine y={11} stroke="#F5A623" strokeDasharray="5 5" label={{ value: 'Global avg 11 kg/day', fill: '#F5A623', fontSize: 12 }} />
                <Area type="monotone" dataKey="co2" fill="url(#areaFill)" stroke="none" />
                <Line type="monotone" dataKey="co2" stroke="#3BDD8C" strokeWidth={3} dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <h2 className="font-display text-2xl font-bold">Category Breakdown</h2>
          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={breakdown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {breakdown.map((entry) => (
                    <Cell key={entry.category} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#132D24', border: '1px solid #1F4035', borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {breakdown.map((entry) => (
              <div key={entry.category} className="flex items-center justify-between text-sm">
                <span className="text-muted">
                  <span className="mr-2 inline-block size-2 rounded-full" style={{ background: entry.color }} />
                  {entry.name}
                </span>
                <span className="font-semibold">{entry.value.toFixed(1)} kg · {Math.round((entry.value / total) * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel overflow-hidden">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Activity Log</h2>
          <button className="btn-secondary" type="button" onClick={() => setNewestFirst((value) => !value)}>
            Sort: {newestFirst ? 'Newest' : 'Oldest'}
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead className="text-sm text-muted">
              <tr>
                <th className="border-b border-border py-3">Date</th>
                <th className="border-b border-border py-3">Category</th>
                <th className="border-b border-border py-3">Activity</th>
                <th className="border-b border-border py-3">CO2 (kg)</th>
                <th className="border-b border-border py-3 text-right">Delete</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((activity) => {
                const meta = CATEGORY_META[activity.category];
                return (
                  <tr key={activity.id} className="border-b border-border/70">
                    <td className="py-3 text-muted">{formatDate(activity.logged_at, { year: 'numeric' })}</td>
                    <td className="py-3">{meta.emoji} {meta.label}</td>
                    <td className="py-3 text-muted">{activity.sub_type}</td>
                    <td className="py-3 font-semibold text-mint">{Number(activity.co2_kg).toFixed(2)}</td>
                    <td className="py-3 text-right">
                      <button type="button" className="rounded-lg p-2 text-muted transition hover:bg-danger/10 hover:text-danger" onClick={() => requestDelete(activity.id)} aria-label="Delete activity">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

import { Leaf, Plus } from 'lucide-react';
import CarbonPulse from '../components/CarbonPulse';
import DailyChallenges from '../components/DailyChallenges';
import MetricCard from '../components/MetricCard';
import StreakTracker from '../components/StreakTracker';
import { bestDayThisMonth, byCategory, filterPeriod, sumCo2 } from '../lib/analytics';
import { CATEGORY_META } from '../lib/constants';
import { formatDate, formatFullDate, isSameDay, timeAgo } from '../lib/dates';

export default function Dashboard({ activities, loading, goToLog }) {
  const todayItems = activities.filter((item) => isSameDay(item.logged_at));
  const todayTotal = sumCo2(todayItems);
  const weekTotal = sumCo2(filterPeriod(activities, 7));
  const monthItems = filterPeriod(activities, 30);
  const monthTotal = sumCo2(monthItems);
  const bestDay = bestDayThisMonth(monthItems);
  const recent = activities.slice(0, 5);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <header className="hidden items-start justify-between md:flex">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-primary">
              <Leaf />
            </span>
            <div>
              <h1 className="font-display text-4xl font-bold">CarbonLens</h1>
              <p className="text-muted">Your daily impact, made visible.</p>
            </div>
          </div>
        </div>
        <p className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-mint">{formatFullDate()}</p>
      </header>

      <CarbonPulse value={todayTotal} />

      <StreakTracker activities={activities} />

      <section className="grid gap-4 md:grid-cols-3">
        <MetricCard label="This Week Total" value={`${weekTotal.toFixed(1)} kg`} detail="CO2 across the last 7 days" />
        <MetricCard label="This Month Total" value={`${monthTotal.toFixed(1)} kg`} detail="CO2 across the last 30 days" />
        <MetricCard label="Best Day This Month" value={`${bestDay.co2.toFixed(1)} kg`} detail={bestDay.label} />
      </section>

      <DailyChallenges />

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <CategoryBreakdown activities={todayItems} />

        <div className="space-y-4">
          <button type="button" className="btn-primary flex w-full items-center justify-center gap-2" onClick={goToLog}>
            <Plus size={20} /> Log an Activity
          </button>

          <div className="panel">
            <h2 className="font-display text-2xl font-bold">Recent Activity</h2>
            <div className="mt-4 space-y-3">
              {recent.map((activity) => {
                const meta = CATEGORY_META[activity.category];
                return (
                  <div
                    key={activity.id}
                    className="rounded-lg border border-border bg-forest/40 p-3"
                    style={{ borderRightColor: meta.color, borderRightWidth: 4 }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-text">{meta.emoji} {activity.sub_type || meta.label}</p>
                        <p className="text-sm text-muted">{timeAgo(activity.logged_at)}</p>
                      </div>
                      <p className="font-display text-xl font-bold text-mint">{Number(activity.co2_kg).toFixed(1)} kg</p>
                    </div>
                  </div>
                );
              })}
              {!recent.length && <p className="text-muted">No activities yet. Log your first action to begin.</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryBreakdown({ activities }) {
  const totals = byCategory(activities);
  const total = sumCo2(activities);

  return (
    <div className="panel">
      <h2 className="font-display text-2xl font-bold">Today by Category</h2>
      <div className="mt-5 flex h-5 overflow-hidden rounded-full bg-forest">
        {totals.length ? (
          totals.map((item) => (
            <span
              key={item.category}
              className="progress-fill origin-left"
              style={{
                width: `${Math.max((item.value / total) * 100, 4)}%`,
                background: item.color
              }}
            />
          ))
        ) : (
          <span className="w-full bg-border" />
        )}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {Object.entries(CATEGORY_META).map(([key, meta]) => {
          const item = totals.find((entry) => entry.category === key);
          return (
            <div key={key} className="flex items-center justify-between rounded-lg border border-border bg-forest/40 px-3 py-2">
              <span className="text-sm text-muted">
                {meta.emoji} {meta.label}
              </span>
              <span className="font-semibold text-text">{(item?.value || 0).toFixed(1)} kg</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5">
      <div className="h-72 animate-pulse rounded-xl bg-surface" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-32 animate-pulse rounded-xl bg-surface" />
        <div className="h-32 animate-pulse rounded-xl bg-surface" />
        <div className="h-32 animate-pulse rounded-xl bg-surface" />
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import BudgetSetter from './BudgetSetter';
import { isoDate } from '../lib/dates';
import { sumCo2 } from '../lib/analytics';

const BUDGET_KEY = 'carbonlens.dailyBudget';

export default function StreakTracker({ activities }) {
  const [budget, setBudget] = useState(() => Number(localStorage.getItem(BUDGET_KEY)) || 11);
  const days = useMemo(() => lastSevenDays(), []);
  const dayStates = days.map((day) => {
    const items = activities.filter((activity) => isoDate(new Date(activity.logged_at)) === day.key);
    const total = sumCo2(items);
    return {
      ...day,
      total,
      hasData: items.length > 0,
      green: items.length > 0 && total < budget
    };
  });
  const streak = calculateStreak(dayStates);

  function updateBudget(value) {
    setBudget(value);
    localStorage.setItem(BUDGET_KEY, String(value));
  }

  return (
    <section className="panel">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-muted">Weekly Streak Tracker</p>
          <h2 className="mt-1 font-display text-3xl font-bold">🔥 {streak} Day Streak</h2>
          <p className="mt-2 text-muted">{streak >= 3 ? 'Keep it up!' : streak === 0 ? 'Start your streak today!' : 'You are building momentum.'}</p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex gap-2">
            {dayStates.map((day) => (
              <div key={day.key} className="text-center">
                <span
                  title={`${day.label}: ${day.hasData ? `${day.total.toFixed(1)} kg CO₂` : 'No data'}`}
                  className={`block size-8 rounded-full border ${
                    !day.hasData ? 'border-border bg-transparent' : day.green ? 'border-primary bg-primary' : 'border-border bg-muted/40'
                  }`}
                />
                <span className="mt-1 block text-[11px] text-muted">{day.short}</span>
              </div>
            ))}
          </div>
          <BudgetSetter budget={budget} onBudgetChange={updateBudget} />
        </div>
      </div>
    </section>
  );
}

function lastSevenDays() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return {
      key: isoDate(date),
      label: date.toLocaleDateString('en-IN', { weekday: 'long' }),
      short: date.toLocaleDateString('en-IN', { weekday: 'short' }).slice(0, 1)
    };
  });
}

function calculateStreak(dayStates) {
  let streak = 0;
  for (let index = dayStates.length - 1; index >= 0; index -= 1) {
    if (!dayStates[index].green) break;
    streak += 1;
  }
  return streak;
}

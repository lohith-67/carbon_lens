import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { biggestCategory, byCategory, sumCo2 } from '../lib/analytics';
import { CATEGORY_META, COMMITMENTS, IMPACT_ACTIONS, TIPS } from '../lib/constants';

export default function Tips({ activities }) {
  const categoryTotals = byCategory(activities).sort((a, b) => b.value - a.value);
  const topCategories = categoryTotals.length ? categoryTotals.slice(0, 2).map((item) => item.category) : ['transport', 'food'];
  const baseAnnual = Math.max(sumCo2(activities) * 26, 1);

  return (
    <div className="space-y-6">
      <header>
        <p className="pill inline-flex">Tips & Actions</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Small changes, real impact</h1>
      </header>

      <section className="panel">
        <h2 className="font-display text-2xl font-bold">Personalized Tips</h2>
        <p className="mt-2 text-muted">Based on your top categories: {topCategories.map((key) => CATEGORY_META[key].label).join(' and ')}.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {topCategories.flatMap((category) => TIPS[category]).slice(0, 6).map((tip) => (
            <TipCard key={tip.headline} tip={tip} />
          ))}
        </div>
      </section>

      <ImpactCalculator baseAnnual={baseAnnual} />
      <CommitmentTracker />

      <section>
        <h2 className="font-display text-2xl font-bold">Static Tips by Category</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Object.entries(TIPS).filter(([category]) => category !== 'other').map(([category, tips]) => (
            <div className="panel" key={category}>
              <h3 className="font-display text-xl font-bold">{CATEGORY_META[category].emoji} {CATEGORY_META[category].label}</h3>
              <div className="mt-4 space-y-3">
                {tips.map((tip) => (
                  <div key={tip.headline} className="rounded-lg border border-border bg-forest/40 p-3">
                    <p className="font-semibold">{tip.headline}</p>
                    <p className="mt-1 text-sm text-muted">{tip.savings}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function TipCard({ tip }) {
  const Icon = tip.icon;
  return (
    <article className="rounded-xl border border-border bg-forest/40 p-4 transition hover:-translate-y-0.5 hover:border-primary/70">
      <Icon className="text-primary" />
      <h3 className="mt-4 font-display text-xl font-bold">{tip.headline}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{tip.why}</p>
      <span className="mt-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{tip.savings}</span>
    </article>
  );
}

function ImpactCalculator({ baseAnnual }) {
  const [active, setActive] = useState({});
  const totalSavings = useMemo(
    () => IMPACT_ACTIONS.filter((action) => active[action.id]).reduce((sum, action) => sum + action.annual, 0),
    [active]
  );
  const percent = Math.min(95, Math.round((totalSavings / baseAnnual) * 100));

  return (
    <section className="panel">
      <h2 className="font-display text-2xl font-bold">What if I...</h2>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {IMPACT_ACTIONS.map((action) => (
          <label key={action.id} className="flex cursor-pointer items-center justify-between rounded-lg border border-border bg-forest/40 p-4">
            <span className="font-semibold">{action.label}</span>
            <input
              type="checkbox"
              checked={Boolean(active[action.id])}
              onChange={(event) => setActive((current) => ({ ...current, [action.id]: event.target.checked }))}
              className="size-5 accent-primary"
            />
          </label>
        ))}
      </div>
      <p className="mt-6 font-display text-3xl font-bold text-primary">
        Your annual footprint could drop by {Math.round(totalSavings)} kg CO2 - a {percent}% reduction
      </p>
    </section>
  );
}

function CommitmentTracker() {
  const [checked, setChecked] = useState({});
  const count = Object.values(checked).filter(Boolean).length;

  return (
    <section className="panel">
      <h2 className="font-display text-2xl font-bold">Commitment Tracker</h2>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-forest">
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${(count / COMMITMENTS.length) * 100}%` }} />
      </div>
      <p className="mt-2 text-sm text-muted">{count} of {COMMITMENTS.length} commitments made</p>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {COMMITMENTS.map((item) => (
          <label key={item} className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-forest/40 p-3">
            <input
              type="checkbox"
              checked={Boolean(checked[item])}
              onChange={(event) => setChecked((current) => ({ ...current, [item]: event.target.checked }))}
              className="sr-only"
            />
            <CheckCircle2 className={checked[item] ? 'text-primary' : 'text-muted'} />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

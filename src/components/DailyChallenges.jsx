import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { isoDate } from '../lib/dates';

const CHALLENGES = {
  0: [
    ['Plan your meals for the week', 0.5],
    ['Audit your energy usage', 0.4],
    ['Plant something or support a green cause', 0.3]
  ],
  1: [
    ['Skip meat today', 1.2],
    ['Walk or cycle for short trips', 0.8],
    ['Unplug devices not in use', 0.2]
  ],
  2: [
    ['Take public transport', 2.5],
    ['Eat a vegan meal', 1.1],
    ['Air-dry clothes instead of dryer', 0.7]
  ],
  3: [
    ['Work from home if possible', 1.2],
    ['Buy nothing new today', 0.9],
    ['Turn AC up by 2°C', 0.4]
  ],
  4: [
    ['No single-use plastic', 0.3],
    ['Cook at home instead of ordering', 0.6],
    ['Use cold water for laundry', 0.4]
  ],
  5: [
    ['Carpool or share a ride', 1.8],
    ['Eat leftovers to reduce food waste', 0.5],
    ['Switch off lights when leaving rooms', 0.2]
  ],
  6: [
    ['Visit a local market instead of a mall', 0.7],
    ['Go for a walk instead of driving', 0.8],
    ['Reduce screen time by 1 hour', 0.1]
  ]
};

export default function DailyChallenges() {
  const todayKey = isoDate(new Date());
  const storageKey = `carbonlens.challenges.${todayKey}`;
  const challenges = useMemo(() => CHALLENGES[new Date().getDay()], []);
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      return {};
    }
  });

  const completedCount = Object.values(completed).filter(Boolean).length;

  function toggle(index) {
    setCompleted((current) => {
      const next = { ...current, [index]: !current[index] };
      localStorage.setItem(storageKey, JSON.stringify(next));
      return next;
    });
  }

  return (
    <section className="panel">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-muted">Today's Challenges</p>
          <h2 className="font-display text-2xl font-bold">{completedCount} of 3 completed today</h2>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-forest sm:w-48">
          <div className="h-full bg-primary transition-all duration-300" style={{ width: `${(completedCount / 3) * 100}%` }} />
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {challenges.map(([text, saving], index) => {
          const done = Boolean(completed[index]);
          return (
            <label
              key={text}
              className={`rounded-xl border p-4 transition duration-200 ${
                done ? 'border-primary bg-primary/15' : 'border-border bg-forest/40 hover:-translate-y-0.5 hover:border-primary/70'
              }`}
            >
              <div className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" className="sr-only" checked={done} onChange={() => toggle(index)} />
                <CheckCircle2 className={done ? 'mt-0.5 shrink-0 text-primary' : 'mt-0.5 shrink-0 text-muted'} />
                <div>
                  <p className="font-semibold text-text">{text}</p>
                  <span className="mt-3 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    saves ~{saving} kg CO₂
                  </span>
                  {done && <p className="mt-3 text-sm font-semibold text-primary">✅ Done! You saved ~{saving} kg CO₂ today</p>}
                </div>
              </div>
            </label>
          );
        })}
      </div>
    </section>
  );
}

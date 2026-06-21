import { getCarbonLevel, petrolKm } from '../lib/emissions';

export default function CarbonPulse({ value }) {
  const level = getCarbonLevel(value);
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / 20, 1);
  const dashOffset = circumference * (1 - progress);

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-[linear-gradient(135deg,rgba(59,221,140,0.18),rgba(19,45,36,0.88)_42%,rgba(13,31,26,0.96))] p-6">
      <div className="grid items-center gap-7 lg:grid-cols-[320px_1fr]">
        <div className="mx-auto grid place-items-center">
          <svg viewBox="0 0 240 240" className="h-72 w-72 max-w-full" style={{ color: level.color }}>
            <circle cx="120" cy="120" r={radius} fill="none" stroke="#1F4035" strokeWidth="18" />
            <circle
              className="carbon-pulse origin-center"
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="18"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 120 120)"
            />
            <text x="120" y="112" textAnchor="middle" className="fill-text font-display text-[30px] font-bold">
              {value.toFixed(1)} kg
            </text>
            <text x="120" y="142" textAnchor="middle" className="fill-muted text-[18px]">
              CO2 today
            </text>
          </svg>
        </div>

        <div>
          <p className="pill mb-4 inline-flex" style={{ borderColor: level.color, color: level.color }}>
            {level.label} daily footprint
          </p>
          <h2 className="font-display text-4xl font-bold text-text sm:text-5xl">Carbon Pulse</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
            That's equivalent to driving <span className="font-semibold text-mint">{petrolKm(value)} km</span> in a petrol car.
          </p>
        </div>
      </div>
    </section>
  );
}

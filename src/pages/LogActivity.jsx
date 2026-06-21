import { useMemo, useState } from 'react';
import { Save } from 'lucide-react';
import SwapSuggestion, { buildSwapSuggestion } from '../components/SwapSuggestion';
import { CATEGORY_META, EMISSION_OPTIONS } from '../lib/constants';
import { calculateEmission, equivalentFor, getCarbonLevel, getUnit } from '../lib/emissions';

export default function LogActivity({ onSave }) {
  const [category, setCategory] = useState('transport');
  const [subType, setSubType] = useState(EMISSION_OPTIONS.transport[0].label);
  const [quantity, setQuantity] = useState('');
  const [manual, setManual] = useState('');
  const [notes, setNotes] = useState('');
  const [swapSuggestion, setSwapSuggestion] = useState('');
  const co2 = useMemo(() => calculateEmission(category, subType, quantity, manual), [category, subType, quantity, manual]);
  const level = getCarbonLevel(co2);

  function selectCategory(next) {
    setCategory(next);
    setSubType(EMISSION_OPTIONS[next]?.[0]?.label || '');
    setQuantity('');
    setManual('');
    setNotes('');
  }

  async function submit(event) {
    event.preventDefault();
    if (co2 < 0 || (!quantity && category !== 'other')) return;

    const saved = await onSave({
      category,
      sub_type: category === 'other' ? notes || 'Manual entry' : subType,
      quantity: category === 'other' ? Number(manual) : Number(quantity),
      unit: getUnit(category, subType),
      co2_kg: co2,
      notes
    });

    setSwapSuggestion(buildSwapSuggestion(saved));
    setQuantity('');
    setManual('');
    setNotes('');
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="pill inline-flex">Log Activity</p>
        <h1 className="mt-3 font-display text-4xl font-bold">What did you do today?</h1>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {Object.entries(CATEGORY_META).map(([key, meta]) => {
          const Icon = meta.icon;
          const selected = key === category;
          return (
            <button
              type="button"
              key={key}
              onClick={() => selectCategory(key)}
              className={`panel lift text-left ${selected ? 'border-primary bg-primary/10' : ''}`}
            >
              <Icon className={selected ? 'text-primary' : 'text-muted'} />
              <p className="mt-4 font-display text-xl font-bold">{meta.label}</p>
            </button>
          );
        })}
      </section>

      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="panel space-y-4">
          {category !== 'other' ? (
            <>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-muted">{fieldLabel(category)}</span>
                <select className="field" value={subType} onChange={(event) => setSubType(event.target.value)}>
                  {EMISSION_OPTIONS[category].map((option) => (
                    <option key={option.label}>{option.label}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-muted">{quantityLabel(category, subType)}</span>
                <input
                  className="field"
                  type="number"
                  min="0"
                  max={category === 'food' ? 5 : undefined}
                  step="0.1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  placeholder={category === 'shopping' ? 'Amount in INR' : 'Enter amount'}
                  required
                />
              </label>
            </>
          ) : (
            <>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-muted">Description</span>
                <input className="field" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="e.g. Event supplies" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-muted">Manual CO2 entry (kg)</span>
                <input className="field" type="number" min="0" step="0.1" value={manual} onChange={(event) => setManual(event.target.value)} required />
              </label>
            </>
          )}

          {category !== 'other' && (
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-muted">Notes (optional)</span>
              <textarea className="field min-h-24 resize-y" value={notes} onChange={(event) => setNotes(event.target.value)} />
            </label>
          )}

          <button type="submit" className="btn-primary inline-flex items-center gap-2">
            <Save size={19} /> Save Activity
          </button>

          <SwapSuggestion suggestion={swapSuggestion} onDismiss={() => setSwapSuggestion('')} />
        </div>

        <aside className="panel h-fit" style={{ borderColor: level.color }}>
          <p className="text-sm font-semibold text-muted">Live preview</p>
          <p className="mt-3 font-display text-4xl font-bold" style={{ color: level.color }}>
            {co2.toFixed(2)} kg CO2
          </p>
          <p className="mt-3 text-muted">This activity equals {equivalentFor(co2)}.</p>
        </aside>
      </form>
    </div>
  );
}

function fieldLabel(category) {
  return {
    transport: 'Mode',
    food: 'Meal type',
    energy: 'Type',
    shopping: 'Category'
  }[category];
}

function quantityLabel(category, subType) {
  if (category === 'transport') return 'Distance (km)';
  if (category === 'food') return 'Number of meals';
  if (category === 'shopping') return 'Spend amount (₹ INR)';
  if (subType === 'Natural Gas') return 'Amount (cubic metres)';
  return 'Amount (kWh)';
}

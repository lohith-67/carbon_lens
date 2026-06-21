import { X } from 'lucide-react';

export function buildSwapSuggestion(activity) {
  const subType = activity?.sub_type || '';
  const quantity = Number(activity?.quantity) || 0;
  const co2 = Number(activity?.co2_kg) || 0;

  if (subType === 'Car - Petrol' && quantity > 5) {
    return `🚌 Take the bus instead → saves ${(quantity * 0.121).toFixed(2)} kg CO₂`;
  }
  if (subType === 'Car - Petrol' && quantity <= 5) {
    return "🚲 Cycle this distance → saves 100% of this trip's emissions";
  }
  if (subType === 'Flight - Short Haul') {
    return '🚆 Train for this route could save ~60% of emissions';
  }
  if (subType === 'Beef-heavy meal') {
    return '🥗 A vegan meal instead saves ~5.6 kg CO₂';
  }
  if (subType === 'Chicken meal') {
    return '🥦 A vegetarian meal saves ~0.8 kg CO₂';
  }
  if (subType === 'Electricity - Coal Grid') {
    return '☀️ Switching to renewable energy saves 95% of this';
  }
  if (subType === 'Electronics') {
    return `🔧 Repairing instead of buying new saves ~${(co2 * 0.8).toFixed(2)} kg CO₂`;
  }
  if (subType === 'Clothing') {
    return `👕 Buying secondhand saves ~${(co2 * 0.7).toFixed(2)} kg CO₂`;
  }
  return '🌱 Small swaps add up. Check the Tips tab for personalised suggestions.';
}

export default function SwapSuggestion({ suggestion, onDismiss }) {
  if (!suggestion) return null;

  return (
    <div className="mt-4 rounded-xl border border-primary bg-primary/10 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-primary">Quick swap suggestion</p>
          <p className="mt-2 font-semibold text-text">{suggestion}</p>
        </div>
        <button type="button" className="rounded-lg p-1 text-muted transition hover:bg-primary/10 hover:text-primary" onClick={onDismiss} aria-label="Dismiss suggestion">
          <X size={18} />
        </button>
      </div>
    </div>
  );
}

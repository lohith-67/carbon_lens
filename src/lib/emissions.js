import { EMISSION_OPTIONS } from './constants';

export function calculateEmission(category, subType, quantity, manualValue = 0) {
  const amount = Number(quantity) || 0;

  if (category === 'other') {
    return roundKg(manualValue);
  }

  const option = EMISSION_OPTIONS[category]?.find((item) => item.label === subType);
  if (!option) return 0;

  const multiplier = category === 'shopping' ? amount / 1000 : amount;
  return roundKg(multiplier * option.factor);
}

export function getUnit(category, subType) {
  if (category === 'other') return 'manual';
  return EMISSION_OPTIONS[category]?.find((item) => item.label === subType)?.unit || '';
}

export function roundKg(value) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

export function getCarbonLevel(value) {
  if (value >= 15) return { key: 'high', label: 'High', color: '#E05C5C' };
  if (value >= 5) return { key: 'moderate', label: 'Moderate', color: '#F5A623' };
  return { key: 'low', label: 'Low', color: '#3BDD8C' };
}

export function equivalentFor(value) {
  const co2 = Number(value) || 0;
  if (co2 <= 0) return 'a zero-emission choice';
  if (co2 < 1) return `charging your phone ${Math.max(1, Math.round(co2 * 122))} times`;
  if (co2 < 4) return `${Math.round(co2 * 3)} plastic bags produced`;
  if (co2 < 10) return `driving ${Math.round(co2 * 5)} km in a petrol car`;
  return `${(co2 / 10).toFixed(1)} hours of coal power plant output`;
}

export function petrolKm(value) {
  return Math.round((Number(value) || 0) * 5);
}

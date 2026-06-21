import { CATEGORY_META } from './constants';
import { daysBetween, formatDate, isoDate } from './dates';
import { roundKg } from './emissions';

export function sumCo2(activities) {
  return roundKg(activities.reduce((total, item) => total + Number(item.co2_kg || 0), 0));
}

export function byCategory(activities) {
  const totals = Object.keys(CATEGORY_META).map((category) => ({
    category,
    name: CATEGORY_META[category].label,
    value: sumCo2(activities.filter((item) => item.category === category)),
    color: CATEGORY_META[category].color
  }));
  return totals.filter((item) => item.value > 0);
}

export function dailySeries(activities, days) {
  return daysBetween(days).map((day) => {
    const total = sumCo2(activities.filter((item) => isoDate(new Date(item.logged_at)) === day));
    return {
      date: day,
      label: formatDate(day),
      co2: total
    };
  });
}

export function filterPeriod(activities, days) {
  const start = new Date();
  start.setDate(start.getDate() - days + 1);
  start.setHours(0, 0, 0, 0);
  return activities.filter((item) => new Date(item.logged_at) >= start);
}

export function biggestCategory(activities) {
  const breakdown = byCategory(activities).sort((a, b) => b.value - a.value);
  return breakdown[0] || { name: 'None', value: 0, category: 'other' };
}

export function highestSingleDay(activities, days) {
  const series = dailySeries(activities, days).sort((a, b) => b.co2 - a.co2);
  return series[0] || { label: 'None', co2: 0 };
}

export function bestDayThisMonth(activities) {
  const now = new Date();
  const daysElapsed = now.getDate();
  const series = dailySeries(activities, daysElapsed).filter((day) => day.co2 > 0);
  if (!series.length) return { label: 'No logs yet', co2: 0 };
  return series.sort((a, b) => a.co2 - b.co2)[0];
}

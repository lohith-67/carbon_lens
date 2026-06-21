const templates = [
  ['transport', 'Car - Petrol', 16, 'km', 3.36],
  ['food', 'Vegetarian meal', 2, 'meals', 1.4],
  ['energy', 'Electricity - Coal Grid', 5, 'kWh', 4.1],
  ['shopping', 'Groceries - packaged', 900, 'INR', 1.08],
  ['transport', 'Train', 24, 'km', 0.84],
  ['food', 'Chicken meal', 1, 'meals', 1.5],
  ['energy', 'Electricity - Renewable', 6, 'kWh', 0.24],
  ['shopping', 'Clothing', 1800, 'INR', 9.9],
  ['transport', 'Bus', 10, 'km', 0.89],
  ['food', 'Beef-heavy meal', 1, 'meals', 6],
  ['other', 'Community cleanup supplies', 1, 'manual', 0.6],
  ['energy', 'Natural Gas', 1.4, 'm3', 2.86],
  ['transport', 'Bicycle', 7, 'km', 0],
  ['food', 'Vegan meal', 2, 'meals', 0.8],
  ['shopping', 'Personal care products', 700, 'INR', 1.26],
  ['transport', 'Car - Electric', 18, 'km', 1.26],
  ['energy', 'LPG Cooking', 1.8, 'kWh', 2.72],
  ['food', 'Fish meal', 1, 'meals', 1.3],
  ['shopping', 'Electronics', 1200, 'INR', 9.84],
  ['transport', 'Walking', 3, 'km', 0],
  ['food', 'Vegetarian meal', 1, 'meals', 0.7],
  ['energy', 'Electricity - Coal Grid', 3.5, 'kWh', 2.87],
  ['transport', 'Motorbike', 12, 'km', 1.36],
  ['shopping', 'Furniture', 2200, 'INR', 9.02]
];

export function makeSeedActivities() {
  return templates.map((item, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (index % 14));
    date.setHours(8 + (index % 10), (index * 7) % 60, 0, 0);

    return {
      id: `seed-${index + 1}`,
      logged_at: date.toISOString(),
      category: item[0],
      sub_type: item[1],
      quantity: item[2],
      unit: item[3],
      co2_kg: item[4],
      notes: index % 5 === 0 ? 'Sample activity' : ''
    };
  });
}

import {
  Bike,
  Car,
  Flame,
  Home,
  Leaf,
  Lightbulb,
  Plane,
  Plug,
  Salad,
  ShoppingBag,
  Sparkles,
  Train,
  Utensils,
  Zap
} from 'lucide-react';

export const CATEGORY_META = {
  transport: {
    label: 'Transport',
    emoji: '🚗',
    icon: Car,
    color: '#3BDD8C',
    border: '#3BDD8C'
  },
  food: {
    label: 'Food',
    emoji: '🥗',
    icon: Salad,
    color: '#A8F0C6',
    border: '#A8F0C6'
  },
  energy: {
    label: 'Energy',
    emoji: '⚡',
    icon: Zap,
    color: '#F5A623',
    border: '#F5A623'
  },
  shopping: {
    label: 'Shopping',
    emoji: '🛍️',
    icon: ShoppingBag,
    color: '#8FD6FF',
    border: '#8FD6FF'
  },
  other: {
    label: 'Other',
    emoji: '♻️',
    icon: Leaf,
    color: '#C9B8FF',
    border: '#C9B8FF'
  }
};

export const EMISSION_OPTIONS = {
  transport: [
    { label: 'Car - Petrol', factor: 0.21, unit: 'km', icon: Car },
    { label: 'Car - Electric', factor: 0.07, unit: 'km', icon: Plug },
    { label: 'Bus', factor: 0.089, unit: 'km', icon: Car },
    { label: 'Train', factor: 0.035, unit: 'km', icon: Train },
    { label: 'Flight - Short Haul', factor: 0.255, unit: 'km', icon: Plane },
    { label: 'Flight - Long Haul', factor: 0.195, unit: 'km', icon: Plane },
    { label: 'Motorbike', factor: 0.113, unit: 'km', icon: Bike },
    { label: 'Bicycle', factor: 0, unit: 'km', icon: Bike },
    { label: 'Walking', factor: 0, unit: 'km', icon: Leaf }
  ],
  food: [
    { label: 'Beef-heavy meal', factor: 6, unit: 'meals', icon: Utensils },
    { label: 'Chicken meal', factor: 1.5, unit: 'meals', icon: Utensils },
    { label: 'Fish meal', factor: 1.3, unit: 'meals', icon: Utensils },
    { label: 'Vegetarian meal', factor: 0.7, unit: 'meals', icon: Salad },
    { label: 'Vegan meal', factor: 0.4, unit: 'meals', icon: Leaf }
  ],
  energy: [
    { label: 'Electricity - Coal Grid', factor: 0.82, unit: 'kWh', icon: Zap },
    { label: 'Electricity - Renewable', factor: 0.04, unit: 'kWh', icon: Plug },
    { label: 'Natural Gas', factor: 2.04, unit: 'm3', icon: Flame },
    { label: 'LPG Cooking', factor: 1.51, unit: 'kWh', icon: Home }
  ],
  shopping: [
    { label: 'Electronics', factor: 8.2, unit: 'INR', icon: Plug },
    { label: 'Clothing', factor: 5.5, unit: 'INR', icon: ShoppingBag },
    { label: 'Furniture', factor: 4.1, unit: 'INR', icon: Home },
    { label: 'Groceries - packaged', factor: 1.2, unit: 'INR', icon: ShoppingBag },
    { label: 'Personal care products', factor: 1.8, unit: 'INR', icon: Sparkles }
  ]
};

export const TIPS = {
  transport: [
    {
      icon: Train,
      headline: 'Switch to public transport for daily commute',
      why: 'Shared rides spread the emissions over many people.',
      savings: '~2.5 kg/day'
    },
    {
      icon: Home,
      headline: 'Work from home 2 days/week',
      why: 'Skipping repeated commute trips adds up quickly.',
      savings: '~1.2 kg/week'
    },
    {
      icon: Train,
      headline: 'Choose train over short-haul flights',
      why: 'Rail travel is usually far less carbon intensive than flying.',
      savings: '~60 kg/trip'
    }
  ],
  food: [
    {
      icon: Leaf,
      headline: 'Replace one beef meal/week with vegan',
      why: 'Beef is one of the most emissions-heavy common foods.',
      savings: '~5.6 kg/week'
    },
    {
      icon: Utensils,
      headline: 'Reduce food waste by meal planning',
      why: 'Food that gets thrown away carries all its production emissions.',
      savings: '~0.5 kg/day'
    },
    {
      icon: Salad,
      headline: 'Choose seasonal local produce',
      why: 'Seasonal produce often needs less cold storage and transport.',
      savings: '~0.3 kg/meal'
    }
  ],
  energy: [
    {
      icon: Lightbulb,
      headline: 'Switch to LED bulbs',
      why: 'LEDs use less electricity for the same brightness.',
      savings: '~0.04 kg/day'
    },
    {
      icon: Zap,
      headline: 'Set AC 2°C warmer in summer',
      why: 'Cooling demand drops sharply with small thermostat changes.',
      savings: '~0.15 kg/day'
    },
    {
      icon: Plug,
      headline: 'Switch to renewable energy provider',
      why: 'Cleaner electricity reduces every powered activity at home.',
      savings: '~80% electricity'
    }
  ],
  shopping: [
    {
      icon: ShoppingBag,
      headline: 'Buy secondhand clothing',
      why: 'Reusing clothes avoids the footprint of new production.',
      savings: '~5 kg/item'
    },
    {
      icon: Plug,
      headline: 'Repair electronics instead of replacing',
      why: 'Devices carry significant manufacturing emissions.',
      savings: '~30-70 kg/device'
    },
    {
      icon: Leaf,
      headline: 'Avoid fast fashion',
      why: 'Buying fewer durable items lowers production and waste.',
      savings: 'Buy less, better'
    }
  ],
  other: [
    {
      icon: Leaf,
      headline: 'Track one recurring habit for a week',
      why: 'Patterns are easier to improve once they are visible.',
      savings: 'Awareness boost'
    },
    {
      icon: Sparkles,
      headline: 'Share one low-carbon swap with a friend',
      why: 'Positive social signals make climate action easier to copy.',
      savings: 'Ripple effect'
    },
    {
      icon: Lightbulb,
      headline: 'Pick one default greener choice',
      why: 'Defaults remove effort from repeated decisions.',
      savings: 'Habit forming'
    }
  ]
};

export const IMPACT_ACTIONS = [
  { id: 'vegan', label: 'Go vegan for meals 3x/week', annual: 5.6 * 52 },
  { id: 'transit', label: 'Use public transport instead of car', annual: 2.5 * 240 },
  { id: 'flight', label: 'Cut one flight per year', annual: 60 },
  { id: 'renewable', label: 'Switch to renewable electricity', annual: 420 }
];

export const COMMITMENTS = [
  'Walk or cycle one short trip',
  'Plan meals before grocery shopping',
  'Turn off unused lights and chargers',
  'Repair, borrow, or buy secondhand first',
  'Log activities for three days in a row'
];

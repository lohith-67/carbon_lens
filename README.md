# CarbonLens

CarbonLens is a full-stack carbon footprint awareness web app built for a hackathon. It helps users log everyday activities, see their daily and historical CO2 impact, complete small sustainability challenges, and discover practical swaps that reduce emissions.

The app is designed to feel hopeful and useful, not guilt-inducing.

## Live App Purpose

CarbonLens makes personal carbon impact visible through:

- A daily Carbon Pulse dashboard
- Activity logging for transport, food, energy, shopping, and other categories
- CO2 history charts and category breakdowns
- Personalized tips and quick swap suggestions
- Daily challenges and weekly green-day streak tracking
- Local demo data so the app works immediately without setup

## Tech Stack

- Frontend: React + Vite
- Styling: Tailwind CSS
- Charts: Recharts
- Icons: Lucide React
- Backend: Netlify Functions
- Database for deployment: Supabase Postgres
- Local demo mode: browser localStorage with seeded sample data

## Main Features

### Dashboard

- Shows today's total CO2 with an animated Carbon Pulse ring
- Displays weekly and monthly totals
- Shows the best low-emission day of the month
- Breaks today's emissions down by category
- Lists recent logged activities
- Includes daily challenges stored in localStorage
- Includes a weekly streak tracker based on daily CO2 budget

### Log Activity

Users can log activities in five categories:

- Transport
- Food
- Energy
- Shopping
- Other

The form calculates CO2 automatically using built-in emission factors. After saving, the app shows a quick swap suggestion, such as taking the bus instead of a petrol car trip or choosing a vegan meal instead of beef.

### My Footprint

- 7, 30, and 90 day filters
- Daily CO2 line chart
- Category pie chart
- Summary cards for total, average, highest day, and biggest category
- Full activity table with delete actions

### Tips & Actions

- Personalized tips based on the user's highest-emission categories
- Static tips by category
- Interactive annual impact calculator
- Weekly commitment tracker

### About

Explains:

- What a carbon footprint is
- How CarbonLens estimates emissions
- Why carbon awareness matters
- How user data is handled
- Hackathon project credits

## Project Structure

```text
carbon foot prints/
|-- index.html                  # Vite HTML entry point
|-- package.json                # Scripts and dependencies
|-- package-lock.json           # Locked npm dependency versions
|-- vite.config.js              # Vite configuration
|-- tailwind.config.js          # Tailwind theme and color system
|-- postcss.config.js           # PostCSS setup for Tailwind
|-- netlify.toml                # Netlify build and redirect config
|-- supabase-schema.sql         # Supabase table schema
|-- .env.example                # Required environment variable names
|-- src/
|   |-- main.jsx                # React app entry point
|   |-- App.jsx                 # Main app state, tabs, and routing
|   |-- index.css               # Global styles and Tailwind layers
|   |-- components/
|   |   |-- Layout.jsx          # Sidebar and mobile bottom navigation
|   |   |-- CarbonPulse.jsx     # Animated daily CO2 ring
|   |   |-- MetricCard.jsx      # Reusable stat card
|   |   |-- Toast.jsx           # Save confirmation toast
|   |   |-- DailyChallenges.jsx # Rotating daily challenge cards
|   |   |-- StreakTracker.jsx   # Green-day streak widget
|   |   |-- BudgetSetter.jsx    # Daily CO2 budget input
|   |   `-- SwapSuggestion.jsx  # Post-log swap recommendation card
|   |-- pages/
|   |   |-- Dashboard.jsx       # Dashboard page
|   |   |-- LogActivity.jsx     # Activity logging page
|   |   |-- Footprint.jsx       # History, charts, and activity table
|   |   |-- Tips.jsx            # Tips, actions, and calculator
|   |   `-- About.jsx           # Methodology and project info
|   `-- lib/
|       |-- api.js              # Local demo API and Netlify function calls
|       |-- analytics.js        # Totals, charts, streak data helpers
|       |-- constants.js        # Categories, tips, icons, and app constants
|       |-- dates.js            # Date formatting and comparison helpers
|       |-- emissions.js        # CO2 calculation helpers
|       `-- seed.js             # Demo seed activities
`-- netlify/
    `-- functions/
        `-- activities.js       # Serverless activity CRUD API
```

## How Data Works

CarbonLens has two modes:

1. Local demo mode
   - Used automatically on localhost
   - Stores activities in browser localStorage
   - Seeds realistic sample activities on first run
   - Good for demos and judging without database setup

2. Netlify + Supabase mode
   - Used for deployment
   - Netlify Functions connect to Supabase
   - Activities are stored in the `activities` table
   - Environment variables are required

Daily challenge completions and the carbon budget are intentionally stored only in localStorage. They do not require new database tables.

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Environment Variables

Create a `.env` file using `.env.example` as a reference:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

For local demo mode, these variables are optional. For deployed Netlify/Supabase mode, they are required.

## Supabase Setup

1. Create a Supabase project.
2. Open the SQL editor.
3. Run the schema in `supabase-schema.sql`.
4. Add the Supabase URL and anon key to Netlify environment variables.

The table used by the app is:

```sql
activities
```

It stores:

- Activity date and time
- Category
- Sub type
- Quantity
- Unit
- CO2 amount in kg
- Optional notes

## Netlify Deployment

Use these Netlify settings:

- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

The `netlify.toml` file already includes these settings and redirects all routes back to `index.html` for the single-page app.

## GitHub Repository

Repository:

```text
https://github.com/lohith-67/carbon_lens
```

Main branch:

```text
main
```

## Notes

- This is a hackathon awareness tool, not a certified carbon accounting system.
- Emission factors are simplified estimates for educational use.
- The app is responsive and works on mobile and desktop.
- The dark theme, green accent color, rounded cards, and animated Carbon Pulse follow the project design system.

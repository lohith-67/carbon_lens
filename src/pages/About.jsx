export default function About() {
  return (
    <div className="space-y-6">
      <header>
        <p className="pill inline-flex">About</p>
        <h1 className="mt-3 font-display text-4xl font-bold">How CarbonLens Works</h1>
      </header>

      <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="panel">
          <h2 className="font-display text-2xl font-bold">What is a carbon footprint?</h2>
          <p className="mt-4 leading-8 text-muted">
            A carbon footprint is the estimated greenhouse gas impact of daily choices, expressed as kilograms of CO2 equivalent. Travel,
            meals, home energy, shopping, and small recurring habits all contribute to the total.
          </p>
          <p className="mt-4 leading-8 text-muted">
            The goal is not guilt. CarbonLens makes patterns visible so you can pick practical swaps that fit your life and still lower impact.
          </p>
        </div>

        <div className="panel">
          <h2 className="font-display text-2xl font-bold">How calculations work</h2>
          <p className="mt-4 leading-8 text-muted">
            Each activity is multiplied by a simple emission factor. For example, petrol car travel uses kg CO2 per kilometre, food uses kg CO2
            per meal, energy uses kg CO2 per kWh or cubic metre, and shopping uses kg CO2 per ₹1000 spent.
          </p>
          <p className="mt-4 leading-8 text-muted">
            The methodology follows common public factor styles sourced from IPCC, IEA, and EPA references. Values are simplified for hackathon
            awareness and should be treated as estimates, not formal inventory accounting.
          </p>
        </div>
      </section>

      <section className="panel">
        <h2 className="font-display text-2xl font-bold">Why it matters</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <ContextStat label="Average Indian emissions" value="~1.9 t/year" />
          <ContextStat label="Global average" value="~4.5 t/year" />
          <ContextStat label="Needed by 2030" value="~2.5 t/year" />
        </div>
        <p className="mt-5 leading-8 text-muted">
          Individual action works best when paired with better systems, cleaner energy, and policy change. This app focuses on the part you can
          see and influence every day.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="panel">
          <h2 className="font-display text-2xl font-bold">Data stays local</h2>
          <p className="mt-4 leading-8 text-muted">
            In demo mode, activity logs stay in your browser storage. On Netlify, the app can use Supabase through environment variables, keeping
            deployment simple without a custom server.
          </p>
        </div>
        <div className="panel">
          <h2 className="font-display text-2xl font-bold">Hackathon Credits</h2>
          <p className="mt-4 leading-8 text-muted">
            CarbonLens was built as a hopeful, empowering climate-awareness project with React, Tailwind CSS, Recharts, Lucide React, Netlify
            Functions, and Supabase.
          </p>
        </div>
      </section>
    </div>
  );
}

function ContextStat({ label, value }) {
  return (
    <div className="rounded-xl border border-border bg-forest/40 p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold text-primary">{value}</p>
    </div>
  );
}

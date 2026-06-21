import { Leaf } from 'lucide-react';

export default function Layout({ tabs, activeTab, onTabChange, children }) {
  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pl-72">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-border bg-forest/95 p-6 md:block">
        <div className="mb-10 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-primary">
            <Leaf size={24} />
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold">CarbonLens</h1>
            <p className="text-sm text-muted">Your daily impact, made visible.</p>
          </div>
        </div>

        <nav className="space-y-2">
          {tabs.map((tab) => (
            <NavButton key={tab.id} tab={tab} active={activeTab === tab.id} onClick={() => onTabChange(tab.id)} />
          ))}
        </nav>
      </aside>

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 md:px-8 md:py-8">{children}</div>

      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-border bg-forest/95 px-2 pb-3 pt-2 backdrop-blur md:hidden">
        {tabs.map((tab) => (
          <NavButton key={tab.id} tab={tab} active={activeTab === tab.id} mobile onClick={() => onTabChange(tab.id)} />
        ))}
      </nav>
    </div>
  );
}

function NavButton({ tab, active, mobile = false, onClick }) {
  const Icon = tab.icon;

  if (mobile) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-[11px] font-semibold transition ${
          active ? 'text-primary' : 'text-muted'
        }`}
      >
        <Icon size={20} fill={active ? 'currentColor' : 'none'} />
        <span>{tab.label === 'My Footprint' ? 'Footprint' : tab.label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left font-semibold transition ${
        active ? 'border-primary bg-primary/10 text-primary' : 'border-transparent text-muted hover:border-border hover:text-text'
      }`}
    >
      <Icon size={20} fill={active ? 'currentColor' : 'none'} />
      {tab.label}
    </button>
  );
}

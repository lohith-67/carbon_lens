import { useEffect, useMemo, useState } from 'react';
import { BarChart3, CircleHelp, Home, Leaf, Lightbulb, PlusCircle } from 'lucide-react';
import { fetchActivities, saveActivity, deleteActivity } from './lib/api';
import Dashboard from './pages/Dashboard';
import LogActivity from './pages/LogActivity';
import Footprint from './pages/Footprint';
import Tips from './pages/Tips';
import About from './pages/About';
import Layout from './components/Layout';
import Toast from './components/Toast';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'log', label: 'Log', icon: PlusCircle },
  { id: 'footprint', label: 'My Footprint', icon: BarChart3 },
  { id: 'tips', label: 'Tips', icon: Lightbulb },
  { id: 'about', label: 'About', icon: CircleHelp }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetchActivities()
      .then((items) => setActivities(sortActivities(items)))
      .finally(() => setLoading(false));
  }, []);

  const context = useMemo(
    () => ({
      activities,
      loading,
      goToLog: () => setActiveTab('log'),
      onSave: async (activity) => {
        const saved = await saveActivity(activity);
        setActivities((current) => sortActivities([saved, ...current]));
        setToast(`Activity logged - ${Number(saved.co2_kg).toFixed(2)} kg CO2 added`);
        return saved;
      },
      onDelete: async (id) => {
        await deleteActivity(id);
        setActivities((current) => current.filter((item) => String(item.id) !== String(id)));
      }
    }),
    [activities, loading]
  );

  return (
    <Layout tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="mb-6 flex items-center gap-3 md:hidden">
        <span className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-primary">
          <Leaf size={22} />
        </span>
        <div>
          <p className="font-display text-2xl font-bold text-text">CarbonLens</p>
          <p className="text-sm text-muted">Your daily impact, made visible.</p>
        </div>
      </div>

      <main className="page-fade">
        {activeTab === 'dashboard' && <Dashboard {...context} />}
        {activeTab === 'log' && <LogActivity {...context} />}
        {activeTab === 'footprint' && <Footprint {...context} />}
        {activeTab === 'tips' && <Tips {...context} />}
        {activeTab === 'about' && <About />}
      </main>

      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </Layout>
  );
}

function sortActivities(items) {
  return [...items].sort((a, b) => new Date(b.logged_at) - new Date(a.logged_at));
}

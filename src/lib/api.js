import { makeSeedActivities } from './seed';

const STORAGE_KEY = 'carbonlens.activities';

function hasNetlifyRuntime() {
  return typeof window !== 'undefined' && window.location.hostname !== 'localhost';
}

function readLocal() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (existing) return JSON.parse(existing);
  const seeded = makeSeedActivities();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function writeLocal(activities) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
}

export async function fetchActivities() {
  if (hasNetlifyRuntime()) {
    try {
      const response = await fetch('/.netlify/functions/activities');
      if (response.ok) return await response.json();
    } catch {
      // Fall through to demo storage when functions are unavailable.
    }
  }

  return readLocal();
}

export async function saveActivity(activity) {
  const payload = {
    ...activity,
    logged_at: new Date().toISOString()
  };

  if (hasNetlifyRuntime()) {
    try {
      const response = await fetch('/.netlify/functions/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) return await response.json();
    } catch {
      // Fall through to local demo mode.
    }
  }

  const activities = readLocal();
  const saved = { ...payload, id: crypto.randomUUID() };
  writeLocal([saved, ...activities]);
  return saved;
}

export async function deleteActivity(id) {
  if (hasNetlifyRuntime()) {
    try {
      const response = await fetch(`/.netlify/functions/activities?id=${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      if (response.ok) return true;
    } catch {
      // Fall through to local demo mode.
    }
  }

  writeLocal(readLocal().filter((item) => String(item.id) !== String(id)));
  return true;
}

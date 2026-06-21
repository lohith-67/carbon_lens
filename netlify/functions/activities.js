import { createClient } from '@supabase/supabase-js';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS'
};

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return response(204, null);
  }

  const supabase = getSupabase();
  if (!supabase) {
    return response(500, { error: 'Missing SUPABASE_URL or SUPABASE_ANON_KEY' });
  }

  try {
    if (event.httpMethod === 'GET') return await listActivities(supabase);
    if (event.httpMethod === 'POST') return await createActivity(supabase, event.body);
    if (event.httpMethod === 'DELETE') return await removeActivity(supabase, event.queryStringParameters?.id);
    return response(405, { error: 'Method not allowed' });
  } catch (error) {
    return response(500, { error: error.message });
  }
}

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

async function listActivities(supabase) {
  const { count, error: countError } = await supabase.from('activities').select('*', { count: 'exact', head: true });
  if (countError) throw countError;

  if (count === 0) {
    const { error: seedError } = await supabase.from('activities').insert(makeSeedActivities());
    if (seedError) throw seedError;
  }

  const { data, error } = await supabase.from('activities').select('*').order('logged_at', { ascending: false });
  if (error) throw error;
  return response(200, data);
}

async function createActivity(supabase, body) {
  const payload = JSON.parse(body || '{}');
  const allowed = {
    logged_at: payload.logged_at || new Date().toISOString(),
    category: payload.category,
    sub_type: payload.sub_type,
    quantity: payload.quantity,
    unit: payload.unit,
    co2_kg: payload.co2_kg,
    notes: payload.notes || ''
  };

  const { data, error } = await supabase.from('activities').insert(allowed).select().single();
  if (error) throw error;
  return response(201, data);
}

async function removeActivity(supabase, id) {
  if (!id) return response(400, { error: 'Missing id' });
  const { error } = await supabase.from('activities').delete().eq('id', id);
  if (error) throw error;
  return response(200, { ok: true });
}

function response(statusCode, body) {
  return {
    statusCode,
    headers,
    body: body === null ? '' : JSON.stringify(body)
  };
}

function makeSeedActivities() {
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
    ['food', 'Vegan meal', 2, 'meals', 0.8]
  ];

  return templates.map((item, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (index % 14));
    date.setHours(8 + (index % 10), (index * 11) % 60, 0, 0);
    return {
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

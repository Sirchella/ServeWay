import axios from 'axios';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = (): boolean => Boolean(SUPABASE_URL && SUPABASE_KEY);

const headers = () => ({
  apikey: SUPABASE_KEY,
  ...(SUPABASE_KEY.startsWith('eyJ') ? { Authorization: `Bearer ${SUPABASE_KEY}` } : {}),
  'Content-Type': 'application/json',
});

export async function sbSelect<T>(table: string, query = ''): Promise<T[]> {
  const url = `${SUPABASE_URL}/rest/v1/${table}${query ? `?${query}` : ''}`;
  const res = await axios.get<T[]>(url, { headers: headers(), timeout: 4000 });
  return Array.isArray(res.data) ? res.data : [];
}

export async function sbUpsert(table: string, row: Record<string, unknown>, onConflict?: string): Promise<void> {
  const url = `${SUPABASE_URL}/rest/v1/${table}${onConflict ? `?on_conflict=${onConflict}` : ''}`;
  await axios.post(url, row, {
    headers: {
      ...headers(),
      Prefer: 'resolution=merge-duplicates,return=minimal',
    },
    timeout: 4000,
  });
}

export async function sbInsert(table: string, row: Record<string, unknown>): Promise<void> {
  const url = `${SUPABASE_URL}/rest/v1/${table}`;
  await axios.post(url, row, {
    headers: { ...headers(), Prefer: 'return=minimal' },
    timeout: 4000,
  });
}

export async function sbPatch(table: string, matchQuery: string, patch: Record<string, unknown>): Promise<void> {
  const url = `${SUPABASE_URL}/rest/v1/${table}?${matchQuery}`;
  await axios.patch(url, patch, {
    headers: { ...headers(), Prefer: 'return=minimal' },
    timeout: 4000,
  });
}

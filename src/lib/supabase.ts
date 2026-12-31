import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { SupabaseCredentials } from '../types/game';

const STORAGE_KEY = 'dossie_oculto_supabase_creds_v1';

let cachedClient: SupabaseClient | null = null;
let cachedSignature = '';

export function getSavedSupabaseCredentials(): SupabaseCredentials | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SupabaseCredentials>;
      if (parsed.url && parsed.publishableKey) {
        return {
          url: parsed.url.trim().replace(/\/+$/, ''),
          publishableKey: parsed.publishableKey.trim(),
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }

  const envUrl =
    (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
    'https://kmjglngjisdwesziozyh.supabase.co';
  const envKey =
    (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
    (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
    'sb_publishable_5uvWg0noPkqItVJSwHD4PQ_q_Po-yb3';

  if (envUrl && envKey) {
    return {
      url: envUrl.trim().replace(/\/+$/, ''),
      publishableKey: envKey.trim(),
    };
  }

  return null;
}

export function saveSupabaseCredentials(creds: SupabaseCredentials | null): void {
  if (!creds || !creds.url.trim() || !creds.publishableKey.trim()) {
    localStorage.removeItem(STORAGE_KEY);
    cachedClient = null;
    cachedSignature = '';
    return;
  }

  const normalized: SupabaseCredentials = {
    url: creds.url.trim().replace(/\/+$/, ''),
    publishableKey: creds.publishableKey.trim(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  cachedClient = null;
  cachedSignature = '';
}

export function getSupabaseClient(): SupabaseClient | null {
  const creds = getSavedSupabaseCredentials();
  if (!creds) return null;

  const signature = `${creds.url}::${creds.publishableKey}`;
  if (cachedClient && cachedSignature === signature) {
    return cachedClient;
  }

  cachedClient = createClient(creds.url, creds.publishableKey, {
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  });
  cachedSignature = signature;
  return cachedClient;
}

import { createClient } from '@supabase/supabase-js';

// User provided credentials
const FALLBACK_URL = 'https://chkzvapaudbmvyvrlptd.supabase.co';
const FALLBACK_KEY = 'sb_publishable_FB37jCkDQ77cRBgk18hSzA_hO1F3ags';

// Clean the URL if it contains /rest/v1/
const rawUrl = (import.meta as any).env?.VITE_SUPABASE_URL || FALLBACK_URL;
const supabaseUrl = rawUrl.endsWith('/rest/v1/') ? rawUrl.replace('/rest/v1/', '') : rawUrl;
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || FALLBACK_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

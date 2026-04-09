import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabasePublicKey) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY');
}

/** Public client — for client-side usage */
export const supabase = createClient(supabaseUrl, supabasePublicKey);

/** Server client — uses secret key to bypass RLS. Only use in API routes / server components. */
export const supabaseAdmin = createClient(
  supabaseUrl,
  supabaseSecretKey || supabasePublicKey,
  { auth: { persistSession: false } }
);

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://zwcvbbetkufhxllfggzj.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3Y3ZiYmV0a3VmaHhsbGZnZ3pqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU1MDU1ODQsImV4cCI6MjEwMTA4MTU4NH0.vplIJ1xucWMdEQe8tmCwc0keYtXd-i8ad_lXM0FhSAc';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3Y3ZiYmV0a3VmaHhsbGZnZ3pqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NTUwNTU4NCwiZXhwIjoyMTAxMDgxNTg0fQ._qCdcURxTPIBdoYMh6OMUAKK2-fcsH2ru4mBKomxmmY';

// Public Supabase client for storefront & guest actions
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin Supabase client for server-side CRUD and privileged database operations
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

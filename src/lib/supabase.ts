import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://vlabmmywkwfuwakplctj.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZsYWJtbXl3a3dmdXdha3BsY3RqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3NDk5MjIsImV4cCI6MjEwMTMyNTkyMn0.r85_FHBLJ-xM7lRtNvLXvynD_sLqJCLpA_JQIBJsSnU';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZsYWJtbXl3a3dmdXdha3BsY3RqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NTc0OTkyMiwiZXhwIjoyMTAxMzI1OTIyfQ.UOZfQuqwX7V5jY4B3-z0p4XNBMMpLKqedUrsCDAfHsI';

// Public Supabase client for storefront & guest actions
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin Supabase client for server-side CRUD and privileged database operations
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

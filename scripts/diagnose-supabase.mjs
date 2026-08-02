import { createClient } from '@supabase/supabase-js';
import pkg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://zwcvbbetkufhxllfggzj.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.zwcvbbetkufhxllfggzj:c3Qii%24AgQ8SU6xB@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres';

console.log('--- SUPABASE DIAGNOSTIC TEST ---');
console.log('Supabase URL:', supabaseUrl);
console.log('Anon Key Present:', Boolean(supabaseAnonKey));
console.log('Service Key Present:', Boolean(supabaseServiceKey));

const { Client } = pkg;

async function testAllConnections() {
  // 1. Direct PG Test
  console.log('\n[1/3] Testing Direct PostgreSQL Connection...');
  const pgClient = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  try {
    await pgClient.connect();
    const booksRes = await pgClient.query('SELECT count(*) FROM public.books;');
    const prodsRes = await pgClient.query('SELECT count(*) FROM public.products;');
    console.log('✅ Direct PG Connection OK! Total Books:', booksRes.rows[0].count, '| Total Products:', prodsRes.rows[0].count);
  } catch (e) {
    console.error('❌ Direct PG Connection Failed:', e.message);
  } finally {
    await pgClient.end();
  }

  // 2. Supabase Anon Client Test
  console.log('\n[2/3] Testing Supabase Anon REST API Client...');
  const anonClient = createClient(supabaseUrl, supabaseAnonKey);
  const { data: anonBooks, error: anonErr } = await anonClient.from('books').select('*');
  if (anonErr) {
    console.error('❌ Anon Client Error:', anonErr.message);
  } else {
    console.log('✅ Anon Client OK! Fetched Books:', anonBooks ? anonBooks.length : 0);
  }

  // 3. Supabase Service Role Client Test
  console.log('\n[3/3] Testing Supabase Service Role Client...');
  const adminClient = createClient(supabaseUrl, supabaseServiceKey || supabaseAnonKey);
  const { data: adminBooks, error: adminErr } = await adminClient.from('books').select('*');
  if (adminErr) {
    console.error('❌ Service Role Client Error:', adminErr.message);
  } else {
    console.log('✅ Service Role Client OK! Fetched Books:', adminBooks ? adminBooks.length : 0);
  }
}

testAllConnections();

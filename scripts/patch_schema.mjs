import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL;
const { Client } = pg;

async function patchSchema() {
  console.log('⚡ Patching Supabase database schema for missing columns...');
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    await client.query(`
      ALTER TABLE public.products ADD COLUMN IF NOT EXISTS category_slug TEXT;
      ALTER TABLE public.contact_submissions ADD COLUMN IF NOT EXISTS subject TEXT;
      ALTER TABLE public.contact_submissions ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'unread';
    `);
    console.log('✅ Schema patched successfully!');
  } catch (e) {
    console.error('❌ Schema patch error:', e.message);
  } finally {
    await client.end();
  }
}

patchSchema();

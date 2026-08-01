import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.zwcvbbetkufhxllfggzj:c3Qii%24AgQ8SU6xB@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres';

const { Client } = pg;

async function runFixAllSchemas() {
  console.log('⚡ Repairing All Supabase Database Schemas & Cache...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('✅ Connected to Supabase DB pooler!');

    // 1. Repair appointments table schema
    await client.query(`
      ALTER TABLE public.appointments 
      ADD COLUMN IF NOT EXISTS appointment_number TEXT,
      ADD COLUMN IF NOT EXISTS age INT DEFAULT 35,
      ADD COLUMN IF NOT EXISTS city TEXT DEFAULT 'Dunyapur',
      ADD COLUMN IF NOT EXISTS preferred_date TEXT,
      ADD COLUMN IF NOT EXISTS mode TEXT DEFAULT 'In-Person Dunyapur Clinic',
      ADD COLUMN IF NOT EXISTS main_concern TEXT,
      ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';
    `);

    // 2. Repair contact_submissions table schema
    await client.query(`
      ALTER TABLE public.contact_submissions 
      ADD COLUMN IF NOT EXISTS subject TEXT DEFAULT 'General Question',
      ADD COLUMN IF NOT EXISTS phone TEXT,
      ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'unread';
    `);

    // 3. Repair products table schema
    await client.query(`
      ALTER TABLE public.products 
      ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS category_slug TEXT DEFAULT 'general-wellness',
      ADD COLUMN IF NOT EXISTS gallery_urls TEXT[] DEFAULT '{}';
    `);

    // 4. Repair books table schema
    await client.query(`
      ALTER TABLE public.books 
      ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES public.book_categories(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS category_slug TEXT DEFAULT 'classical-pharmacopoeia',
      ADD COLUMN IF NOT EXISTS gallery_urls TEXT[] DEFAULT '{}',
      ADD COLUMN IF NOT EXISTS author_en TEXT DEFAULT 'Hakeem Nadir Habib',
      ADD COLUMN IF NOT EXISTS author_ur TEXT DEFAULT 'حکیم نادر حبیب';
    `);

    // 5. Reload PostgREST schema cache
    await client.query(`NOTIFY pgrst, 'reload schema';`);

    console.log('✅ All Database Schemas Repaired and PostgREST Schema Cache Reloaded!');
  } catch (err) {
    console.error('❌ Schema repair error:', err);
  } finally {
    await client.end();
  }
}

runFixAllSchemas();

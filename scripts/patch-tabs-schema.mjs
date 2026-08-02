import pkg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.zwcvbbetkufhxllfggzj:c3Qii%24AgQ8SU6xB@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres';

const { Client } = pkg;

async function main() {
  console.log('Connecting to PostgreSQL database to add multi-tab columns to products and books...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // 1. Add product tab columns to public.products
    await client.query(`
      ALTER TABLE public.products 
      ADD COLUMN IF NOT EXISTS benefits_en TEXT,
      ADD COLUMN IF NOT EXISTS benefits_ur TEXT,
      ADD COLUMN IF NOT EXISTS usage_en TEXT,
      ADD COLUMN IF NOT EXISTS usage_ur TEXT,
      ADD COLUMN IF NOT EXISTS precautions_en TEXT,
      ADD COLUMN IF NOT EXISTS precautions_ur TEXT;
    `);

    // 2. Add book tab columns to public.books
    await client.query(`
      ALTER TABLE public.books 
      ADD COLUMN IF NOT EXISTS highlights_en TEXT,
      ADD COLUMN IF NOT EXISTS highlights_ur TEXT,
      ADD COLUMN IF NOT EXISTS delivery_notes_en TEXT,
      ADD COLUMN IF NOT EXISTS delivery_notes_ur TEXT;
    `);

    // 3. Reload PostgREST schema cache
    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ Multi-tab columns added to public.products and public.books successfully!');
  } catch (err) {
    console.error('❌ Error patching tabs schema:', err);
  } finally {
    await client.end();
  }
}

main();

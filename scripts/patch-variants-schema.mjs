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
  console.log('Connecting to PostgreSQL database to add variants column to public.products...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // 1. Add variants JSONB column to public.products if it doesn't exist
    await client.query(`
      ALTER TABLE public.products 
      ADD COLUMN IF NOT EXISTS variants JSONB DEFAULT '[]'::jsonb;
    `);

    // 2. Reload PostgREST schema cache
    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ variants JSONB column added to public.products successfully!');
  } catch (err) {
    console.error('❌ Error patching variants schema:', err);
  } finally {
    await client.end();
  }
}

main();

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
  console.log('Connecting to PostgreSQL database to patch public.videos columns...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // 1. Add missing columns and drop strict NOT NULL constraints
    await client.query(`
      ALTER TABLE public.videos 
      ADD COLUMN IF NOT EXISTS video_id TEXT,
      ADD COLUMN IF NOT EXISTS video_url TEXT,
      ADD COLUMN IF NOT EXISTS description_en TEXT,
      ADD COLUMN IF NOT EXISTS description_ur TEXT;

      ALTER TABLE public.videos ALTER COLUMN title_en DROP NOT NULL;
      ALTER TABLE public.videos ALTER COLUMN title_ur DROP NOT NULL;
      ALTER TABLE public.videos ALTER COLUMN embed_url DROP NOT NULL;
    `);

    // 2. Reload PostgREST schema cache
    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ public.videos table schema patched and aligned successfully!');
  } catch (err) {
    console.error('❌ Error patching videos table:', err);
  } finally {
    await client.end();
  }
}

main();

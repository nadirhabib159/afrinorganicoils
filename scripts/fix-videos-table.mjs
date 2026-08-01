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
  console.log('Connecting to PostgreSQL database to patch public.videos table...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // Drop strict NOT NULL constraints on videos columns
    await client.query(`
      ALTER TABLE public.videos ALTER COLUMN title_en DROP NOT NULL;
      ALTER TABLE public.videos ALTER COLUMN title_ur DROP NOT NULL;
      ALTER TABLE public.videos ALTER COLUMN video_id DROP NOT NULL;
    `);

    // Reload PostgREST schema cache
    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ public.videos table schema patched successfully!');
  } catch (err) {
    console.error('❌ Error patching videos table:', err);
  } finally {
    await client.end();
  }
}

main();

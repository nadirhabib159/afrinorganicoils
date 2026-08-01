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
  console.log('Connecting to PostgreSQL database to patch schemas...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // 1. Fix preferred_time column default value in appointments
    console.log('1. Patching appointments table preferred_time column...');
    await client.query(`
      ALTER TABLE public.appointments 
      ALTER COLUMN preferred_time SET DEFAULT '10:00 AM';

      ALTER TABLE public.appointments 
      ALTER COLUMN preferred_time DROP NOT NULL;
    `);

    // 2. Create public.blogs table if missing
    console.log('2. Ensuring public.blogs table exists...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.blogs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title_en TEXT NOT NULL,
        title_ur TEXT NOT NULL,
        slug_en TEXT,
        slug_ur TEXT,
        excerpt_en TEXT,
        excerpt_ur TEXT,
        content_en TEXT,
        content_ur TEXT,
        image_url TEXT,
        gallery_urls TEXT[],
        author TEXT DEFAULT 'Hakeem Nadir Habib',
        category TEXT DEFAULT 'Unani Herbal Medicine',
        published_at TIMESTAMPTZ DEFAULT NOW(),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // 3. Create public.videos table if missing
    console.log('3. Ensuring public.videos table exists...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.videos (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title_en TEXT NOT NULL,
        title_ur TEXT NOT NULL,
        video_id TEXT NOT NULL,
        video_url TEXT,
        description_en TEXT,
        description_ur TEXT,
        category TEXT DEFAULT 'Unani Video Lectures',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // 4. Reload PostgREST schema cache
    console.log('4. Signaling PostgREST to reload schema cache...');
    await client.query("NOTIFY pgrst, 'reload schema';");

    console.log('✅ Database schema patch completed successfully!');
  } catch (err) {
    console.error('❌ Error patching database schema:', err);
  } finally {
    await client.end();
  }
}

main();

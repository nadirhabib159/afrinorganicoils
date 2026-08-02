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
  console.log('Fixing Row Level Security (RLS) policies across all Supabase tables...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // Enable public select permissions or disable RLS for public read tables
    const tables = ['books', 'products', 'categories', 'delivery_locations', 'blogs', 'videos'];

    for (const table of tables) {
      // Disable RLS or create permissive select policy for anon client
      await client.query(`ALTER TABLE public.${table} DISABLE ROW LEVEL SECURITY;`);
      await client.query(`GRANT ALL ON TABLE public.${table} TO anon, authenticated, service_role;`);
    }

    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ RLS permissions granted for all public tables (books, products, categories, locations)!');
  } catch (err) {
    console.error('❌ Error fixing RLS policies:', err);
  } finally {
    await client.end();
  }
}

main();

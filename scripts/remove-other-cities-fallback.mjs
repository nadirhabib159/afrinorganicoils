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
  console.log('Deleting "Other Pakistan Cities (Flat Nationwide Rate)" from public.delivery_locations...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    await client.query(`
      DELETE FROM public.delivery_locations 
      WHERE city_name_en LIKE '%Other Pakistan Cities%';
    `);
    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ Removed "Other Pakistan Cities" fallback from database!');
  } catch (err) {
    console.error('❌ Error removing fallback city:', err);
  } finally {
    await client.end();
  }
}

main();

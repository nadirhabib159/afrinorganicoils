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
  console.log('Cleaning old English description defaults in public.books...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    await client.query(`
      UPDATE public.books 
      SET 
        description_en = NULL,
        description_ur = NULL,
        highlights_en = NULL,
        highlights_ur = NULL,
        delivery_notes_en = NULL,
        delivery_notes_ur = NULL;
    `);

    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ Cleared all default descriptions in public.books!');
    
    const check = await client.query('SELECT id, title_en, description_en, description_ur FROM public.books;');
    console.log('Current Rows in public.books:');
    console.log(JSON.stringify(check.rows, null, 2));
  } catch (err) {
    console.error('Error cleaning book descriptions:', err);
  } finally {
    await client.end();
  }
}

main();

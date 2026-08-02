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
  console.log('Cleaning whitespace strings in public.books and public.products...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    await client.query(`
      UPDATE public.books 
      SET 
        description_en = CASE WHEN TRIM(description_en) = '' THEN NULL ELSE TRIM(description_en) END,
        description_ur = CASE WHEN TRIM(description_ur) = '' THEN NULL ELSE TRIM(description_ur) END,
        highlights_en = CASE WHEN TRIM(highlights_en) = '' THEN NULL ELSE TRIM(highlights_en) END,
        highlights_ur = CASE WHEN TRIM(highlights_ur) = '' THEN NULL ELSE TRIM(highlights_ur) END,
        delivery_notes_en = CASE WHEN TRIM(delivery_notes_en) = '' THEN NULL ELSE TRIM(delivery_notes_en) END,
        delivery_notes_ur = CASE WHEN TRIM(delivery_notes_ur) = '' THEN NULL ELSE TRIM(delivery_notes_ur) END;
    `);

    await client.query(`
      UPDATE public.products 
      SET 
        description_en = CASE WHEN TRIM(description_en) = '' THEN NULL ELSE TRIM(description_en) END,
        description_ur = CASE WHEN TRIM(description_ur) = '' THEN NULL ELSE TRIM(description_ur) END,
        short_description_en = CASE WHEN TRIM(short_description_en) = '' THEN NULL ELSE TRIM(short_description_en) END,
        short_description_ur = CASE WHEN TRIM(short_description_ur) = '' THEN NULL ELSE TRIM(short_description_ur) END,
        benefits_en = CASE WHEN TRIM(benefits_en) = '' THEN NULL ELSE TRIM(benefits_en) END,
        benefits_ur = CASE WHEN TRIM(benefits_ur) = '' THEN NULL ELSE TRIM(benefits_ur) END,
        usage_en = CASE WHEN TRIM(usage_en) = '' THEN NULL ELSE TRIM(usage_en) END,
        usage_ur = CASE WHEN TRIM(usage_ur) = '' THEN NULL ELSE TRIM(usage_ur) END;
    `);

    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ All whitespace strings cleaned from public.books and public.products!');
    
    const check = await client.query('SELECT id, title_en, description_ur, highlights_ur, delivery_notes_ur FROM public.books;');
    console.log('Cleaned Rows in public.books:');
    console.log(JSON.stringify(check.rows, null, 2));
  } catch (err) {
    console.error('Error cleaning whitespace strings:', err);
  } finally {
    await client.end();
  }
}

main();

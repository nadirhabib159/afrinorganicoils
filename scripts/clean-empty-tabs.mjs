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
  console.log('Cleaning fake seeded tab values from Supabase public.products and public.books...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // Clear fake seeded values if they match default seed strings
    await client.query(`
      UPDATE public.products 
      SET 
        benefits_ur = NULL,
        benefits_en = NULL,
        usage_ur = NULL,
        usage_en = NULL
      WHERE benefits_ur LIKE '%خالص یونانی نسخہ جات کے مطابق%' 
         OR benefits_en LIKE '%Promotes physical energy%';
    `);

    await client.query(`
      UPDATE public.books 
      SET 
        highlights_ur = NULL,
        highlights_en = NULL,
        delivery_notes_ur = NULL,
        delivery_notes_en = NULL
      WHERE highlights_ur LIKE '%حکیم محمد طاہر یاسین صاحب کے 40 سالہ%' 
         OR highlights_en LIKE '%Authentic Unani clinical literature%';
    `);

    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ Cleaned fake seeded text! Database rows now mirror exact Admin inputs.');
  } catch (err) {
    console.error('❌ Error cleaning empty tabs:', err);
  } finally {
    await client.end();
  }
}

main();

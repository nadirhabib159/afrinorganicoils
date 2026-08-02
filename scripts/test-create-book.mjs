import pkg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.zwcvbbetkufhxllfggzj:c3Qii%24AgQ8SU6xB@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres';

const { Client } = pkg;

async function main() {
  console.log('Testing book creation in PostgreSQL...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    const id = crypto.randomUUID();
    const title_en = 'Risala Mujarbat Qanoon Mufrad Azaa';
    const title_ur = 'رسالہ مجربات قانون مفرد اعضاء';
    const slug_en = 'risala-mujarbat-qanoon-mufrad-azaa';
    const slug_ur = 'رسالہ-مجربات-قانون-مفرد-اعضاء';
    const author_en = 'Hakeem Muhammad Tahir Yaseen';
    const author_ur = 'حکیم محمد طاہر یاسین';
    const price = 1200;
    const category_slug = 'classical-pharmacopoeia';
    const format = 'Hardcover Book';
    const image_url = 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80';
    const description_en = 'Classical Qanoon Mufrad Azaa pharmacopoeia and tested remedies.';
    const description_ur = 'قانون مفرد اعضاء کے مستند مجربات اور مجرب نسخہ جات کا مکمل مجموعہ۔';

    const insertRes = await client.query(`
      INSERT INTO public.books (
        id, title_en, title_ur, slug_en, slug_ur, author_en, author_ur, price, category_slug, format, image_url, description_en, description_ur, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW())
      RETURNING *;
    `, [id, title_en, title_ur, slug_en, slug_ur, author_en, author_ur, price, category_slug, format, image_url, description_en, description_ur]);

    console.log('✅ Test book created successfully:', insertRes.rows[0]);
  } catch (err) {
    console.error('❌ Error creating book:', err);
  } finally {
    await client.end();
  }
}

main();

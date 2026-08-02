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
  console.log('Connecting to PostgreSQL database to patch text, practitioners & year established...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // 1. Update Practitioners table with Hakeem Muhammad Tahir Yaseen & Hakeem Muhammad Arif
    await client.query(`
      DELETE FROM public.practitioners;

      INSERT INTO public.practitioners (
        id, name_en, name_ur, qualifications_en, qualifications_ur, bio_en, bio_ur, fee, availability_en, availability_ur, active, display_order, image_url
      ) VALUES
      (
        '11111111-1111-1111-1111-111111111111',
        'Hakeem Muhammad Tahir Yaseen',
        'حکیم محمد طاہر یاسین',
        'Master Practitioner of Qanoon Mufrad Azaa',
        'ماہر معالج قانون مفرد اعضاء',
        'Over 35 years of clinical excellence in Qanoon Mufrad Azaa organ-system prescriptions in Dunyapur (Contact: 0301-4185965).',
        'قانون مفرد اعضاء کے تحت 35 سالہ معالجاتی تجربہ، مصنف و مؤلف مجربات کتبِ طب دنیا پور (رابطہ: 0301-4185965)۔',
        1000,
        'Mon - Sat (10:00 AM - 6:00 PM)',
        'پیر تا ہفتہ (10:00 صبح تا 6:00 شام)',
        true,
        1,
        'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80'
      ),
      (
        '22222222-2222-2222-2222-222222222222',
        'Hakeem Muhammad Arif',
        'حکیم محمد عارف',
        'Senior Qanoon Mufrad Azaa Physician',
        'سینئر معالج قانون مفرد اعضاء (1957)',
        'Co-founder of Yaseen Dawa Khana Dunyapur, dedicated to 100% natural herbal Prescriptions.',
        'یٰسین دواخانہ دنیا پور کے بانی و معالج، 100% خالص مفرد اعضاء ادویات کے ضامن۔',
        1500,
        'Mon - Sat (10:00 AM - 6:00 PM)',
        'پیر تا ہفتہ (10:00 صبح تا 6:00 شام)',
        true,
        2,
        'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80'
      );
    `);

    // 2. Update text strings across tables
    await client.query(`
      UPDATE public.products SET name_en = REPLACE(name_en, 'Unani', 'Qanoon Mufrad Azaa') WHERE name_en LIKE '%Unani%';
      UPDATE public.products SET name_ur = REPLACE(name_ur, 'یونانی', 'قانون مفرد اعضاء') WHERE name_ur LIKE '%یونانی%';
      UPDATE public.products SET description_en = REPLACE(description_en, '1929', '1957') WHERE description_en LIKE '%1929%';
      UPDATE public.products SET description_ur = REPLACE(description_ur, '1929', '1957') WHERE description_ur LIKE '%1929%';

      UPDATE public.books SET description_en = REPLACE(description_en, 'Unani', 'Qanoon Mufrad Azaa') WHERE description_en LIKE '%Unani%';
      UPDATE public.books SET description_ur = REPLACE(description_ur, 'یونانی', 'قانون مفرد اعضاء') WHERE description_ur LIKE '%یونانی%';

      UPDATE public.blogs SET title_en = REPLACE(title_en, 'Unani', 'Qanoon Mufrad Azaa') WHERE title_en LIKE '%Unani%';
      UPDATE public.blogs SET title_ur = REPLACE(title_ur, 'یونانی', 'قانون مفرد اعضاء') WHERE title_ur LIKE '%یونانی%';

      UPDATE public.videos SET title_en = REPLACE(title_en, 'Unani', 'Qanoon Mufrad Azaa') WHERE title_en LIKE '%Unani%';
      UPDATE public.videos SET title_ur = REPLACE(title_ur, 'یونانی', 'قانون مفرد اعضاء') WHERE title_ur LIKE '%یونانی%';
      UPDATE public.videos SET category = 'Qanoon Mufrad Azaa Lectures' WHERE category LIKE '%Unani%';
    `);

    // 3. Reload PostgREST schema cache
    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ Supabase database patched successfully!');
  } catch (err) {
    console.error('❌ Error patching database:', err);
  } finally {
    await client.end();
  }
}

main();

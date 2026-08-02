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
  console.log('Seeding initial classical books into public.books...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    const books = [
      {
        id: crypto.randomUUID(),
        title_en: 'Risala Mujarbat Qanoon Mufrad Azaa',
        title_ur: 'رسالہ مجربات قانون مفرد اعضاء',
        slug_en: 'risala-mujarbat-qanoon-mufrad-azaa',
        slug_ur: 'رسالہ-مجربات-قانون-مفرد-اعضاء',
        author_en: 'Hakeem Muhammad Tahir Yaseen',
        author_ur: 'حکیم محمد طاہر یاسین',
        price: 1200,
        category_slug: 'classical-pharmacopoeia',
        format: 'Hardcover Book',
        image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
        description_en: 'Classical Qanoon Mufrad Azaa organ-system pharmacopoeia and tested medical recipes.',
        description_ur: 'قانون مفرد اعضاء کے مستند مجربات اور مجرب نسخہ جات کا مکمل مجموعہ۔'
      },
      {
        id: crypto.randomUUID(),
        title_en: 'Biaz-e-Sulemani Pharmacopoeia',
        title_ur: 'بیاضِ سلیمانی مجرباتِ طب',
        slug_en: 'biaz-e-sulemani-pharmacopoeia',
        slug_ur: 'بیاض-سلیمانی-مجربات-طب',
        author_en: 'Hakeem Muhammad Arif',
        author_ur: 'حکیم محمد عارف',
        price: 1500,
        category_slug: 'medical-compendium',
        format: 'Hardcover Book',
        image_url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
        description_en: 'Master compendium of tested herbal prescriptions and organ diagnosis.',
        description_ur: 'طبِ مفرد اعضاء کے رہنما اصول اور آزمودہ نسخہ جات کی جامع بیاض۔'
      },
      {
        id: crypto.randomUUID(),
        title_en: 'Qarabadin-e-Yaseeni',
        title_ur: 'قرابادین یٰسینی',
        slug_en: 'qarabadin-e-yaseeni',
        slug_ur: 'قرابادین-یٰسینی',
        author_en: 'Hakeem Muhammad Tahir Yaseen',
        author_ur: 'حکیم محمد طاہر یاسین',
        price: 1800,
        category_slug: 'classical-pharmacopoeia',
        format: 'Hardcover Book',
        image_url: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80',
        description_en: 'Standard formulary guide for preparing syrups, majun, and khameera.',
        description_ur: 'شربت جات، معجونات اور خمیرہ جات کی تیاری کی مستند قرابادین۔'
      }
    ];

    for (const b of books) {
      await client.query(`
        INSERT INTO public.books (
          id, title_en, title_ur, slug_en, slug_ur, author_en, author_ur, price, category_slug, format, image_url, description_en, description_ur, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW())
        ON CONFLICT (slug_en) DO NOTHING;
      `, [b.id, b.title_en, b.title_ur, b.slug_en, b.slug_ur, b.author_en, b.author_ur, b.price, b.category_slug, b.format, b.image_url, b.description_en, b.description_ur]);
    }

    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ Initial books seeded successfully into Supabase!');
  } catch (err) {
    console.error('❌ Error seeding books:', err);
  } finally {
    await client.end();
  }
}

main();

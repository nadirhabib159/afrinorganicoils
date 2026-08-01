import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.zwcvbbetkufhxllfggzj:c3Qii%24AgQ8SU6xB@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres';

const { Client } = pg;

async function runSchemaV2Updates() {
  console.log('⚡ Updating Supabase Database Schemas V2...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();

    // 1. Separate Book Categories Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.book_categories (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name_en TEXT NOT NULL,
        name_ur TEXT NOT NULL,
        slug_en TEXT UNIQUE NOT NULL,
        slug_ur TEXT UNIQUE NOT NULL,
        display_order INT DEFAULT 1,
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      INSERT INTO public.book_categories (name_en, name_ur, slug_en, slug_ur)
      VALUES 
        ('Classical Pharmacopoeia', 'بیاض و قرابادین', 'classical-pharmacopoeia', 'classical-pharmacopoeia-ur'),
        ('Unani Diagnosis Guides', 'تشخیص و علاج', 'unani-diagnosis', 'unani-diagnosis-ur'),
        ('Herbal Remedy Encyclopedias', 'مفردات و مرکبات', 'herbal-encyclopedias', 'herbal-encyclopedias-ur')
      ON CONFLICT (slug_en) DO NOTHING;
    `);

    // 2. Add Category Fields to Products and Books if missing
    await client.query(`
      ALTER TABLE public.products 
      ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS category_slug TEXT DEFAULT 'general-wellness';

      ALTER TABLE public.books 
      ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES public.book_categories(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS category_slug TEXT DEFAULT 'classical-pharmacopoeia';
    `);

    console.log('✅ Schema V2 Updates Applied Successfully!');
  } catch (err) {
    console.error('❌ Schema V2 update error:', err);
  } finally {
    await client.end();
  }
}

runSchemaV2Updates();

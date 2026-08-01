import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.zwcvbbetkufhxllfggzj:c3Qii%24AgQ8SU6xB@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres';

const { Client } = pg;

async function runSchemaUpdates() {
  console.log('⚡ Updating Supabase Database Schemas...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('✅ Connected to Supabase DB successfully!');

    // 1. Company Invoice Settings
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.admin_settings (
        key TEXT PRIMARY KEY,
        value JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      INSERT INTO public.admin_settings (key, value)
      VALUES (
        'company_invoice_details',
        '{"company_name": "Yaseen Dawa Khana Dunyapur", "company_address": "Main Bazar, Dunyapur, District Lodhran, Punjab", "company_phone": "+92 300 1234567", "invoice_footer_notes": "Thank you for choosing Yaseen Dawa Khana Dunyapur. Pure Unani Herbal Medicine Since 1929."}'::jsonb
      )
      ON CONFLICT (key) DO NOTHING;
    `);

    // 2. Books Catalogue & Book Orders
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.books (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title_en TEXT NOT NULL,
        title_ur TEXT NOT NULL,
        slug_en TEXT UNIQUE NOT NULL,
        slug_ur TEXT UNIQUE NOT NULL,
        author_en TEXT DEFAULT 'Hakeem Nadir Habib',
        author_ur TEXT DEFAULT 'حکیم نادر حبیب',
        price NUMERIC(10,2) DEFAULT 1500.00,
        image_url TEXT,
        format TEXT DEFAULT 'Physical Book', -- Physical Book, Digital PDF
        description_en TEXT,
        description_ur TEXT,
        download_url TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.book_orders (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        order_number TEXT UNIQUE NOT NULL,
        book_id UUID REFERENCES public.books(id) ON DELETE SET NULL,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        shipping_address TEXT NOT NULL,
        amount NUMERIC(10,2) NOT NULL,
        status TEXT DEFAULT 'pending',
        payment_status TEXT DEFAULT 'pending',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // 3. Videos & Blogs
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.videos (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title_en TEXT NOT NULL,
        title_ur TEXT NOT NULL,
        embed_url TEXT NOT NULL,
        category TEXT DEFAULT 'Unani Remedies',
        display_order INT DEFAULT 0,
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.blog_posts (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title_en TEXT NOT NULL,
        title_ur TEXT NOT NULL,
        slug_en TEXT UNIQUE NOT NULL,
        slug_ur TEXT UNIQUE NOT NULL,
        excerpt_en TEXT,
        excerpt_ur TEXT,
        content_en TEXT,
        content_ur TEXT,
        image_url TEXT,
        author TEXT DEFAULT 'Hakeem Nadir Habib',
        category TEXT DEFAULT 'Unani Health',
        published_at TIMESTAMPTZ DEFAULT NOW(),
        status TEXT DEFAULT 'published',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // 4. Analytics & Event Logs
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.analytics_events (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        event_type TEXT NOT NULL, -- page_view, add_to_cart, search, order_placed
        path TEXT,
        search_query TEXT,
        metadata JSONB DEFAULT '{}'::jsonb,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // Seed Books if empty
    await client.query(`
      INSERT INTO public.books (title_en, title_ur, slug_en, slug_ur, price, image_url, description_en, description_ur)
      VALUES (
        'Biaz-e-Sulemani (Master Herbal Guide)',
        'بیاضِ سلیمانی (جلد اول و دوم)',
        'biaz-e-sulemani-master-guide',
        'biaz-e-sulemani-ur',
        2200.00,
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
        'Comprehensive 2-Volume Unani Pharmacopoeia and Treatment Encyclopedia.',
        'طبِ یونانی اور مجرباتِ سلیمانی کا جامع 2-جلدی انسائیکلوپیڈیا۔'
      )
      ON CONFLICT (slug_en) DO NOTHING;
    `);

    // Seed Videos if empty
    await client.query(`
      INSERT INTO public.videos (title_en, title_ur, embed_url, category)
      VALUES (
        'Benefits of Pure Sidr Honey - Hakeem Nadir Habib',
        'خالص بیری کا شہد پہچاننے کی آسان ترکیب - حکیم نادر حبیب',
        'https://www.youtube.com/embed/dQw4w9WgXcQ',
        'Unani Remedies'
      )
      ON CONFLICT DO NOTHING;
    `);

    console.log('✅ All Schema Updates Applied Successfully!');
  } catch (err) {
    console.error('❌ Schema update error:', err);
  } finally {
    await client.end();
  }
}

runSchemaUpdates();

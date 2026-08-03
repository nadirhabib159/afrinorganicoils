import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:c3Qii%24AgQ8SU6xB@db.vlabmmywkwfuwakplctj.supabase.co:5432/postgres';

const { Client } = pg;

async function runMigration() {
  console.log('⚡ Connecting to Supabase PostgreSQL Database...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('✅ Connected to Supabase DB successfully!');

    // 1. Extensions
    await client.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
      CREATE EXTENSION IF NOT EXISTS "pg_trgm";
    `);

    console.log('📦 Creating Core Schemas & Tables...');

    // 2. Profiles, Roles & Auth Bridge
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.profiles (
        id UUID PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        full_name TEXT,
        phone TEXT,
        preferred_locale TEXT DEFAULT 'ur',
        avatar_url TEXT,
        status TEXT DEFAULT 'active',
        force_password_change BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.roles (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name TEXT UNIQUE NOT NULL,
        description TEXT,
        is_system BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.permissions (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        resource TEXT NOT NULL,
        action TEXT NOT NULL,
        description TEXT,
        UNIQUE(resource, action)
      );

      CREATE TABLE IF NOT EXISTS public.user_roles (
        user_id UUID NOT NULL,
        role_id UUID NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        PRIMARY KEY (user_id, role_id)
      );

      CREATE TABLE IF NOT EXISTS public.role_permissions (
        role_id UUID NOT NULL,
        permission_id UUID NOT NULL,
        PRIMARY KEY (role_id, permission_id)
      );
    `);

    // 3. Categories & Taxonomy
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.categories (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        parent_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
        name_en TEXT NOT NULL,
        name_ur TEXT NOT NULL,
        slug_en TEXT UNIQUE NOT NULL,
        slug_ur TEXT UNIQUE NOT NULL,
        description_en TEXT,
        description_ur TEXT,
        image_url TEXT,
        icon TEXT,
        display_order INT DEFAULT 0,
        active BOOLEAN DEFAULT TRUE,
        product_count_display INT DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),
        deleted_at TIMESTAMPTZ
      );
    `);

    // 4. Products & Variants
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.products (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        sku TEXT UNIQUE NOT NULL,
        type TEXT DEFAULT 'simple', -- simple, variable, book, digital
        status TEXT DEFAULT 'published', -- published, draft, archived
        name_en TEXT NOT NULL,
        name_ur TEXT NOT NULL,
        slug_en TEXT UNIQUE NOT NULL,
        slug_ur TEXT UNIQUE NOT NULL,
        short_description_en TEXT,
        short_description_ur TEXT,
        description_en TEXT,
        description_ur TEXT,
        benefits_en TEXT,
        benefits_ur TEXT,
        usage_en TEXT,
        usage_ur TEXT,
        precautions_en TEXT,
        precautions_ur TEXT,
        ingredients_text_en TEXT,
        ingredients_text_ur TEXT,
        regular_price NUMERIC(10,2) NOT NULL,
        sale_price NUMERIC(10,2),
        currency TEXT DEFAULT 'PKR',
        stock_quantity INT DEFAULT 100,
        manage_stock BOOLEAN DEFAULT TRUE,
        stock_status TEXT DEFAULT 'instock',
        low_stock_threshold INT DEFAULT 5,
        weight NUMERIC(6,2),
        is_featured BOOLEAN DEFAULT FALSE,
        is_best_seller BOOLEAN DEFAULT FALSE,
        is_hot BOOLEAN DEFAULT FALSE,
        rating_avg NUMERIC(3,2) DEFAULT 5.0,
        rating_count INT DEFAULT 1,
        image_url TEXT,
        gallery_urls JSONB DEFAULT '[]'::jsonb,
        published_at TIMESTAMPTZ DEFAULT NOW(),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),
        deleted_at TIMESTAMPTZ
      );

      CREATE TABLE IF NOT EXISTS public.product_variants (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
        sku TEXT UNIQUE NOT NULL,
        title_en TEXT NOT NULL,
        title_ur TEXT NOT NULL,
        regular_price NUMERIC(10,2) NOT NULL,
        sale_price NUMERIC(10,2),
        stock_quantity INT DEFAULT 50,
        stock_status TEXT DEFAULT 'instock',
        image_url TEXT,
        attributes JSONB DEFAULT '{}'::jsonb,
        display_order INT DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.product_categories (
        product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
        category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE,
        is_primary BOOLEAN DEFAULT FALSE,
        PRIMARY KEY (product_id, category_id)
      );
    `);

    // 5. Customers & Addresses
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.customers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        auth_user_id UUID,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        full_name TEXT NOT NULL,
        locale TEXT DEFAULT 'ur',
        marketing_consent BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.addresses (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        customer_id UUID REFERENCES public.customers(id) ON DELETE CASCADE,
        type TEXT DEFAULT 'shipping',
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        country TEXT DEFAULT 'Pakistan',
        province TEXT NOT NULL,
        city TEXT NOT NULL,
        postal_code TEXT,
        address_line_1 TEXT NOT NULL,
        address_line_2 TEXT,
        is_default BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // 6. Orders & Order Items
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.orders (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        order_number TEXT UNIQUE NOT NULL,
        customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
        customer_email TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        locale TEXT DEFAULT 'ur',
        status TEXT DEFAULT 'pending', -- pending, confirmed, processing, packed, shipped, delivered, cancelled
        payment_status TEXT DEFAULT 'pending', -- unpaid, pending, paid, refunded, failed
        currency TEXT DEFAULT 'PKR',
        subtotal NUMERIC(10,2) NOT NULL,
        discount_total NUMERIC(10,2) DEFAULT 0,
        shipping_total NUMERIC(10,2) DEFAULT 250.00,
        tax_total NUMERIC(10,2) DEFAULT 0,
        grand_total NUMERIC(10,2) NOT NULL,
        coupon_code TEXT,
        shipping_method TEXT DEFAULT 'Standard Courier Delivery',
        payment_method TEXT DEFAULT 'cod', -- cod, bank_transfer, online
        shipping_address JSONB NOT NULL,
        billing_address JSONB,
        customer_note TEXT,
        admin_note TEXT,
        idempotency_key TEXT UNIQUE,
        placed_at TIMESTAMPTZ DEFAULT NOW(),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.order_items (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
        product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
        variant_id UUID REFERENCES public.product_variants(id) ON DELETE SET NULL,
        sku TEXT NOT NULL,
        name TEXT NOT NULL,
        variant_name TEXT,
        image_url TEXT,
        quantity INT NOT NULL,
        unit_price NUMERIC(10,2) NOT NULL,
        discount_amount NUMERIC(10,2) DEFAULT 0,
        line_total NUMERIC(10,2) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // 7. CMS Content: Banners, Practitioners, FAQs, Blogs, Books, Reviews
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.site_settings (
        key TEXT PRIMARY KEY,
        value JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.practitioners (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name_en TEXT NOT NULL,
        name_ur TEXT NOT NULL,
        qualifications_en TEXT,
        qualifications_ur TEXT,
        bio_en TEXT,
        bio_ur TEXT,
        image_url TEXT,
        fee NUMERIC(8,2) DEFAULT 1000.00,
        availability_en TEXT DEFAULT 'Mon - Sat (10:00 AM - 6:00 PM)',
        availability_ur TEXT DEFAULT 'پیر تا ہفتہ (10:00 صبح تا 6:00 شام)',
        display_order INT DEFAULT 0,
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.faqs (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        category TEXT DEFAULT 'general',
        question_en TEXT NOT NULL,
        question_ur TEXT NOT NULL,
        answer_en TEXT NOT NULL,
        answer_ur TEXT NOT NULL,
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
        author TEXT DEFAULT 'Hakeem Suleman',
        category TEXT DEFAULT 'Unani Medicine',
        published_at TIMESTAMPTZ DEFAULT NOW(),
        status TEXT DEFAULT 'published',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.books (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title_en TEXT NOT NULL,
        title_ur TEXT NOT NULL,
        slug_en TEXT UNIQUE NOT NULL,
        slug_ur TEXT UNIQUE NOT NULL,
        author_en TEXT DEFAULT 'Idara Sulemani',
        author_ur TEXT DEFAULT 'ادارہ سلیمانی',
        price NUMERIC(10,2) DEFAULT 500.00,
        image_url TEXT,
        format TEXT DEFAULT 'Physical Book', -- Physical Book, Digital PDF
        description_en TEXT,
        description_ur TEXT,
        download_url TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.product_reviews (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
        reviewer_name TEXT NOT NULL,
        reviewer_email TEXT NOT NULL,
        rating INT CHECK (rating >= 1 AND rating <= 5),
        title TEXT,
        content TEXT NOT NULL,
        verified_purchase BOOLEAN DEFAULT TRUE,
        status TEXT DEFAULT 'approved',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.contact_submissions (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        department TEXT DEFAULT 'General Inquiry',
        message TEXT NOT NULL,
        status TEXT DEFAULT 'unread',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        email TEXT UNIQUE NOT NULL,
        status TEXT DEFAULT 'subscribed',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.appointments (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        appointment_number TEXT UNIQUE NOT NULL,
        practitioner_id UUID REFERENCES public.practitioners(id) ON DELETE SET NULL,
        patient_name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        mode TEXT DEFAULT 'whatsapp', -- whatsapp, phone, in_person
        preferred_date DATE NOT NULL,
        preferred_time TEXT NOT NULL,
        main_concern TEXT NOT NULL,
        fee NUMERIC(8,2) DEFAULT 1000.00,
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    console.log('🌱 Seeding Initial Data (Categories, Products, Practitioners, FAQs)...');

    // Seed Categories
    await client.query(`
      INSERT INTO public.categories (name_en, name_ur, slug_en, slug_ur, product_count_display, image_url)
      VALUES
        ('Men''s Health', 'مردانہ امراض', 'mens-health', 'mens-diseases', 105, 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80'),
        ('Women Health', 'خواتین کے امراض', 'women-health', 'gynecological-disorders', 33, 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80'),
        ('Children Health', 'بچوں کے امراض', 'children-health', 'children-diseases', 13, 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=400&q=80'),
        ('General Wellness', 'مقوی اعصاب و عمومی کمزوری', 'general-wellness', 'general-weakness', 42, 'https://images.unsplash.com/photo-1512290900676-26c2a4d4b53b?auto=format&fit=crop&w=400&q=80'),
        ('Heart Care', 'قلب و دورانِ خون', 'heart-diseases', 'heart-diseases-ur', 59, 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=400&q=80'),
        ('Stomach Disorders', 'معدہ و آنتوں کے امراض', 'stomach-disorders', 'stomach-disorders-ur', 57, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80'),
        ('Pure Honey', 'خالص شہد', 'pure-honey', 'pure-honey-ur', 5, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80'),
        ('Hikmat Books', 'حکمت و طب کی کتب', 'hikmat-books', 'hikmat-books-ur', 25, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80')
      ON CONFLICT (slug_en) DO NOTHING;
    `);

    // Seed Products
    await client.query(`
      INSERT INTO public.products (
        sku, name_en, name_ur, slug_en, slug_ur,
        short_description_en, short_description_ur,
        description_en, description_ur,
        benefits_en, benefits_ur, usage_en, usage_ur,
        regular_price, sale_price, stock_quantity, is_featured, is_best_seller, is_hot,
        image_url
      ) VALUES
      (
        'IS-MAJ-01',
        'Majun Shabab Awar Premium',
        'معجون شباب آور پریمیئم',
        'majun-shabab-awar-premium',
        'majun-shabab-awar-premium-ur',
        'Pure Unani formulation for vitality, energy, and physical strength.',
        'خالص یونانی نسخہ جو جسمانی توانائی، قوت اور شادابی بحال کرے۔',
        'Traditional Unani herbal tonic prepared with saffron, amber, and gold leaf extracts for restoration of energy.',
        'زعفران، عنبر اور ورقیات سے تیار کردہ کلاسیکی یونانی معجون جو قدرتی توانائی بحال کرتی ہے۔',
        'Boosts stamina, strengthens nervous system, restores physical vigor.',
        'اعصابی کمزوری دور کرتی ہے، جسمانی توانائی اور برداشت بڑھاتی ہے۔',
        'Take 5 grams twice daily with warm milk after meal.',
        'دن میں دو بار 5 گرام نیم گرم دودھ کے ساتھ استعمال کریں۔',
        2850.00, 2450.00, 150, TRUE, TRUE, TRUE,
        'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80'
      ),
      (
        'IS-HNY-01',
        'Sidr Honey Organic (Choti Makkhi)',
        'خالص سدر (بیری) کا شہد',
        'sidr-honey-organic',
        'sidr-honey-organic-ur',
        '100% Unadulterated Wild Sidr Berry Honey harvested from Karak mountains.',
        'کرک کے پہاڑوں سے حاصل کردہ 100% خالص اور قدرتی بیری کا شہد۔',
        'Rich in antioxidants and natural digestive enzymes. Known in Unani medicine as Shafa for multiple ailments.',
        'اینٹی آکسیڈنٹس اور قدرتی خامروں سے بھرپور۔ طبِ یونانی میں بہترین شفابخش جزو۔',
        'Improves digestion, boosts immunity, natural sore throat remedy.',
        'نظامِ ہضم بہتر بناتا ہے، قوتِ مدافعت بڑھاتا ہے اور گلے کی سوزش میں مفید ہے۔',
        'Take 1 tablespoon daily in warm water or milk in the morning.',
        'نہار منہ 1 چمچ نیم گرم پانی یا دودھ میں ملا کر پیئیں۔',
        3500.00, 2990.00, 80, TRUE, TRUE, FALSE,
        'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80'
      ),
      (
        'IS-STM-02',
        'Khamira Marwareed Khas',
        'خمیرہ مروارید خاص',
        'khamira-marwareed-khas',
        'khamira-marwareed-khas-ur',
        'Pearl formulation for heart, brain, and anxiety relief.',
        'مروارید (سچے موتی) سے تیار کردہ کلاسک مقویِ قلب و دماغ۔',
        'Special Unani tonic made with true pearls, silver leaf, and herbs to soothe heart palpitations and mental stress.',
        'سچے موتیوں اور وربِ نقرہ سے تیار کردہ خمیرہ جو دل کی دھڑکن اور اعصابی تناؤ کو سکون دیتا ہے۔',
        'Strengthens heart muscles, relieves anxiety and stress.',
        'دل کو طاقت دیتا ہے، گھبراہٹ اور بیٹی چین ختم کرتا ہے۔',
        '3 to 5 grams once daily in the morning.',
        'صبح نہار منہ 3 سے 5 گرام مکھن یا دودھ کے ساتھ۔',
        1850.00, 1600.00, 120, TRUE, FALSE, TRUE,
        'https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=600&q=80'
      ),
      (
        'IS-BOK-01',
        'Biaz-e-Sulemani (Master Herbal Guide)',
        'بیاضِ سلیمانی (جلد اول و دوم)',
        'biaz-e-sulemani-master-guide',
        'biaz-e-sulemani-ur',
        'Comprehensive 2-Volume Unani Pharmacopoeia and Treatment Encyclopedia.',
        'طبِ یونانی اور مجرباتِ سلیمانی کا جامع 2-جلدی انسائیکلوپیڈیا۔',
        'Written by Hakeem Suleman over 40 years of medical practice containing thousands of tested Unani prescriptions.',
        'حکیم سلیمانیؒ کا 40 سالہ طبی نچوڑ جس میں تمام امراض کے مجرب علاج درج ہیں۔',
        'Complete guide for practitioners and home health knowledge.',
        'اطباء کرام اور عام قارئین کے لیے بہترین اور جامع طبی رہنما۔',
        'Read relevant chapter based on ailment guidelines.',
        'مطلوبہ مرض کا باب مطالعہ کر کے علاج کی رہنمائی لیں۔',
        2200.00, 1800.00, 200, FALSE, TRUE, FALSE,
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80'
      )
      ON CONFLICT (sku) DO NOTHING;
    `);

    // Seed Practitioners
    await client.query(`
      INSERT INTO public.practitioners (name_en, name_ur, qualifications_en, qualifications_ur, bio_en, bio_ur, image_url, fee)
      VALUES
      (
        'Hakeem Nadir Habib Sulemani',
        'حکیم نادر حبیب سلیمانی',
        'BUMS (Gold Medalist), Senior Unani Physician',
        'بی یو ایم ایس (گولڈ میڈلسٹ)، سینئر معالج یونانی',
        'Over 25 years of clinical experience in herbal and Unani healing traditions in Dunyapur.',
        'دنیا پور میں 25 سال سے زائد عرصے سے طبِ یونانی کی خدمات سرانجام دے رہے ہیں۔',
        'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
        1000.00
      ),
      (
        'Hakeem Suleman Khan (Founder)',
        'حکیم سلیمان خان (بانی)',
        'Pioneer of Modern Unani Medicine (1929)',
        'بانی ادارہ سلیمانی (1929)',
        'Founder of Idara Sulemani, dedicated to pure and ethical herbal medicine across Pakistan.',
        'ادارہ سلیمانی کے بانی جنھوں نے 1929 میں خالص اور قدرتی یونانی علاج کی بنیاد رکھی۔',
        'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
        1500.00
      )
      ON CONFLICT DO NOTHING;
    `);

    // Seed FAQs
    await client.query(`
      INSERT INTO public.faqs (question_en, question_ur, answer_en, answer_ur, category)
      VALUES
      (
        'Are Idara Sulemani products 100% natural?',
        'کیا ادارہ سلیمانی کی ادویات 100% قدرتی ہیں؟',
        'Yes, all our medicines are prepared from 100% pure Unani herbs, natural minerals, and organic oils without synthetic chemicals.',
        'جی ہاں! ہماری تمام ادویات 100% خالص قدرتی جڑی بوٹیوں اور معدنیات سے یونانی طریقے سے تیار کی جاتی ہیں۔',
        'products'
      ),
      (
        'How long does delivery take across Pakistan?',
        'پاکستان بھر میں ڈلیوری میں کتنا وقت لگتا ہے؟',
        'Deliveries take 2 to 4 business days via TCS / Leopard Courier across all major cities in Pakistan.',
        'پاکستان کے تمام بڑے شہروں میں 2 سے 4 کاری دنوں کے اندر کورئیر سروس کے ذریعے پہنچائی جاتی ہیں۔',
        'shipping'
      ),
      (
        'Can I pay via Cash on Delivery?',
        'کیا کیش آن ڈلیوری کی سہولت موجود ہے؟',
        'Yes, Cash on Delivery (COD) is available nationwide for all order values.',
        'جی ہاں! پورے پاکستان میں کیش آن ڈلیوری (COD) کی سہولت موجود ہے۔',
        'payment'
      )
      ON CONFLICT DO NOTHING;
    `);

    console.log('✅ Database Initialization & Migration Completed Successfully!');
  } catch (err) {
    console.error('❌ Error during database migration:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

runMigration();

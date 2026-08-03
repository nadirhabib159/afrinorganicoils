import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const connectionString = process.env.DATABASE_URL;
const { Client } = pg;

async function seedAfrinData() {
  console.log('🌱 Connecting to Supabase DB for Afrin Organic Oils Seeding...');
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    console.log('✅ Connected!');

    // 1. Create extra tables if needed (distributors, site_settings, media_gallery)
    await client.query(`
      ALTER TABLE public.products ADD COLUMN IF NOT EXISTS category_slug TEXT;

      CREATE TABLE IF NOT EXISTS public.distributors (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        city TEXT NOT NULL,
        name_en TEXT NOT NULL,
        name_ur TEXT NOT NULL,
        contact_person TEXT,
        phone TEXT NOT NULL,
        address_en TEXT,
        address_ur TEXT,
        is_hub BOOLEAN DEFAULT FALSE,
        display_order INT DEFAULT 0,
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.media_gallery (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title TEXT NOT NULL,
        type TEXT NOT NULL, -- 'video' | 'image'
        media_url TEXT NOT NULL,
        thumbnail_url TEXT,
        description TEXT,
        category TEXT DEFAULT 'distributor',
        display_order INT DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // 2. Clear old placeholders
    await client.query('DELETE FROM public.order_items;');
    await client.query('DELETE FROM public.orders;');
    await client.query('DELETE FROM public.product_variants;');
    await client.query('DELETE FROM public.products;');
    await client.query('DELETE FROM public.categories;');
    await client.query('DELETE FROM public.distributors;');
    await client.query('DELETE FROM public.faqs;');

    // 3. Seed Categories
    console.log('📦 Seeding Categories...');
    const catQuery = `
      INSERT INTO public.categories (name_en, name_ur, slug_en, slug_ur, description_en, description_ur, display_order, active)
      VALUES 
      ('Hair Care Oils', 'والوں کی دیکھ بھال کے تیل', 'hair-care-oils', 'hair-care-oils-ur', '100% Pure, cold-pressed herbal and hair nourishment oils.', 'خالص اور قدرتی ہربل اور پریسڈ ہیئر آئلز۔', 1, true),
      ('Carrier & Base Oils', 'کیریئر اور بیس آئلز', 'carrier-oils', 'carrier-oils-ur', 'Raw cold-pressed almond, coconut, black seed & sesame oils.', 'خالص بادام، ناریل اور کلونجی کا تیل۔', 2, true),
      ('Essential Oils', 'ضروری اور خوشبودار تیل', 'essential-oils', 'essential-oils-ur', 'Therapeutic grade lavender, tea tree & botanical essential oils.', 'سکون اور جلد کی شادابی کے لیے بہترین تیل۔', 3, true),
      ('Natural Skincare & Balms', 'قدرتی سکن کیئر اور بام', 'natural-skincare', 'natural-skincare-ur', 'Organic Rose Water spray, pure Aloe Vera gel, and natural lip balms.', 'عرق گلاب، ایلوویرا جیل اور لپ بام۔', 4, true),
      ('Wellness & Attars', 'ویلنس اور ہربل عطر', 'wellness-attars', 'wellness-attars-ur', 'Alcohol-free organic attars, natural honey, and wellness blends.', 'غیر الکوحل عطر اور قدرتی پروڈکٹس۔', 5, true)
      RETURNING id, slug_en;
    `;
    const catRes = await client.query(catQuery);
    const catMap = {};
    catRes.rows.forEach(r => { catMap[r.slug_en] = r.id; });

    // 4. Seed Products
    console.log('🛍️ Seeding Afrin Organic Oils Products...');
    const products = [
      {
        sku: 'AFR-ALM-100',
        name_en: 'Afrin Organic Sweet Almond Oil (Badam Roghan)',
        name_ur: 'آفرین آرگینک مٹھا بادام روغن',
        slug_en: 'afrin-sweet-almond-oil-100ml',
        slug_ur: 'afrin-sweet-almond-oil-100ml-ur',
        short_en: '100% Pure Cold-Pressed Sweet Almond Oil for hair growth, glowing face, and baby massage.',
        short_ur: 'سو فیصد خالص بادام کا تیل بالوں کی افزائش اور ریشمی جلد کے لیے۔',
        desc_en: 'Afrin Sweet Almond Oil is 100% pure, cold-pressed, and unrefined. Packed with Vitamin E, essential fatty acids, and minerals, it deeply moisturizes the scalp, reduces hair fall, lightens dark circles under eyes, and keeps dry skin soft and supple.',
        desc_ur: 'آفرین سویٹ بادام روغن 100% خالص، کوڈ پریسڈ اور کیمیکل سے پاک ہے۔ یہ بالوں کو مضبوط بناتا ہے اور جلد کو قدرتی چمک دیتا ہے۔',
        benefits_en: '• Promotes fast hair growth and thick hair\n• Softens facial skin & fades dark circles\n• Ideal for baby massage & scalp nutrition\n• 100% Chemical-free & hexane-free',
        benefits_ur: '• بالوں کی لمبائی اور چمک میں اضافہ\n• آنکھوں کے سیاہ حلقے ختم کرتا ہے\n• بچوں کی مالش کے لیے انتہائی مفید',
        usage_en: 'Massage gently onto scalp or facial skin 30 minutes before wash, or apply a few drops overnight.',
        usage_ur: 'نہانے سے 30 منٹ پہلے سر کی جلد پر ہلکا مساج کریں یا رات کو منہ پر لگائیں۔',
        regular_price: 950,
        sale_price: 850,
        stock_quantity: 150,
        category_slug: 'carrier-oils',
        category_id: catMap['carrier-oils'],
        is_featured: true,
        is_best_seller: true,
        image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800'
      },
      {
        sku: 'AFR-COC-200',
        name_en: 'Afrin Cold-Pressed Extra Virgin Coconut Oil',
        name_ur: 'آفرین کولڈ پریسڈ ایکسٹرا ورجن ناریل کا تیل',
        slug_en: 'afrin-extra-virgin-coconut-oil-200ml',
        slug_ur: 'afrin-extra-virgin-coconut-oil-200ml-ur',
        short_en: 'Raw, unrefined extra virgin coconut oil for deep hair conditioning & body hydration.',
        short_ur: 'خالص گری کا تیل بالوں کو گھنا اور چمکدار بنانے کے لیے۔',
        desc_en: 'Extracted from fresh coconut milk without heat or chemicals. Perfect deep conditioner for frizzy hair, dry elbows, and body moisturizer.',
        desc_ur: 'خالص ناریل کے دودھ سے تیار کردہ، بالوں میں نمی برقرار رکھتا ہے اور خشک جلد کا مکمل علاج ہے۔',
        benefits_en: '• Deeply conditions dry & damaged hair\n• Natural skin moisturizer & makeup remover\n• Anti-bacterial & anti-fungal properties',
        benefits_ur: '• بالوں کا ڈینڈرف اور خشکی ختم کرتا ہے\n• سکن کے لیے ڈائریکٹ اور موثر موئسچرائزر',
        usage_en: 'Apply warm coconut oil to scalp and length of hair twice a week.',
        usage_ur: 'ہفتے میں دو بار نیم گرم کر کے بالوں کی جڑوں میں لگائیں۔',
        regular_price: 800,
        sale_price: 699,
        stock_quantity: 200,
        category_slug: 'hair-care-oils',
        category_id: catMap['hair-care-oils'],
        is_featured: true,
        is_best_seller: true,
        image_url: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=800'
      },
      {
        sku: 'AFR-BLK-100',
        name_en: 'Afrin Organic Black Seed Oil (Kalonji Oil)',
        name_ur: 'آفرین آرگینک خالص کلونجی کا تیل',
        slug_en: 'afrin-black-seed-kalonji-oil-100ml',
        slug_ur: 'afrin-black-seed-kalonji-oil-100ml-ur',
        short_en: '100% Pure Miracle Kalonji Oil for hair regrowth, dandruff control & joint massage.',
        short_ur: 'کلونجی کا 100% خالص تیل گرتے بالوں کو روکنے کے لیے۔',
        desc_en: 'Premium Nigella Sativa oil rich in Thymoquinone. Helps stop severe hair loss, treats scalp infections, and relieves joint aches.',
        desc_ur: 'شفا بخش کلونجی کے بیجوں سے حاصل کردہ خالص تیل جو بالوں کے گرنے اور جوڑوں کے درد میں انتہائی مفید ہے۔',
        benefits_en: '• Stops hair fall & stimulates dormant follicles\n• Treats scalp redness & stubborn dandruff\n• Natural immune & wellness booster',
        benefits_ur: '• گرتے بالوں کا فوراً خاتمہ\n• سر کی جلن اور خشکی سے نجات',
        usage_en: 'Mix equal parts with coconut oil for hair massage or take 3-5 drops with warm water.',
        usage_ur: 'ناریل کے تیل کے ساتھ ملا کر سر میں لگائیں۔',
        regular_price: 1200,
        sale_price: 990,
        stock_quantity: 120,
        category_slug: 'hair-care-oils',
        category_id: catMap['hair-care-oils'],
        is_featured: true,
        is_best_seller: true,
        image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800'
      },
      {
        sku: 'AFR-ROS-120',
        name_en: 'Afrin Pure Organic Rose Water Spray (Arq-e-Gulab)',
        name_ur: 'آفرین خالص آرگینک عرقِ گلاب سپرے',
        slug_en: 'afrin-organic-rose-water-spray-120ml',
        slug_ur: 'afrin-organic-rose-water-spray-120ml-ur',
        short_en: 'Steam-distilled Damask rose water for instant skin glow, hydration & makeup setting.',
        short_ur: 'تازہ گلاب کی پتیاں سے تیار کردہ عرق گلاب سپرے۔',
        desc_en: '100% Natural steam-distilled rose water made from freshly picked fresh Damask roses. Balances skin pH, tightens open pores, and refreshes dull skin instantly.',
        desc_ur: 'تازہ دیسی گلاب کی پتیوں سے بنایا گیا خالص عرق گلاب، جلد کو تروتازہ اور شاداب رکھتا ہے۔',
        benefits_en: '• Hydrates & refreshes tired skin instantly\n• Tightens open skin pores & reduces redness\n• Natural toner before makeup application',
        benefits_ur: '• چہرے کے کھلے مسام بند کرتا ہے\n• ڈل جلد کو فوری چمکدار بناتا ہے',
        usage_en: 'Spray directly on clean face morning and night or whenever skin feels dehydrated.',
        usage_ur: 'صبح اور شام چہرے پر براہ راست سپرے کریں۔',
        regular_price: 450,
        sale_price: 380,
        stock_quantity: 300,
        category_slug: 'natural-skincare',
        category_id: catMap['natural-skincare'],
        is_featured: true,
        is_best_seller: false,
        image_url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800'
      },
      {
        sku: 'AFR-ALO-150',
        name_en: 'Afrin Organic Pure Aloe Vera Gel',
        name_ur: 'آفرین 99% خالص ایلوویرا جیل',
        slug_en: 'afrin-pure-aloe-vera-gel-150g',
        slug_ur: 'afrin-pure-aloe-vera-gel-150g-ur',
        short_en: '99% Pure organic aloe gel for acne soothing, skin hydration, and hair mask.',
        short_ur: 'چہرے کے دانے اور خشک جلد کے لیے 100% قدرتی ایلوویرا جیل۔',
        desc_en: 'Freshly extracted organic aloe vera gel with zero artificial color or sticky residue. Soothes acne-prone skin, sun burns, and hydrates dry hair.',
        desc_ur: 'بنا کسی کیمیکل یا رنگ کے تیار کردہ ایلو ویرا جیل، کیل مہاسوں اور ایکنی کے لیے بہترین۔',
        benefits_en: '• Soothes skin irritation, sunburns & acne\n• Lightweight non-greasy facial moisturizer\n• Acts as a natural hair styling & soothing gel',
        benefits_ur: '• داغ دھبے اور ایکنی دور کرے\n• بغیر چپچپا ہٹ کے جلد کو نرم رکھے',
        usage_en: 'Apply a smooth layer on clean face or mix with hair oil as a nourishment mask.',
        usage_ur: 'چہرے پر ہلکا لیپ کریں اور 20 منٹ بعد دھو لیں۔',
        regular_price: 590,
        sale_price: 490,
        stock_quantity: 180,
        category_slug: 'natural-skincare',
        category_id: catMap['natural-skincare'],
        is_featured: false,
        is_best_seller: true,
        image_url: 'https://images.unsplash.com/photo-1567928257799-2c575b915f31?auto=format&fit=crop&q=80&w=800'
      },
      {
        sku: 'AFR-LAV-015',
        name_en: 'Afrin Therapeutic Lavender Essential Oil',
        name_ur: 'آفرین لیونڈر اسینشل آئل',
        slug_en: 'afrin-lavender-essential-oil-15ml',
        slug_ur: 'afrin-lavender-essential-oil-15ml-ur',
        short_en: '100% Pure aromatic lavender oil for sleep quality, stress relief & acne treatment.',
        short_ur: 'پرسکون نیند اور ذہنی تناؤ ختم کرنے کے لیے خالص لیونڈر آئل۔',
        desc_en: 'Pure steam-distilled lavender oil. Add to diffuser for relaxing sleep or dilute with almond oil for glowing skin.',
        desc_ur: 'خالص لیونڈر کی بھیلا دینے والی خوشبو جو نیند کو پرسکون اور دماغ کو تروتازہ کرتی ہے۔',
        benefits_en: '• Promotes deep restful sleep & stress relief\n• Treats acne spots when diluted with carrier oil\n• Natural room aromatic diffuser oil',
        benefits_ur: '• پرسکون نیند اور ذہنی دباؤ سے نجات\n• جلد کے دانوں پر لگا کر فائدہ پائیں',
        usage_en: 'Add 4-5 drops in air diffuser or mix 2 drops with 1 tsp almond oil.',
        usage_ur: 'ڈیفیوزر میں 4 قطرے ڈالیں یا بادام روغن کے ساتھ ملا کر استعمال کریں۔',
        regular_price: 1150,
        sale_price: 950,
        stock_quantity: 90,
        category_slug: 'essential-oils',
        category_id: catMap['essential-oils'],
        is_featured: true,
        is_best_seller: false,
        image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800'
      }
    ];

    for (const p of products) {
      await client.query(`
        INSERT INTO public.products (
          sku, type, status, name_en, name_ur, slug_en, slug_ur, 
          short_description_en, short_description_ur, description_en, description_ur, 
          benefits_en, benefits_ur, usage_en, usage_ur, 
          regular_price, sale_price, currency, stock_quantity, manage_stock, stock_status, 
          is_featured, is_best_seller, rating_avg, rating_count, image_url, category_slug
        ) VALUES (
          $1, 'simple', 'published', $2, $3, $4, $5, 
          $6, $7, $8, $9, 
          $10, $11, $12, $13, 
          $14, $15, 'PKR', $16, true, 'instock', 
          $17, $18, 4.9, 38, $19, $20
        );
      `, [
        p.sku, p.name_en, p.name_ur, p.slug_en, p.slug_ur,
        p.short_en, p.short_ur, p.desc_en, p.desc_ur,
        p.benefits_en, p.benefits_ur, p.usage_en, p.usage_ur,
        p.regular_price, p.sale_price, p.stock_quantity,
        p.is_featured, p.is_best_seller, p.image_url, p.category_slug
      ]);
    }

    // 5. Seed Regional Distributors & Trade Hubs
    console.log('🏬 Seeding Regional Distributors...');
    const distributors = [
      {
        city: 'Okara',
        name_en: 'Afrin Organic Oils Main Manufactory & Headquarters',
        name_ur: 'آفرین آرگینک آئلز مرکزی مینوفیکچرری اور ہیڈ کوارٹر',
        person: 'Mian Habib Ur Rehman (Manager)',
        phone: '0307-7771368',
        address_en: 'Plot No. D-108, Civil Area, Okara Cantt, Okara, Punjab',
        address_ur: 'پلاٹ نمبر D-108، سیول ایریا، اوکاڑہ کینٹ، اوکاڑہ',
        is_hub: true,
        display_order: 1
      },
      {
        city: 'Lahore',
        name_en: 'Lahore Central Wholesale & Trader Hub',
        name_ur: 'لاہور سینٹرل ہول سیل اینڈ ٹریڈر ڈسٹری بیوٹر',
        person: 'Chaudhry Usman Traders',
        phone: '0300-4567891',
        address_en: 'Shop 42, Organic Market, Shah Alam Market / Gulberg III, Lahore',
        address_ur: 'شاپ 42، آرگینک مارکیٹ، شاہ عالم مارکیٹ، لاہور',
        is_hub: false,
        display_order: 2
      },
      {
        city: 'Karachi',
        name_en: 'Karachi South Distribution Depot',
        name_ur: 'کراچی ساؤتھ ڈسٹری بیوشن ڈیپو',
        person: 'Tariq Commercial Traders',
        phone: '0333-2198765',
        address_en: 'Jodia Bazaar / Tariq Road Wholesale Organic Block, Karachi',
        address_ur: 'جوڑیا بازار، طارق روڈ، کراچی',
        is_hub: false,
        display_order: 3
      },
      {
        city: 'Islamabad',
        name_en: 'Islamabad Capital Organic Hub',
        name_ur: 'اسلام آباد کیپیٹل آرگینک ڈسٹری بیوٹر',
        person: 'Rawal Botanical Center',
        phone: '0312-5544332',
        address_en: 'F-7 Markaz & Commercial Market Rawalpindi',
        address_ur: 'ایف 7 مرکز، اسلام آباد اور راولپنڈی',
        is_hub: false,
        display_order: 4
      }
    ];

    for (const d of distributors) {
      await client.query(`
        INSERT INTO public.distributors (city, name_en, name_ur, contact_person, phone, address_en, address_ur, is_hub, display_order)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9);
      `, [d.city, d.name_en, d.name_ur, d.person, d.phone, d.address_en, d.address_ur, d.is_hub, d.display_order]);
    }

    // 6. Seed FAQs
    console.log('❓ Seeding FAQs...');
    const faqs = [
      {
        cat: 'General',
        q_en: 'Are Afrin Organic Oils 100% pure and chemical-free?',
        q_ur: 'کیا آفرین کے تمام آئلز 100% خالص اور کیمیکل سے پاک ہیں؟',
        a_en: 'Yes! All Afrin Organic Oils are cold-pressed in small batches, vegan-friendly, cruelty-free, and guaranteed 100% free from synthetic chemicals, mineral oils, and artificial fragrances.',
        a_ur: 'جی ہاں! ہمارے تمام تیل 100% خالص اور کولڈ پریسڈ طریقے سے بنا کسی کیمیکل یا مصنوعی خوشبو کے تیار کیے جاتے ہیں۔',
        order: 1
      },
      {
        cat: 'Shipping',
        q_en: 'How long does delivery take across Pakistan?',
        q_ur: 'پاکستان بھر میں ڈیلیوری کتنے دنوں میں ہوتی ہے؟',
        a_en: 'We ship orders within 24 hours. Delivery takes 2-3 working days across Okara, Lahore, Karachi, Islamabad, and 125+ cities in Pakistan.',
        a_ur: 'ہم 24 گھنٹے کے اندر آرڈر روانہ کرتے ہیں۔ 2 سے 3 کام کے دنوں میں پورے پاکستان میں ڈیلیوری پہنچ جاتی ہے۔',
        order: 2
      },
      {
        cat: 'Distributorship',
        q_en: 'How can I become an authorized trader or distributor for Afrin Pakistan?',
        q_ur: 'میں آفرین پاکستان کا ہول سیلر یا ڈسٹری بیوٹر کیسے بن سکتا ہوں؟',
        a_en: 'You can contact our Okara Headquarters directly via Call/WhatsApp at 0307-7771368 or visit our Distributors page to apply for bulk wholesale rates.',
        a_ur: 'آپ براہ راست ہمارے ہیڈ کوارٹر کے واٹس ایپ نمبر 0307-7771368 پر رابطہ کر سکتے ہیں۔',
        order: 3
      }
    ];

    for (const f of faqs) {
      await client.query(`
        INSERT INTO public.faqs (category, question_en, question_ur, answer_en, answer_ur, display_order, active)
        VALUES ($1, $2, $3, $4, $5, $6, true);
      `, [f.cat, f.q_en, f.q_ur, f.a_en, f.a_ur, f.order]);
    }

    console.log('🎉 AFRIN ORGANIC OILS DATABASE SEEDED SUCCESSFULLY!');

  } catch (e) {
    console.error('❌ Error during seeding:', e);
  } finally {
    await client.end();
  }
}

seedAfrinData();

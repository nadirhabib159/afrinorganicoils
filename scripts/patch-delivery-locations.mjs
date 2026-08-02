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
  console.log('Connecting to PostgreSQL database to create public.delivery_locations table...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // 1. Create public.delivery_locations table
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.delivery_locations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        city_name_en TEXT NOT NULL UNIQUE,
        city_name_ur TEXT NOT NULL,
        shipping_cost NUMERIC NOT NULL DEFAULT 250,
        is_active BOOLEAN DEFAULT true,
        display_order INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // 2. Initial List of Pakistan Cities with default rates
    const initialCities = [
      { en: 'Dunyapur (Local Clinic Desk)', ur: 'دنیا پور (مقامی ہوم ڈلیوری)', cost: 150, order: 1 },
      { en: 'Lodhran', ur: 'لودھراں', cost: 180, order: 2 },
      { en: 'Kahror Pakka', ur: 'کہروڑ پکا', cost: 180, order: 3 },
      { en: 'Multan', ur: 'ملتان', cost: 200, order: 4 },
      { en: 'Bahawalpur', ur: 'بہاولپور', cost: 200, order: 5 },
      { en: 'Khanewal', ur: 'خانیوال', cost: 220, order: 6 },
      { en: 'Vehari', ur: 'وہاڑی', cost: 220, order: 7 },
      { en: 'Muzaffargarh', ur: 'مظفر گڑھ', cost: 220, order: 8 },
      { en: 'Lahore', ur: 'لاہور', cost: 250, order: 9 },
      { en: 'Faisalabad', ur: 'فیصل آباد', cost: 250, order: 10 },
      { en: 'Sahiwal', ur: 'ساہیوال', cost: 250, order: 11 },
      { en: 'Okara', ur: 'اوکاڑہ', cost: 250, order: 12 },
      { en: 'Kasur', ur: 'قصور', cost: 250, order: 13 },
      { en: 'Gujranwala', ur: 'گجرانوالہ', cost: 250, order: 14 },
      { en: 'Sialkot', ur: 'سیالکوٹ', cost: 250, order: 15 },
      { en: 'Gujrat', ur: 'گجرات', cost: 250, order: 16 },
      { en: 'Sheikhupura', ur: 'شیخوپورہ', cost: 250, order: 17 },
      { en: 'Rawalpindi', ur: 'راولپنڈی', cost: 280, order: 18 },
      { en: 'Islamabad', ur: 'اسلام آباد', cost: 280, order: 19 },
      { en: 'Peshawar', ur: 'پشاور', cost: 280, order: 20 },
      { en: 'Abbottabad', ur: 'ایبٹ آباد', cost: 280, order: 21 },
      { en: 'Karachi', ur: 'کراچی', cost: 300, order: 22 },
      { en: 'Hyderabad', ur: 'حیدرآباد', cost: 300, order: 23 },
      { en: 'Sukkur', ur: 'سکھر', cost: 300, order: 24 },
      { en: 'Larkana', ur: 'لاڑکانہ', cost: 300, order: 25 },
      { en: 'Quetta', ur: 'کوئٹہ', cost: 320, order: 26 },
      { en: 'Rahim Yar Khan', ur: 'رحیم یار خان', cost: 250, order: 27 },
      { en: 'Dera Ghazi Khan', ur: 'ڈیرہ غازی خان', cost: 250, order: 28 },
      { en: 'Dera Ismail Khan', ur: 'ڈیرہ اسماعیل خان', cost: 280, order: 29 },
      { en: 'Mianwali', ur: 'میانوالی', cost: 250, order: 30 },
      { en: 'Sargodha', ur: 'سرگودھا', cost: 250, order: 31 },
      { en: 'Bahawalnagar', ur: 'بہاولنگر', cost: 250, order: 32 },
      { en: 'Attock', ur: 'اٹک', cost: 280, order: 33 },
      { en: 'Jhelum', ur: 'جہلم', cost: 280, order: 34 },
      { en: 'Chakwal', ur: 'چکوال', cost: 280, order: 35 },
      { en: 'Other Pakistan Cities (Flat Nationwide Rate)', ur: 'دیگر تمام پاکستان شہر (فلیٹ کورئیر ریٹ)', cost: 250, order: 999 }
    ];

    for (const city of initialCities) {
      await client.query(`
        INSERT INTO public.delivery_locations (city_name_en, city_name_ur, shipping_cost, is_active, display_order)
        VALUES ($1, $2, $3, true, $4)
        ON CONFLICT (city_name_en) DO UPDATE SET shipping_cost = EXCLUDED.shipping_cost;
      `, [city.en, city.ur, city.cost, city.order]);
    }

    // 3. Reload PostgREST schema cache
    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ public.delivery_locations table created & initial Pakistan cities populated successfully!');
  } catch (err) {
    console.error('❌ Error initializing delivery_locations:', err);
  } finally {
    await client.end();
  }
}

main();

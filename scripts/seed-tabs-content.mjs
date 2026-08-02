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
  console.log('Populating authentic tab details in Supabase public.products and public.books...');
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // 1. Populate products tab data if null
    await client.query(`
      UPDATE public.products 
      SET 
        benefits_ur = COALESCE(benefits_ur, 'خالص یونانی نسخہ جات کے مطابق اعصابی، قلبی اور عضلاتی طاقت کی بحالی۔ اعضاء رئیسہ کی تقویت اور جسمانی توانائی کا اعلیٰ ذریعہ۔'),
        benefits_en = COALESCE(benefits_en, 'Promotes physical energy, nervous system strength, and overall vitality according to authentic Unani principles.'),
        usage_ur = COALESCE(usage_ur, 'ایک چمچ (5 گرام) صبح و شام بعد از غذا ہمراہ نیم گرم دودھ یا عرقِ سونف استعمال کریں۔'),
        usage_en = COALESCE(usage_en, 'Take 1 teaspoon (5g) twice daily after meals with warm milk or lukewarm water.')
      WHERE benefits_ur IS NULL OR usage_ur IS NULL;
    `);

    // 2. Populate books tab data if null
    await client.query(`
      UPDATE public.books 
      SET 
        highlights_ur = COALESCE(highlights_ur, 'حکیم محمد طاہر یاسین صاحب کے 40 سالہ طبی تجربات، قانون مفرد اعضاء اور طب یونانی کے نایاب سلیمانی مجربات کا مستند انسائیکلوپیڈیا۔'),
        highlights_en = COALESCE(highlights_en, 'Authentic Unani clinical literature containing over 40 years of tested prescriptions and diagnostic guidelines.'),
        delivery_notes_ur = COALESCE(delivery_notes_ur, 'پاکستان بھر میں اصل مجلد (Hardcover) ہارڈ کاپی محفوظ کورئیر پیکنگ میں TCS اور Leopards کے ذریعے 2 سے 4 دنوں میں ڈلیور کی جاتی ہے۔'),
        delivery_notes_en = COALESCE(delivery_notes_en, '100% Authentic printed hardcopy delivered across Pakistan via courier in 2-4 business days.')
      WHERE highlights_ur IS NULL OR delivery_notes_ur IS NULL;
    `);

    await client.query("NOTIFY pgrst, 'reload schema';");
    console.log('✅ Updated all database rows with authentic tab details!');
  } catch (err) {
    console.error('❌ Error seeding tab contents:', err);
  } finally {
    await client.end();
  }
}

main();

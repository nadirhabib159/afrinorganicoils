import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Client } = pg;

async function upgradeProductsSchema() {
  const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL || 'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres';

  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    console.log('Connecting to Supabase PostgreSQL database...');
    await client.connect();

    console.log('Patching products table schema for Multi-Variants & Botanical Details...');

    const queries = [
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS variants JSONB DEFAULT '[]'::jsonb;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS images JSONB DEFAULT '[]'::jsonb;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS short_description_en TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS short_description_ur TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS full_description_en TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS full_description_ur TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS benefits_en TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS benefits_ur TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS usage_instructions_en TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS usage_instructions_ur TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS ingredients_en TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS ingredients_ur TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT false;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS is_bestseller BOOLEAN DEFAULT false;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS is_new_arrival BOOLEAN DEFAULT false;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS sku TEXT;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS stock_quantity INT DEFAULT 100;`,
      `ALTER TABLE products ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'in_stock';`
    ];

    for (const q of queries) {
      await client.query(q);
    }

    console.log('✅ Products Schema Patched Successfully!');
  } catch (err) {
    console.error('❌ Schema Patch Error:', err);
  } finally {
    await client.end();
  }
}

upgradeProductsSchema();

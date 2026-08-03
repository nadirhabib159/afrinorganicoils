import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Client } = pg;

async function checkSupabaseUsage() {
  const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL || 'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres';
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    const dbSize = await client.query("SELECT pg_size_pretty(pg_database_size(current_database())) as total_db_size;");
    const counts = await client.query(`
      SELECT 
        (SELECT COUNT(*) FROM products) as products_count,
        (SELECT COUNT(*) FROM categories) as categories_count,
        (SELECT COUNT(*) FROM orders) as orders_count,
        (SELECT COUNT(*) FROM distributors) as distributors_count;
    `);

    console.log('=== SUPABASE DATABASE AUDIT ===');
    console.log('Total Database Storage Used:', dbSize.rows[0].total_db_size);
    console.log('Products Count:', counts.rows[0].products_count);
    console.log('Categories Count:', counts.rows[0].categories_count);
    console.log('Orders Count:', counts.rows[0].orders_count);
    console.log('Distributors Count:', counts.rows[0].distributors_count);
    console.log('===============================');
  } catch (e) {
    console.error('Audit error:', e);
  } finally {
    await client.end();
  }
}

checkSupabaseUsage();

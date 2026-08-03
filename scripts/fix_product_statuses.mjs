import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Client } = pg;

async function fixProductStatuses() {
  const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL || 'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres';
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    console.log('Patching product statuses to published...');
    await client.query(`UPDATE products SET status = 'published' WHERE status IS NULL OR status = 'in_stock' OR status = '';`);
    console.log('✅ Product statuses updated to published!');
  } catch (e) {
    console.error('Error updating product statuses:', e);
  } finally {
    await client.end();
  }
}

fixProductStatuses();

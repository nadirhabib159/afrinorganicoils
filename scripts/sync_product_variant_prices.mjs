import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Client } = pg;

async function syncVariantPrices() {
  const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL || 'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres';
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    console.log('Syncing database product prices with their size variants...');
    
    const res = await client.query(`SELECT id, variants FROM products;`);
    for (const p of res.rows) {
      if (p.variants && Array.isArray(p.variants) && p.variants.length > 0) {
        const v1 = p.variants[0];
        const regPrice = Number(v1.price || v1.regular_price || 0);
        const salePrice = v1.sale_price ? Number(v1.sale_price) : null;
        if (regPrice > 0) {
          await client.query(`UPDATE products SET regular_price = $1, sale_price = $2 WHERE id = $3;`, [regPrice, salePrice, p.id]);
          console.log(`Updated product ${p.id} price to reg: ${regPrice}, sale: ${salePrice}`);
        }
      }
    }
    console.log('✅ All product variant prices synced successfully!');
  } catch (e) {
    console.error('Error syncing variant prices:', e);
  } finally {
    await client.end();
  }
}

syncVariantPrices();

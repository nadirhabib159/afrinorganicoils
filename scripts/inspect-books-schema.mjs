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
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });
  await client.connect();

  try {
    // 1. Get columns of 'books' table
    const columnsRes = await client.query(`
      SELECT column_name, data_type, is_nullable 
      FROM information_schema.columns 
      WHERE table_name = 'books';
    `);
    console.log('Columns in public.books table:');
    console.table(columnsRes.rows);

    // 2. Select rows from 'books'
    const booksRes = await client.query(`SELECT * FROM public.books;`);
    console.log('Existing books count:', booksRes.rowCount);
    console.log('Existing books rows:', booksRes.rows);
  } catch (err) {
    console.error('Error inspecting books table:', err);
  } finally {
    await client.end();
  }
}

main();

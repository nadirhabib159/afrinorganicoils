import pkg from 'pg';
const { Client } = pkg;

const poolers = [
  'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres',
  'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres',
  'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-ap-south-1.pooler.supabase.com:6543/postgres',
  'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-ap-south-1.pooler.supabase.com:5432/postgres',
  'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-eu-central-1.pooler.supabase.com:6543/postgres',
  'postgresql://postgres.vlabmmywkwfuwakplctj:c3Qii%24AgQ8SU6xB@aws-0-us-east-1.pooler.supabase.com:6543/postgres'
];

async function run() {
  for (const p of poolers) {
    console.log('Testing:', p);
    const client = new Client({ connectionString: p, ssl: { rejectUnauthorized: false } });
    try {
      await client.connect();
      console.log('🎉 FOUND WORKING CONNECTION STRING:', p);
      await client.end();
      return;
    } catch (e) {
      console.log('Err:', e.message);
    }
  }
}

run();

import pkg from 'pg';
const { Client } = pkg;

const regions = [
  'ap-southeast-1',
  'ap-south-1',
  'eu-central-1',
  'eu-west-1',
  'us-east-1',
  'us-west-1',
  'sa-east-1',
  'me-central-1',
  'ap-northeast-1'
];

async function testPoolers() {
  for (const reg of regions) {
    for (const port of [5432, 6543]) {
      for (const u of [`postgres.vlabmmywkwfuwakplctj`, `postgres`]) {
        const connStr = `postgresql://${u}:c3Qii%24AgQ8SU6xB@aws-0-${reg}.pooler.supabase.com:${port}/postgres`;
        const client = new Client({ connectionString: connStr, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 1500 });
        try {
          await client.connect();
          console.log(`SUCCESS! Region: ${reg}, Port: ${port}, User: ${u}`);
          await client.end();
          return connStr;
        } catch (e) {
          if (!e.message.includes('tenant/user') && !e.message.includes('ENOTFOUND')) {
            console.log(`Interesting response on ${reg}:${port} with ${u} ->`, e.message);
          }
        }
      }
    }
  }
}

testPoolers();

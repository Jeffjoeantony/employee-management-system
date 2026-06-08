import 'dotenv/config';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
  ssl: { rejectUnauthorized: false },
});

async function migrate() {
  const client = await pool.connect();
  try {
    console.log('Running migrations...');

    await client.query(`
      ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "profile_image" varchar(500);
    `);
    console.log('✅ profile_image added to users');

    await client.query(`
      ALTER TABLE "employees"
      ADD COLUMN IF NOT EXISTS "profile_image" text;
    `);
    console.log('✅ profile_image added to employees');

    console.log('All migrations complete!');
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();

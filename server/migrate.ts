import 'dotenv/config';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
  ssl: { rejectUnauthorized: false },
});

async function migrate() {
  const client = await pool.connect();
  try {
    console.log('Running migration...');
    await client.query(`
      ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "profile_image" varchar(500);
    `);
    console.log('✅ Migration complete: profile_image column added to users table');
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();

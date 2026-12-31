import { Pool } from 'pg';

declare global {
  var __brilliantcvPool: Pool | undefined;
  var __brilliantcvSchemaReady: Promise<void> | undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export function getPool(): Pool {
  if (!isDatabaseConfigured()) {
    throw new Error('DATABASE_URL is not configured.');
  }

  if (!globalThis.__brilliantcvPool) {
    globalThis.__brilliantcvPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl:
        process.env.NODE_ENV === 'production' ||
        process.env.DATABASE_URL?.includes('supabase') ||
        process.env.DATABASE_URL?.includes('neon.tech')
          ? { rejectUnauthorized: false }
          : undefined,
      max: 5,
    });
  }

  return globalThis.__brilliantcvPool;
}

export async function ensureSchema(): Promise<void> {
  if (!isDatabaseConfigured()) return;

  if (!globalThis.__brilliantcvSchemaReady) {
    const pool = getPool();
    globalThis.__brilliantcvSchemaReady = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          plan TEXT NOT NULL DEFAULT 'free',
          pro_expires_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS resumes (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          title TEXT NOT NULL,
          template_id TEXT NOT NULL,
          data JSONB NOT NULL,
          settings JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE INDEX IF NOT EXISTS idx_resumes_user_id ON resumes(user_id);

        CREATE TABLE IF NOT EXISTS payments (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          razorpay_order_id TEXT NOT NULL,
          razorpay_payment_id TEXT,
          amount INTEGER NOT NULL,
          currency TEXT NOT NULL DEFAULT 'INR',
          status TEXT NOT NULL DEFAULT 'created',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })();
  }

  return globalThis.__brilliantcvSchemaReady;
}

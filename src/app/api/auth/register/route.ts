import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { ensureSchema, getPool, isDatabaseConfigured } from '@/lib/db';
import { setSessionCookie } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: 'Database is not configured yet. Add DATABASE_URL in Vercel environment variables.' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: 'Please provide name, valid email, and a password of at least 6 characters.' },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();

    const existing = await pool.query('SELECT id FROM users WHERE email = $1 LIMIT 1', [email]);
    if (existing.rows.length > 0) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Please log in.' },
        { status: 409 }
      );
    }

    const id = crypto.randomUUID();
    const passwordHash = await bcrypt.hash(password, 10);

    await pool.query(
      'INSERT INTO users (id, name, email, password_hash, plan) VALUES ($1, $2, $3, $4, $5)',
      [id, name, email, passwordHash, 'free']
    );

    await setSessionCookie(id);

    return NextResponse.json(
      { user: { id, name, email, plan: 'free', proExpiresAt: null } },
      { status: 201 }
    );
  } catch (err) {
    console.error('Register error:', err);
    return NextResponse.json({ error: 'Unable to create account.' }, { status: 500 });
  }
}

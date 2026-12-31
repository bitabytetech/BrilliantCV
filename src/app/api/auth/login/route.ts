import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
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
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();

    const res = await pool.query<{
      id: string;
      name: string;
      email: string;
      password_hash: string;
      plan: string;
      pro_expires_at: Date | null;
    }>(
      'SELECT id, name, email, password_hash, plan, pro_expires_at FROM users WHERE email = $1 LIMIT 1',
      [email]
    );

    const user = res.rows[0];
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    await setSessionCookie(user.id);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        plan: user.plan === 'pro' ? 'pro' : 'free',
        proExpiresAt: user.pro_expires_at ? new Date(user.pro_expires_at).toISOString() : null,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    return NextResponse.json({ error: 'Unable to sign in.' }, { status: 500 });
  }
}

import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { ensureSchema, getPool, isDatabaseConfigured } from './db';
import { PlanType } from '@/types/resume';

export const SESSION_COOKIE_NAME = 'brilliantcv_session';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  plan: PlanType;
  proExpiresAt: string | null;
}

function getAuthSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET || 'brilliantcv-dev-only-secret-change-in-prod';
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(userId: string): Promise<string> {
  return new SignJWT({ sub: userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(getAuthSecret());
}

export async function verifySessionToken(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, getAuthSecret());
    return typeof payload.sub === 'string' ? payload.sub : null;
  } catch {
    return null;
  }
}

export async function setSessionCookie(userId: string) {
  const token = await signSessionToken(userId);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (!isDatabaseConfigured()) return null;

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const userId = await verifySessionToken(token);
  if (!userId) return null;

  await ensureSchema();
  const pool = getPool();
  const res = await pool.query<{
    id: string;
    name: string;
    email: string;
    plan: string;
    pro_expires_at: Date | null;
  }>(
    'SELECT id, name, email, plan, pro_expires_at FROM users WHERE id = $1 LIMIT 1',
    [userId]
  );

  const row = res.rows[0];
  if (!row) return null;

  let plan: PlanType = row.plan === 'pro' ? 'pro' : 'free';
  if (plan === 'pro' && row.pro_expires_at && new Date(row.pro_expires_at) < new Date()) {
    plan = 'free';
    await pool.query('UPDATE users SET plan = $1 WHERE id = $2', ['free', row.id]);
  }

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    plan,
    proExpiresAt: row.pro_expires_at ? new Date(row.pro_expires_at).toISOString() : null,
  };
}

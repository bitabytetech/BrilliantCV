import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getCurrentUser } from '@/lib/auth';
import { ensureSchema, getPool, isDatabaseConfigured } from '@/lib/db';
import { DEMO_RESUME } from '@/data/demoResume';

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ resumes: [] });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await ensureSchema();
  const pool = getPool();
  const res = await pool.query(
    'SELECT id, title, template_id, data, settings, updated_at, created_at FROM resumes WHERE user_id = $1 ORDER BY updated_at DESC',
    [user.id]
  );

  return NextResponse.json({ resumes: res.rows });
}

export async function POST(req: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const id = crypto.randomUUID();
  const title = String(body.title || 'My Resume').trim();
  const templateId = String(body.templateId || 'classic-ats');
  const data = body.data || DEMO_RESUME;
  const settings = body.settings || {
    accentColor: '#0B2B59',
    fontFamily: 'sans',
    fontSize: 'md',
  };

  await ensureSchema();
  const pool = getPool();
  const res = await pool.query(
    `INSERT INTO resumes (id, user_id, title, template_id, data, settings)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb)
     RETURNING id, title, template_id, data, settings, updated_at, created_at`,
    [id, user.id, title, templateId, JSON.stringify(data), JSON.stringify(settings)]
  );

  return NextResponse.json({ resume: res.rows[0] }, { status: 201 });
}

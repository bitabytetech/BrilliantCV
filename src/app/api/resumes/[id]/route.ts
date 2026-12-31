import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { ensureSchema, getPool, isDatabaseConfigured } from '@/lib/db';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_req: Request, context: RouteContext) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  await ensureSchema();
  const pool = getPool();
  const res = await pool.query(
    'SELECT id, title, template_id, data, settings, updated_at, created_at FROM resumes WHERE id = $1 AND user_id = $2 LIMIT 1',
    [id, user.id]
  );

  if (!res.rows[0]) {
    return NextResponse.json({ error: 'Resume not found.' }, { status: 404 });
  }

  return NextResponse.json({ resume: res.rows[0] });
}

export async function PATCH(req: Request, context: RouteContext) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await req.json();

  await ensureSchema();
  const pool = getPool();
  const res = await pool.query(
    `UPDATE resumes
     SET title = COALESCE($1, title),
         template_id = COALESCE($2, template_id),
         data = COALESCE($3::jsonb, data),
         settings = COALESCE($4::jsonb, settings),
         updated_at = NOW()
     WHERE id = $5 AND user_id = $6
     RETURNING id, title, template_id, data, settings, updated_at`,
    [
      body.title ?? null,
      body.templateId ?? null,
      body.data ? JSON.stringify(body.data) : null,
      body.settings ? JSON.stringify(body.settings) : null,
      id,
      user.id,
    ]
  );

  if (!res.rows[0]) {
    return NextResponse.json({ error: 'Resume not found.' }, { status: 404 });
  }

  return NextResponse.json({ resume: res.rows[0] });
}

export async function DELETE(_req: Request, context: RouteContext) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 503 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  await ensureSchema();
  const pool = getPool();
  const res = await pool.query(
    'DELETE FROM resumes WHERE id = $1 AND user_id = $2 RETURNING id',
    [id, user.id]
  );

  if (!res.rows[0]) {
    return NextResponse.json({ error: 'Resume not found.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}

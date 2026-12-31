import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getCurrentUser } from '@/lib/auth';
import { ensureSchema, getPool, isDatabaseConfigured } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret || !isDatabaseConfigured()) {
      return NextResponse.json({ error: 'Payment verification unavailable.' }, { status: 503 });
    }

    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const orderId = String(body.razorpay_order_id || '');
    const paymentId = String(body.razorpay_payment_id || '');
    const signature = String(body.razorpay_signature || '');

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json({ error: 'Missing payment verification details.' }, { status: 400 });
    }

    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    if (expectedSignature !== signature) {
      return NextResponse.json({ error: 'Invalid payment signature.' }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();

    await pool.query(
      `UPDATE payments
       SET razorpay_payment_id = $1, status = 'paid'
       WHERE razorpay_order_id = $2 AND user_id = $3`,
      [paymentId, orderId, user.id]
    );

    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await pool.query(
      `UPDATE users
       SET plan = 'pro', pro_expires_at = $1
       WHERE id = $2`,
      [expiresAt.toISOString(), user.id]
    );

    return NextResponse.json({
      ok: true,
      plan: 'pro',
      proExpiresAt: expiresAt.toISOString(),
    });
  } catch (err) {
    console.error('Razorpay verify error:', err);
    return NextResponse.json({ error: 'Unable to verify payment.' }, { status: 500 });
  }
}

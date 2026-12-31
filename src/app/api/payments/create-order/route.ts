import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { getCurrentUser } from '@/lib/auth';
import { ensureSchema, getPool, isDatabaseConfigured } from '@/lib/db';

export async function POST() {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          error: 'Razorpay is not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel.',
        },
        { status: 503 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: 'Database is not configured.' },
        { status: 503 }
      );
    }

    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Please sign in first to upgrade to Pro (₹59/month).' },
        { status: 401 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const amount = 5900; // ₹59.00 in paise
    const order = await razorpay.orders.create({
      amount,
      currency: 'INR',
      receipt: `bcv_${user.id.slice(0, 8)}_${Date.now()}`,
      notes: {
        userId: user.id,
        plan: 'pro_monthly',
      },
    });

    await ensureSchema();
    const pool = getPool();
    await pool.query(
      `INSERT INTO payments (id, user_id, razorpay_order_id, amount, currency, status)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [crypto.randomUUID(), user.id, order.id, amount, 'INR', 'created']
    );

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || keyId,
      user: { name: user.name, email: user.email },
    });
  } catch (err) {
    console.error('Razorpay create-order error:', err);
    return NextResponse.json({ error: 'Unable to create Razorpay order.' }, { status: 500 });
  }
}

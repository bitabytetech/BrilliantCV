import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { isDatabaseConfigured } from '@/lib/db';

export async function GET() {
  const dbConfigured = isDatabaseConfigured();
  const razorpayConfigured = Boolean(
    process.env.RAZORPAY_KEY_ID &&
      process.env.RAZORPAY_KEY_SECRET &&
      process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
  );

  try {
    const user = await getCurrentUser();
    return NextResponse.json({ user, dbConfigured, razorpayConfigured });
  } catch (err) {
    console.error('Auth me error:', err);
    return NextResponse.json({ user: null, dbConfigured, razorpayConfigured });
  }
}

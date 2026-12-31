import type { Metadata } from 'next';
import React from 'react';
import { getCurrentUser } from '@/lib/auth';
import { DashboardClient } from '@/components/DashboardClient';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Manage your BrilliantCV saved resumes and subscription.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const razorpayConfigured = Boolean(
    process.env.RAZORPAY_KEY_ID &&
      process.env.RAZORPAY_KEY_SECRET &&
      process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
  );

  return <DashboardClient initialUser={user} razorpayConfigured={razorpayConfigured} />;
}

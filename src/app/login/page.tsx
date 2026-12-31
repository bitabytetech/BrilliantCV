import type { Metadata } from 'next';
import React from 'react';
import { AuthForm } from '@/components/AuthForm';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your BrilliantCV account to manage saved resumes and Pro access.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}

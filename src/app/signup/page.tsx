import type { Metadata } from 'next';
import React from 'react';
import { AuthForm } from '@/components/AuthForm';

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Create a free BrilliantCV account to save multiple resumes in the cloud.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}

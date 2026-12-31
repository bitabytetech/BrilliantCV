'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2, Lock, Mail, User } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { trackEvent } from '@/utils/analytics';

interface AuthFormProps {
  mode: 'login' | 'signup';
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSignup = mode === 'signup';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const endpoint = isSignup ? '/api/auth/register' : '/api/auth/login';
      const payload = isSignup ? { name, email, password } : { email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong.');
        return;
      }

      trackEvent(isSignup ? 'sign_up' : 'login', { method: 'email' });
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl p-8">
        <div className="flex justify-center mb-6">
          <Link href="/" aria-label="BrilliantCV Home">
            <BrandLogo variant="light" size="md" />
          </Link>
        </div>

        <h1 className="text-2xl font-extrabold text-[#0B2B59] text-center">
          {isSignup ? 'Create Your Account' : 'Welcome Back'}
        </h1>
        <p className="text-sm text-[#4B4B4B] text-center mt-1.5">
          {isSignup
            ? 'Save your resumes in the cloud and access Pro templates.'
            : 'Sign in to manage your saved resumes and Pro plan.'}
        </p>

        {error && (
          <div className="mt-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isSignup && (
            <div>
              <label className="block text-xs font-bold text-[#0B2B59] mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-[#087CCB] focus:outline-none focus:ring-2 focus:ring-[#087CCB]/15"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#0B2B59] mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-[#087CCB] focus:outline-none focus:ring-2 focus:ring-[#087CCB]/15"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B2B59] mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-[#087CCB] focus:outline-none focus:ring-2 focus:ring-[#087CCB]/15"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white font-bold text-sm shadow-md shadow-[#FF7900]/20 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Please wait...
              </>
            ) : (
              <>
                {isSignup ? 'Create Free Account' : 'Sign In'}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-[#4B4B4B]">
          {isSignup ? (
            <>
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-[#087CCB] hover:underline">
                Sign In
              </Link>
            </>
          ) : (
            <>
              New to BrilliantCV?{' '}
              <Link href="/signup" className="font-bold text-[#087CCB] hover:underline">
                Create Free Account
              </Link>
            </>
          )}
        </div>
      </div>

      <p className="mt-6 text-xs text-[#4B4B4B]">
        Or{' '}
        <Link href="/builder" className="font-bold text-[#0B2B59] hover:underline">
          continue as guest in the Resume Builder
        </Link>
      </p>
    </div>
  );
}

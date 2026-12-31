'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Crown,
  Edit3,
  FileText,
  Loader2,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { AuthUser } from '@/lib/auth';
import { startRazorpayProCheckout } from '@/utils/razorpayCheckout';
import { trackEvent } from '@/utils/analytics';

interface SavedResumeItem {
  id: string;
  title: string;
  template_id: string;
  updated_at: string;
}

interface DashboardClientProps {
  initialUser: AuthUser | null;
  razorpayConfigured: boolean;
}

export function DashboardClient({ initialUser, razorpayConfigured }: DashboardClientProps) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(initialUser);
  const [resumes, setResumes] = useState<SavedResumeItem[]>([]);
  const [loading, setLoading] = useState(Boolean(initialUser));
  const [creating, setCreating] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    let cancelled = false;
    fetch('/api/resumes')
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled && Array.isArray(d.resumes)) {
          setResumes(d.resumes);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const handleCreateResume = async () => {
    setCreating(true);
    try {
      const res = await fetch('/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: `Resume #${resumes.length + 1}` }),
      });
      const data = await res.json();
      if (res.ok && data.resume) {
        trackEvent('resume_created', { source: 'dashboard' });
        router.push(`/builder?id=${data.resume.id}`);
      } else {
        setStatusMsg(data.error || 'Could not create resume.');
      }
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/resumes/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setResumes((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  const handleUpgrade = () => {
    trackEvent('upgrade_clicked', { source: 'dashboard' });
    startRazorpayProCheckout({
      onRequireLogin: () => router.push('/login'),
      onError: (msg) => setStatusMsg(msg),
      onSuccess: () => {
        trackEvent('purchase', { plan: 'pro_monthly', value: 59, currency: 'INR' });
        setUser((u) => (u ? { ...u, plan: 'pro' } : u));
        setStatusMsg('Pro Plan (₹59/mo) activated! All 10 templates unlocked.');
      },
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <BrandLogo variant="light" size="md" />
        <h1 className="mt-6 text-2xl font-extrabold text-[#0B2B59]">Sign in to view your Dashboard</h1>
        <p className="mt-2 text-sm text-[#4B4B4B] max-w-md">
          Save multiple resumes in the cloud and manage your Pro ₹59/month subscription.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/login"
            className="px-5 py-2.5 rounded-xl bg-[#0B2B59] text-white text-sm font-bold"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2.5 rounded-xl bg-[#FF7900] text-white text-sm font-bold"
          >
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="h-20 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between">
        <Link href="/" aria-label="BrilliantCV Home">
          <BrandLogo variant="light" compactOnMobile size="md" />
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/builder"
            className="px-4 py-2 rounded-xl bg-[#0B2B59] hover:bg-[#087CCB] text-white text-xs sm:text-sm font-bold transition"
          >
            Open Editor
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-[#4B4B4B] cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Account & Plan Banner */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B2B59]">
              Welcome, {user.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#4B4B4B] mt-0.5">{user.email}</p>
          </div>

          <div className="flex items-center gap-3">
            {user.plan === 'pro' ? (
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#087CCB]/15 text-[#0B2B59] text-xs font-extrabold">
                <Crown className="w-4 h-4 text-[#FF7900]" />
                Pro Plan Active
              </span>
            ) : (
              <button
                type="button"
                onClick={handleUpgrade}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
              >
                <Crown className="w-4 h-4" />
                {razorpayConfigured ? 'Upgrade to Pro — ₹59/mo' : 'Pro Plan — ₹59/mo'}
              </button>
            )}
          </div>
        </div>

        {statusMsg && (
          <div className="p-3.5 rounded-xl bg-[#087CCB]/10 border border-[#087CCB]/30 text-xs sm:text-sm font-medium text-[#0B2B59]">
            {statusMsg}
          </div>
        )}

        {/* Saved Resumes */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-[#0B2B59]">Your Saved Resumes</h2>
            <button
              type="button"
              onClick={handleCreateResume}
              disabled={creating}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2B59] hover:bg-[#087CCB] text-white text-xs sm:text-sm font-bold transition cursor-pointer disabled:opacity-60"
            >
              {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              New Resume
            </button>
          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-[#4B4B4B]">Loading your resumes...</div>
          ) : resumes.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
              <FileText className="w-10 h-10 text-[#087CCB] mx-auto mb-3" />
              <h3 className="font-bold text-[#0B2B59]">No cloud resumes yet</h3>
              <p className="text-xs text-[#4B4B4B] mt-1">
                Create your first cloud-saved resume to edit anytime from any device.
              </p>
              <button
                type="button"
                onClick={handleCreateResume}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#FF7900] text-white text-xs font-bold cursor-pointer"
              >
                Create First Resume
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {resumes.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-4 hover:border-[#087CCB] transition"
                >
                  <div>
                    <h3 className="font-bold text-[#0B2B59] truncate">{item.title}</h3>
                    <p className="text-xs text-[#4B4B4B] mt-1 capitalize">
                      Template: {item.template_id.replace(/-/g, ' ')}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <Link
                      href={`/builder?id=${item.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087CCB] hover:underline"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit in Builder
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                      aria-label="Delete resume"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

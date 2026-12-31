'use client';

import React from 'react';
import { Check, Crown, Lock, Sparkles, X } from 'lucide-react';
import { PlanType } from '@/types/resume';

interface PricingModalProps {
  open: boolean;
  onClose: () => void;
  currentPlan: PlanType;
  onUpgradeToPro: () => void;
  onSwitchToFree: () => void;
  blockedTemplateName?: string;
  razorpayConfigured?: boolean;
  onRazorpayUpgrade?: () => void;
}

export function PricingModal({
  open,
  onClose,
  currentPlan,
  onUpgradeToPro,
  onSwitchToFree,
  blockedTemplateName,
  razorpayConfigured = false,
  onRazorpayUpgrade,
}: PricingModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900">
              {blockedTemplateName
                ? `Unlock "${blockedTemplateName}" Download`
                : 'Choose Your BrilliantCV Plan'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
            aria-label="Close pricing modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {blockedTemplateName && (
          <div className="mx-6 mt-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <Lock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-900">
              <span className="font-semibold">Free Preview Active:</span> You can customize and preview{' '}
              <strong>{blockedTemplateName}</strong> for free, but downloading in PDF, DOCX, DOC, or JPG
              requires the <strong>Pro Plan (₹59/month)</strong>.
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-5 p-6">
          {/* Free Plan */}
          <div className="rounded-xl border border-slate-200 p-5 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-wider text-slate-500">Free</span>
                {currentPlan === 'free' && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    Current Plan
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-900">₹0</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Great for getting started quickly.</p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />4 Free ATS-friendly templates
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  Live preview of all 6 Pro templates
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  PDF, DOCX, DOC, JPG export (Free templates)
                </li>
                <li className="flex items-center gap-2 text-slate-400">
                  <X className="w-4 h-4 shrink-0" />
                  Download Pro templates locked
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                onSwitchToFree();
                onClose();
              }}
              disabled={currentPlan === 'free'}
              className="mt-6 w-full py-2.5 rounded-xl text-sm font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition cursor-pointer"
            >
              {currentPlan === 'free' ? 'Active Plan' : 'Switch to Free'}
            </button>
          </div>

          {/* Pro Plan ₹59/mo */}
          <div className="rounded-xl border-2 border-[#FF7900] p-5 flex flex-col justify-between bg-[#0B2B59]/[0.03] relative">
            <span className="absolute -top-3 right-4 px-3 py-0.5 rounded-full bg-[#FF7900] text-white text-xs font-bold shadow-xs">
              Most Popular
            </span>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-wider text-[#FF7900] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Pro Plan
                </span>
                {currentPlan === 'pro' && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#087CCB]/15 text-[#0B2B59]">
                    Active
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-[#0B2B59]">₹59</span>
                <span className="text-sm text-[#4B4B4B]">/ month</span>
              </div>
              <p className="text-xs text-[#4B4B4B] mt-1">
                Cancel anytime • UPI, Cards & Netbanking supported
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#0B2B59]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF7900] shrink-0" />
                  <strong>All 10 Templates</strong> (4 Free + 6 Pro)
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF7900] shrink-0" />
                  Unlimited <strong>PDF, DOCX, DOC, JPG & PNG</strong> downloads
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF7900] shrink-0" />
                  Custom accent colors & typography
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF7900] shrink-0" />
                  Real-time ATS Score & keyword tips
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                if (currentPlan === 'pro') {
                  onClose();
                  return;
                }
                if (razorpayConfigured && onRazorpayUpgrade) {
                  onClose();
                  onRazorpayUpgrade();
                } else {
                  onUpgradeToPro();
                  onClose();
                }
              }}
              className="mt-6 w-full py-2.5 rounded-xl text-sm font-bold bg-[#FF7900] hover:bg-[#e56d00] text-white shadow-md shadow-[#FF7900]/20 transition cursor-pointer"
            >
              {currentPlan === 'pro' ? 'Pro Plan Active ✓' : 'Unlock Pro for ₹59/month'}
            </button>
            <p className="text-[11px] text-center text-slate-500 mt-2">
              {razorpayConfigured
                ? 'Secure Razorpay Checkout • UPI, Cards & Netbanking'
                : 'Demo preview mode: activates Pro instantly until Razorpay keys are added.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

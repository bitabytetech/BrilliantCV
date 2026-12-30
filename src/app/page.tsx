import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Crown,
  Download,
  Eye,
  FileImage,
  FileSpreadsheet,
  FileText,
  Gauge,
  Sparkles,
} from 'lucide-react';
import { TEMPLATES } from '@/data/templates';
import { DEMO_RESUME } from '@/data/demoResume';
import { ResumeRenderer } from '@/components/templates/ResumeRenderer';
import { BrandLogo } from '@/components/BrandLogo';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center" aria-label="BrilliantCV Home">
            <BrandLogo variant="light" compactOnMobile size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#4B4B4B]" aria-label="Primary Navigation">
            <a href="#templates" className="hover:text-[#0B2B59] transition">
              Templates (10)
            </a>
            <a href="#formats" className="hover:text-[#0B2B59] transition">
              Export Formats
            </a>
            <a href="#pricing" className="hover:text-[#0B2B59] transition">
              Pricing (₹59/mo)
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/builder"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B2B59] hover:bg-[#087CCB] text-white text-sm font-bold shadow-sm transition"
            >
              Build Resume Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
            Craft a Job-Winning Resume in Minutes.
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Choose from <strong>10 recruiter-approved templates</strong>, preview paid designs live with
            your own data for free, and export in <strong>PDF, DOCX, DOC, or JPG</strong>.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/builder"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-base font-bold shadow-lg shadow-blue-600/20 transition"
            >
              Start Building Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#templates"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-base font-bold transition"
            >
              Explore 10 Templates
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600" /> 4 Free Templates Forever
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-blue-600" /> Free Live Preview on All Pro Templates
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-amber-600" /> Real-time ATS Score Checker
            </span>
          </div>
        </div>
      </section>

      {/* Export Formats Strip */}
      <section id="formats" className="py-12 px-4 sm:px-6 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            One-Click Export in Every Format Recruiters Ask For
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: <FileText className="w-6 h-6 text-rose-600" />, title: 'PDF (.pdf)', sub: 'Print-ready A4 layout' },
              { icon: <FileSpreadsheet className="w-6 h-6 text-blue-600" />, title: 'Word (.docx)', sub: 'Fully editable document' },
              { icon: <FileText className="w-6 h-6 text-indigo-600" />, title: 'Legacy (.doc)', sub: 'Classic Word format' },
              { icon: <FileImage className="w-6 h-6 text-amber-600" />, title: 'JPG / PNG', sub: 'High-DPI shareable image' },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3.5 shadow-2xs"
              >
                <div className="p-2.5 rounded-lg bg-slate-50">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Showcase */}
      <section id="templates" className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              10 Handcrafted Resume Templates
            </h2>
            <p className="mt-3 text-slate-600">
              4 completely <strong>Free</strong> templates + 6 <strong>Pro (₹59/mo)</strong> templates.
              You can preview every paid template with your real details before upgrading!
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLATES.map((tpl) => (
              <Link
                key={tpl.id}
                href={`/builder?template=${tpl.id}`}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-xl transition overflow-hidden flex flex-col"
              >
                <div className="relative h-72 bg-slate-100 overflow-hidden flex justify-center pt-4">
                  <div className="origin-top scale-[0.30] pointer-events-none select-none shadow-lg">
                    <ResumeRenderer
                      templateId={tpl.id}
                      data={DEMO_RESUME}
                      settings={{
                        accentColor: tpl.defaultAccent,
                        fontFamily: 'sans',
                        fontSize: 'md',
                      }}
                    />
                  </div>

                  <div className="absolute top-3 left-3">
                    {tpl.tier === 'pro' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow">
                        <Crown className="w-3.5 h-3.5" /> PRO • ₹59/mo
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow">
                        FREE
                      </span>
                    )}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition flex justify-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold shadow">
                      {tpl.tier === 'pro' ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-amber-600" /> Preview Free in Editor
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5 text-emerald-600" /> Use & Download Free
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <div className="p-5 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-slate-900">{tpl.name}</h3>
                    <span className="text-xs font-medium text-slate-500">{tpl.category}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5">{tpl.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-3 text-slate-600">
              Start free. Upgrade to Pro for just ₹59/month when you&apos;re ready to download premium templates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Free */}
            <div className="rounded-2xl border border-slate-200 p-7 flex flex-col justify-between bg-slate-50/50">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Free Plan</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-950">₹0</span>
                  <span className="text-slate-500 text-sm">/ month</span>
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  Everything you need to build and export a clean ATS resume.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />4 Free ATS-friendly templates
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    Preview all 6 Pro templates live with your data
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    Download Free templates in PDF, DOCX, DOC, JPG
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    Real-time ATS Score Checker
                  </li>
                </ul>
              </div>

              <Link
                href="/builder"
                className="mt-8 w-full py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm text-center transition"
              >
                Start Free Now
              </Link>
            </div>

            {/* Pro ₹59/mo */}
            <div className="rounded-2xl border-2 border-blue-600 p-7 flex flex-col justify-between bg-blue-50/25 relative shadow-lg">
              <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-blue-600 text-white text-xs font-bold">
                Best Value
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-700 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Pro Plan
                </span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-950">₹59</span>
                  <span className="text-slate-600 text-sm">/ month</span>
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  Unlock all 10 templates and unlimited multi-format downloads.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-800">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    <strong>All 10 Templates</strong> (4 Free + 6 Pro designs)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    Unlimited downloads in <strong>PDF, DOCX, DOC, JPG, PNG</strong>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    Full color & typography customization
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    Cancel anytime • Instant access
                  </li>
                </ul>
              </div>

              <Link
                href="/builder?template=executive-navy"
                className="mt-8 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm text-center shadow-md shadow-blue-600/20 transition"
              >
                Preview Pro Templates & Upgrade
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B2B59] text-white border-t border-[#087CCB]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <BrandLogo variant="dark" size="md" />
            <p className="text-xs text-slate-300">
              Create Professional Resumes. Build Your Future.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-300">
            <a href="#templates" className="hover:text-white transition">Templates</a>
            <a href="#formats" className="hover:text-white transition">Export Formats</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <Link href="/builder" className="hover:text-[#FF7900] transition">Resume Builder</Link>
          </div>

          <div className="text-center md:text-right text-xs text-slate-300 space-y-1">
            <p className="font-bold text-[#FF7900]">A BitaByte Product</p>
            <p>© 2026 BitaByte Technologies. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

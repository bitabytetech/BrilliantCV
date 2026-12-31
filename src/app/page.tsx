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
    <div className="min-h-screen flex flex-col bg-slate-50 text-[#4B4B4B]">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0" aria-label="BrilliantCV Home">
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
              href="/login"
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-sm font-bold text-[#0B2B59] hover:bg-slate-100 transition"
            >
              Sign In
            </Link>
            <Link
              href="/builder"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-sm font-bold shadow-sm transition"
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
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0B2B59] leading-[1.1]">
            Craft a Job-Winning Resume in Minutes.
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-[#4B4B4B] max-w-2xl mx-auto leading-relaxed">
            Choose from <strong className="text-[#0B2B59]">10 recruiter-approved templates</strong>, preview paid designs live with
            your own data for free, and export in <strong className="text-[#0B2B59]">PDF, DOCX, DOC, or JPG</strong>.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/builder"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-base font-bold shadow-lg shadow-[#FF7900]/20 transition"
            >
              Start Building Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#templates"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-[#087CCB] bg-white hover:bg-[#087CCB]/5 text-[#0B2B59] text-base font-bold transition"
            >
              Explore 10 Templates
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#4B4B4B]">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#087CCB]" /> 4 Free Templates Forever
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-[#0B2B59]" /> Free Live Preview on All Pro Templates
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-[#FF7900]" /> Real-time ATS Score Checker
            </span>
          </div>
        </div>
      </section>

      {/* Export Formats Strip */}
      <section id="formats" className="py-12 px-4 sm:px-6 bg-[#0B2B59]/[0.03] border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-[#087CCB] mb-6">
            One-Click Export in Every Format Recruiters Ask For
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: <FileText className="w-6 h-6 text-[#FF7900]" />, title: 'PDF (.pdf)', sub: 'Print-ready A4 layout' },
              { icon: <FileSpreadsheet className="w-6 h-6 text-[#087CCB]" />, title: 'Word (.docx)', sub: 'Fully editable document' },
              { icon: <FileText className="w-6 h-6 text-[#0B2B59]" />, title: 'Legacy (.doc)', sub: 'Classic Word format' },
              { icon: <FileImage className="w-6 h-6 text-[#FF7900]" />, title: 'JPG / PNG', sub: 'High-DPI shareable image' },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3.5 shadow-2xs hover:border-[#087CCB]/50 transition"
              >
                <div className="p-2.5 rounded-lg bg-[#0B2B59]/5">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-sm text-[#0B2B59]">{item.title}</h3>
                  <p className="text-xs text-[#4B4B4B]">{item.sub}</p>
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
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2B59]">
              10 Handcrafted Resume Templates
            </h2>
            <p className="mt-3 text-[#4B4B4B]">
              4 completely <strong className="text-[#087CCB]">Free</strong> templates + 6{' '}
              <strong className="text-[#FF7900]">Pro (₹59/mo)</strong> templates.
              You can preview every paid template with your real details before upgrading!
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLATES.map((tpl) => (
              <Link
                key={tpl.id}
                href={`/builder?template=${tpl.id}`}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#087CCB] hover:shadow-xl transition overflow-hidden flex flex-col"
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
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#FF7900] text-white shadow">
                        <Crown className="w-3.5 h-3.5" /> PRO • ₹59/mo
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#087CCB] text-white shadow">
                        FREE
                      </span>
                    )}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0B2B59]/85 via-[#0B2B59]/35 to-transparent opacity-0 group-hover:opacity-100 transition flex justify-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#0B2B59] text-xs font-bold shadow">
                      {tpl.tier === 'pro' ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#FF7900]" /> Preview Free in Editor
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5 text-[#087CCB]" /> Use & Download Free
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <div className="p-5 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-[#0B2B59]">{tpl.name}</h3>
                    <span className="text-xs font-medium text-[#087CCB]">{tpl.category}</span>
                  </div>
                  <p className="text-xs text-[#4B4B4B] mt-1.5">{tpl.description}</p>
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
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2B59]">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-3 text-[#4B4B4B]">
              Start free. Upgrade to Pro for just ₹59/month when you&apos;re ready to download premium templates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Free */}
            <div className="rounded-2xl border border-slate-200 p-7 flex flex-col justify-between bg-slate-50/70">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#087CCB]">Free Plan</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#0B2B59]">₹0</span>
                  <span className="text-[#4B4B4B] text-sm">/ month</span>
                </div>
                <p className="text-sm text-[#4B4B4B] mt-2">
                  Everything you need to build and export a clean ATS resume.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#4B4B4B]">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#087CCB] shrink-0" />4 Free ATS-friendly templates
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#087CCB] shrink-0" />
                    Preview all 6 Pro templates live with your data
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#087CCB] shrink-0" />
                    Download Free templates in PDF, DOCX, DOC, JPG
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#087CCB] shrink-0" />
                    Real-time ATS Score Checker
                  </li>
                </ul>
              </div>

              <Link
                href="/builder"
                className="mt-8 w-full py-3 rounded-xl border-2 border-[#0B2B59] bg-white hover:bg-[#0B2B59] hover:text-white text-[#0B2B59] font-bold text-sm text-center transition"
              >
                Start Free Now
              </Link>
            </div>

            {/* Pro ₹59/mo */}
            <div className="rounded-2xl border-2 border-[#FF7900] p-7 flex flex-col justify-between bg-[#0B2B59]/[0.03] relative shadow-lg">
              <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-[#FF7900] text-white text-xs font-bold">
                Best Value
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF7900] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Pro Plan
                </span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#0B2B59]">₹59</span>
                  <span className="text-[#4B4B4B] text-sm">/ month</span>
                </div>
                <p className="text-sm text-[#4B4B4B] mt-2">
                  Unlock all 10 templates and unlimited multi-format downloads.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#0B2B59]">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#FF7900] shrink-0" />
                    <strong>All 10 Templates</strong> (4 Free + 6 Pro designs)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#FF7900] shrink-0" />
                    Unlimited downloads in <strong>PDF, DOCX, DOC, JPG, PNG</strong>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#FF7900] shrink-0" />
                    Full color & typography customization
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#FF7900] shrink-0" />
                    Cancel anytime • Instant access
                  </li>
                </ul>
              </div>

              <Link
                href="/builder?template=executive-navy"
                className="mt-8 w-full py-3 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white font-bold text-sm text-center shadow-md shadow-[#FF7900]/25 transition"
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
          <div className="flex flex-col items-center md:items-start gap-2.5">
            <BrandLogo variant="dark" size="lg" />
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

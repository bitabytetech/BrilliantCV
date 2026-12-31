'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  ChevronDown,
  Crown,
  Download,
  FileImage,
  FileSpreadsheet,
  FileText,
  Gauge,
  LayoutGrid,
  Lock,
  Palette,
  Sparkles,
  UserCircle2,
} from 'lucide-react';
import { DEMO_RESUME } from '@/data/demoResume';
import { ACCENT_COLORS, TEMPLATES } from '@/data/templates';
import {
  CustomizationSettings,
  ExportFormat,
  PlanType,
  ResumeData,
  TemplateId,
} from '@/types/resume';
import { calculateAtsScore } from '@/utils/atsScore';
import { exportResume } from '@/utils/exportResume';
import { trackEvent } from '@/utils/analytics';
import { startRazorpayProCheckout } from '@/utils/razorpayCheckout';
import { BrandLogo } from './BrandLogo';
import { ResumeEditorForm } from './ResumeEditorForm';
import { ResumeRenderer } from './templates/ResumeRenderer';
import { TemplateGalleryModal } from './TemplateGalleryModal';
import { PricingModal } from './PricingModal';

const STORAGE_KEYS = {
  DATA: 'brilliantcv_data_v1',
  PLAN: 'brilliantcv_plan_v1',
  TEMPLATE: 'brilliantcv_template_v1',
  SETTINGS: 'brilliantcv_settings_v1',
};

export function BuilderWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTemplateParam = searchParams.get('template') as TemplateId | null;
  const cloudResumeId = searchParams.get('id');

  const [resumeData, setResumeData] = useState<ResumeData>(DEMO_RESUME);
  const [userPlan, setUserPlan] = useState<PlanType>('free');
  const [templateId, setTemplateId] = useState<TemplateId>('classic-ats');
  const [settings, setSettings] = useState<CustomizationSettings>({
    accentColor: '#2563eb',
    fontFamily: 'sans',
    fontSize: 'md',
  });

  const [authUser, setAuthUser] = useState<{ id: string; name: string; plan: PlanType } | null>(null);
  const [razorpayConfigured, setRazorpayConfigured] = useState(false);

  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [blockedTemplateName, setBlockedTemplateName] = useState<string | undefined>(undefined);
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [exporting, setExporting] = useState<ExportFormat | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage + URL param
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedData = localStorage.getItem(STORAGE_KEYS.DATA);
        if (savedData) setResumeData(JSON.parse(savedData));

        const savedPlan = localStorage.getItem(STORAGE_KEYS.PLAN) as PlanType | null;
        if (savedPlan === 'free' || savedPlan === 'pro') setUserPlan(savedPlan);

        const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        if (savedSettings) setSettings(JSON.parse(savedSettings));

        const savedTpl = localStorage.getItem(STORAGE_KEYS.TEMPLATE) as TemplateId | null;
        if (
          initialTemplateParam &&
          TEMPLATES.some((t) => t.id === initialTemplateParam)
        ) {
          setTemplateId(initialTemplateParam);
          const found = TEMPLATES.find((t) => t.id === initialTemplateParam);
          if (found) {
            setSettings((prev) => ({ ...prev, accentColor: found.defaultAccent }));
          }
        } else if (savedTpl && TEMPLATES.some((t) => t.id === savedTpl)) {
          setTemplateId(savedTpl);
        }
      } catch {
        // ignore storage errors
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, [initialTemplateParam]);

  // Sync auth session & cloud resume if ?id= is present
  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then(async (d) => {
        if (cancelled) return;
        setRazorpayConfigured(Boolean(d.razorpayConfigured));
        if (d.user) {
          setAuthUser(d.user);
          setUserPlan(d.user.plan);
          if (cloudResumeId) {
            const res = await fetch(`/api/resumes/${cloudResumeId}`);
            if (res.ok) {
              const rData = await res.json();
              if (!cancelled && rData.resume) {
                setResumeData(rData.resume.data);
                setTemplateId(rData.resume.template_id);
                setSettings(rData.resume.settings);
              }
            }
          }
        }
      })
      .catch(() => {
        // offline/guest fallback
      });
    return () => {
      cancelled = true;
    };
  }, [cloudResumeId]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(resumeData));
      localStorage.setItem(STORAGE_KEYS.PLAN, userPlan);
      localStorage.setItem(STORAGE_KEYS.TEMPLATE, templateId);
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }

    if (!authUser || !cloudResumeId) return;
    const timer = setTimeout(() => {
      fetch(`/api/resumes/${cloudResumeId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: resumeData.personal.fullName
            ? `${resumeData.personal.fullName} Resume`
            : resumeData.title,
          templateId,
          data: resumeData,
          settings,
        }),
      }).catch(() => {});
    }, 900);

    return () => clearTimeout(timer);
  }, [resumeData, userPlan, templateId, settings, hydrated, authUser, cloudResumeId]);

  const selectedTemplate = useMemo(
    () => TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0],
    [templateId]
  );

  const isDownloadLocked = userPlan === 'free' && selectedTemplate.tier === 'pro';
  const ats = useMemo(() => calculateAtsScore(resumeData), [resumeData]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleSelectTemplate = (id: TemplateId) => {
    setTemplateId(id);
    const tpl = TEMPLATES.find((t) => t.id === id);
    if (tpl) {
      setSettings((prev) => ({ ...prev, accentColor: tpl.defaultAccent }));
      trackEvent('template_selected', {
        template_id: tpl.id,
        template_tier: tpl.tier,
      });
    }
  };

  const handleExport = async (format: ExportFormat) => {
    setDownloadMenuOpen(false);
    if (isDownloadLocked) {
      trackEvent('upgrade_clicked', {
        source: 'download_lock',
        template_id: selectedTemplate.id,
      });
      setBlockedTemplateName(selectedTemplate.name);
      setPricingOpen(true);
      return;
    }

    try {
      setExporting(format);
      await exportResume(format, resumeData, 'resume-a4-canvas');
      trackEvent('resume_downloaded', {
        format,
        template_id: selectedTemplate.id,
        template_tier: selectedTemplate.tier,
        plan: userPlan,
      });
      showToast(`Downloaded ${format.toUpperCase()} successfully!`);
    } catch (err) {
      console.error(err);
      showToast(`Failed to export ${format.toUpperCase()}. Please try again.`);
    } finally {
      setExporting(null);
    }
  };

  const exportOptions: { format: ExportFormat; label: string; desc: string; icon: React.ReactNode }[] = [
    { format: 'pdf', label: 'PDF Document (.pdf)', desc: 'Best for job portals & printing', icon: <FileText className="w-4 h-4 text-rose-600" /> },
    { format: 'docx', label: 'Word Document (.docx)', desc: 'Editable Microsoft Word file', icon: <FileSpreadsheet className="w-4 h-4 text-blue-600" /> },
    { format: 'doc', label: 'Legacy Word (.doc)', desc: 'Compatible with older Word apps', icon: <FileText className="w-4 h-4 text-indigo-600" /> },
    { format: 'jpg', label: 'JPG Image (.jpg)', desc: 'High-res image for WhatsApp/sharing', icon: <FileImage className="w-4 h-4 text-amber-600" /> },
    { format: 'png', label: 'PNG Image (.png)', desc: 'Lossless crisp image', icon: <FileImage className="w-4 h-4 text-emerald-600" /> },
  ];

  return (
    <div className="h-screen flex flex-col bg-slate-100 overflow-hidden">
      {/* Top Navbar */}
      <header className="h-16 bg-white border-b border-slate-200 px-4 flex items-center justify-between gap-3 shrink-0 z-30">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center shrink-0" aria-label="BrilliantCV Home">
            <BrandLogo variant="light" compactOnMobile size="sm" />
          </Link>

          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B2B59]/5 text-xs font-semibold text-[#0B2B59]" title={ats.tips.join(' • ') || 'Great ATS score!'}>
            <Gauge className={`w-3.5 h-3.5 ${ats.score >= 80 ? 'text-[#087CCB]' : 'text-[#FF7900]'}`} />
            <span>ATS Score: {ats.score}/100</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Template Picker */}
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-[#087CCB] text-xs font-semibold text-[#0B2B59] transition cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#087CCB]" />
            <span className="hidden sm:inline">{selectedTemplate.name}</span>
            <span className="sm:hidden">Templates</span>
            {selectedTemplate.tier === 'pro' && (
              <span className="px-1.5 py-0.5 rounded bg-[#FF7900]/15 text-[#FF7900] text-[10px] font-bold">
                PRO
              </span>
            )}
          </button>

          {/* Customize Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setCustomizeOpen((v) => !v);
                setDownloadMenuOpen(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-[#087CCB] text-xs font-semibold text-[#0B2B59] transition cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-[#087CCB]" />
              <span className="hidden sm:inline">Style</span>
            </button>

            {customizeOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white shadow-xl border border-slate-200 p-4 z-40 space-y-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B4B4B] mb-2">Accent Color</p>
                  <div className="flex flex-wrap gap-2">
                    {ACCENT_COLORS.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => setSettings((s) => ({ ...s, accentColor: c.value }))}
                        className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                          settings.accentColor === c.value ? 'border-[#0B2B59] scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: c.value }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B4B4B] mb-1.5">Font Family</p>
                  <div className="grid grid-cols-3 gap-1.5 text-xs font-semibold">
                    {(['sans', 'serif', 'mono'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setSettings((s) => ({ ...s, fontFamily: f }))}
                        className={`py-1.5 rounded-lg border capitalize cursor-pointer ${
                          settings.fontFamily === f
                            ? 'bg-[#0B2B59] text-white border-[#0B2B59]'
                            : 'bg-white text-[#4B4B4B] border-slate-200'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Plan Badge */}
          <button
            type="button"
            onClick={() => {
              setBlockedTemplateName(undefined);
              setPricingOpen(true);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              userPlan === 'pro'
                ? 'bg-[#087CCB]/15 text-[#0B2B59] hover:bg-[#087CCB]/25'
                : 'bg-[#FF7900]/10 text-[#FF7900] border border-[#FF7900]/30 hover:bg-[#FF7900]/20'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>{userPlan === 'pro' ? 'Pro Active' : 'Upgrade ₹59/mo'}</span>
          </button>

          {/* Account / Dashboard */}
          <Link
            href={authUser ? '/dashboard' : '/login'}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-[#087CCB] text-xs font-semibold text-[#0B2B59] transition"
          >
            <UserCircle2 className="w-3.5 h-3.5 text-[#087CCB]" />
            <span>{authUser ? 'Dashboard' : 'Sign In'}</span>
          </Link>

          {/* Download Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setDownloadMenuOpen((v) => !v);
                setCustomizeOpen(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white shadow-xs transition cursor-pointer ${
                isDownloadLocked
                  ? 'bg-[#FF7900] hover:bg-[#e56d00]'
                  : 'bg-[#0B2B59] hover:bg-[#087CCB]'
              }`}
            >
              {isDownloadLocked ? <Lock className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
              <span>{exporting ? `Exporting ${exporting.toUpperCase()}...` : 'Download'}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {downloadMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white shadow-xl border border-slate-200 py-1.5 z-40">
                {isDownloadLocked && (
                  <div className="px-3.5 py-2 bg-amber-50 border-b border-amber-100 text-[11px] text-amber-900 font-medium">
                    Pro template selected. Upgrade to ₹59/mo to unlock downloads.
                  </div>
                )}
                {exportOptions.map((opt) => (
                  <button
                    key={opt.format}
                    type="button"
                    onClick={() => handleExport(opt.format)}
                    className="w-full px-3.5 py-2.5 text-left hover:bg-slate-50 flex items-center gap-3 transition cursor-pointer"
                  >
                    {opt.icon}
                    <div className="flex-1">
                      <p className="text-xs font-bold text-slate-900">{opt.label}</p>
                      <p className="text-[10.5px] text-slate-500">{opt.desc}</p>
                    </div>
                    {isDownloadLocked && <Lock className="w-3.5 h-3.5 text-amber-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Edit / Preview Switcher */}
      <div className="lg:hidden grid grid-cols-2 bg-white border-b border-slate-200 text-xs font-bold">
        <button
          type="button"
          onClick={() => setMobilePane('edit')}
          className={`py-2.5 border-b-2 ${
            mobilePane === 'edit' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500'
          }`}
        >
          1. Edit Details
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('preview')}
          className={`py-2.5 border-b-2 ${
            mobilePane === 'preview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500'
          }`}
        >
          2. Live Preview
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 grid lg:grid-cols-12 overflow-hidden">
        {/* Left: Form Editor */}
        <div
          className={`lg:col-span-5 xl:col-span-4 h-full overflow-hidden ${
            mobilePane === 'edit' ? 'block' : 'hidden lg:block'
          }`}
        >
          <ResumeEditorForm data={resumeData} onChange={setResumeData} />
        </div>

        {/* Right: Live A4 Preview */}
        <div
          className={`lg:col-span-7 xl:col-span-8 h-full overflow-y-auto bg-slate-200/70 p-4 md:p-8 flex flex-col items-center ${
            mobilePane === 'preview' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Preview Lock Banner for Free Users viewing Paid Templates */}
          {isDownloadLocked && (
            <div className="w-full max-w-[794px] mb-4 px-4 py-3 rounded-xl bg-[#0B2B59] text-white flex flex-wrap items-center justify-between gap-3 shadow-lg">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <Sparkles className="w-4 h-4 text-[#FF7900] shrink-0" />
                <span>
                  <strong>Free Preview Mode:</strong> You&apos;re previewing{' '}
                  <span className="text-[#FF7900] font-semibold">{selectedTemplate.name}</span>.
                  Upgrade to download in PDF, DOCX, DOC & JPG.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBlockedTemplateName(selectedTemplate.name);
                  setPricingOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#FF7900] hover:bg-[#e56d00] text-white text-xs font-extrabold transition cursor-pointer shrink-0"
              >
                Unlock for ₹59/mo
              </button>
            </div>
          )}

          {/* Scaled A4 Wrapper */}
          <div className="origin-top scale-[0.46] sm:scale-[0.68] md:scale-[0.82] xl:scale-95 transition-transform">
            <ResumeRenderer
              templateId={templateId}
              data={resumeData}
              settings={settings}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      <TemplateGalleryModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        selectedTemplateId={templateId}
        onSelectTemplate={handleSelectTemplate}
        userPlan={userPlan}
        resumeData={resumeData}
        settings={settings}
      />

      <PricingModal
        open={pricingOpen}
        onClose={() => setPricingOpen(false)}
        currentPlan={userPlan}
        blockedTemplateName={blockedTemplateName}
        razorpayConfigured={razorpayConfigured}
        onRazorpayUpgrade={() => {
          startRazorpayProCheckout({
            onRequireLogin: () => {
              showToast('Please sign in first to upgrade to Pro.');
              router.push('/login');
            },
            onError: (msg) => showToast(msg),
            onSuccess: () => {
              setUserPlan('pro');
              trackEvent('purchase', {
                plan: 'pro_monthly',
                value: 59,
                currency: 'INR',
              });
              showToast('Payment verified! Pro Plan (₹59/mo) activated.');
            },
          });
        }}
        onUpgradeToPro={() => {
          setUserPlan('pro');
          trackEvent('purchase', {
            plan: 'pro_monthly',
            value: 59,
            currency: 'INR',
          });
          showToast('Pro Plan (₹59/mo) activated! All 10 templates & exports unlocked.');
        }}
        onSwitchToFree={() => {
          setUserPlan('free');
          showToast('Switched to Free Plan.');
        }}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

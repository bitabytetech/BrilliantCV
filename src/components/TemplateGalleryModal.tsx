'use client';

import React from 'react';
import { Check, Crown, Eye, X } from 'lucide-react';
import { TEMPLATES } from '@/data/templates';
import { CustomizationSettings, PlanType, ResumeData, TemplateId } from '@/types/resume';
import { ResumeRenderer } from './templates/ResumeRenderer';

interface TemplateGalleryModalProps {
  open: boolean;
  onClose: () => void;
  selectedTemplateId: TemplateId;
  onSelectTemplate: (id: TemplateId) => void;
  userPlan: PlanType;
  resumeData: ResumeData;
  settings: CustomizationSettings;
}

export function TemplateGalleryModal({
  open,
  onClose,
  selectedTemplateId,
  onSelectTemplate,
  userPlan,
  resumeData,
  settings,
}: TemplateGalleryModalProps) {
  const [filter, setFilter] = React.useState<'all' | 'free' | 'pro'>('all');

  if (!open) return null;

  const filtered = TEMPLATES.filter((t) => (filter === 'all' ? true : t.tier === filter));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Choose a Resume Template (10 Templates)</h2>
            <p className="text-xs text-slate-500">
              Preview any Pro template with your live data for free. Upgrade to ₹59/mo to download Pro templates.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold">
              {(['all', 'free', 'pro'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 rounded-md transition cursor-pointer ${
                    filter === tab
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'all' ? 'All (10)' : tab === 'free' ? 'Free (4)' : 'Pro ₹59 (6)'}
                </button>
              ))}
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
              aria-label="Close templates"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-slate-100/70">
          {filtered.map((tpl) => {
            const isSelected = tpl.id === selectedTemplateId;
            const isPro = tpl.tier === 'pro';

            return (
              <div
                key={tpl.id}
                onClick={() => {
                  onSelectTemplate(tpl.id);
                  onClose();
                }}
                className={`group rounded-xl bg-white border-2 transition cursor-pointer overflow-hidden flex flex-col ${
                  isSelected
                    ? 'border-blue-600 ring-4 ring-blue-600/10'
                    : 'border-slate-200 hover:border-blue-400'
                }`}
              >
                {/* Live scaled thumbnail */}
                <div className="relative h-64 bg-slate-200/60 overflow-hidden flex justify-center pt-3">
                  <div className="origin-top scale-[0.27] pointer-events-none select-none shadow-lg">
                    <ResumeRenderer
                      templateId={tpl.id}
                      data={resumeData}
                      settings={{ ...settings, accentColor: tpl.defaultAccent }}
                    />
                  </div>

                  {/* Tier badge */}
                  <div className="absolute top-2.5 left-2.5">
                    {isPro ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-white shadow-xs">
                        <Crown className="w-3 h-3" /> PRO ₹59
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600 text-white shadow-xs">
                        FREE
                      </span>
                    )}
                  </div>

                  {isSelected && (
                    <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shadow">
                      <Check className="w-4 h-4" />
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-900/75 via-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition flex justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-slate-900 text-xs font-bold shadow">
                      <Eye className="w-3.5 h-3.5" />
                      {isPro && userPlan === 'free' ? 'Preview Free' : 'Use Template'}
                    </span>
                  </div>
                </div>

                <div className="p-4 border-t border-slate-100 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-slate-900">{tpl.name}</h3>
                      <span className="text-[11px] font-medium text-slate-500">{tpl.category}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{tpl.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { CustomizationSettings, ResumeData, TemplateId } from '@/types/resume';
import {
  ClassicAtsTemplate,
  MinimalCleanTemplate,
  ModernSlateTemplate,
  CampusStarterTemplate,
} from './FreeTemplates';
import {
  ExecutiveNavyTemplate,
  TechTerminalTemplate,
  CreativeCoralTemplate,
  EditorialSerifTemplate,
  CompactProTemplate,
  GradientHorizonTemplate,
} from './ProTemplates';

interface ResumeRendererProps {
  templateId: TemplateId;
  data: ResumeData;
  settings: CustomizationSettings;
}

export function ResumeRenderer({ templateId, data, settings }: ResumeRendererProps) {
  const fontClass =
    settings.fontFamily === 'serif'
      ? 'font-serif'
      : settings.fontFamily === 'mono'
      ? 'font-mono'
      : 'font-sans';

  const scaleClass =
    settings.fontSize === 'sm'
      ? 'text-[92%]'
      : settings.fontSize === 'lg'
      ? 'text-[106%]'
      : 'text-[100%]';

  const renderTemplate = () => {
    switch (templateId) {
      case 'classic-ats':
        return <ClassicAtsTemplate data={data} accent={settings.accentColor} />;
      case 'minimal-clean':
        return <MinimalCleanTemplate data={data} accent={settings.accentColor} />;
      case 'modern-slate':
        return <ModernSlateTemplate data={data} accent={settings.accentColor} />;
      case 'campus-starter':
        return <CampusStarterTemplate data={data} accent={settings.accentColor} />;
      case 'executive-navy':
        return <ExecutiveNavyTemplate data={data} accent={settings.accentColor} />;
      case 'tech-terminal':
        return <TechTerminalTemplate data={data} accent={settings.accentColor} />;
      case 'creative-coral':
        return <CreativeCoralTemplate data={data} accent={settings.accentColor} />;
      case 'editorial-serif':
        return <EditorialSerifTemplate data={data} accent={settings.accentColor} />;
      case 'compact-pro':
        return <CompactProTemplate data={data} accent={settings.accentColor} />;
      case 'gradient-horizon':
        return <GradientHorizonTemplate data={data} accent={settings.accentColor} />;
      default:
        return <ClassicAtsTemplate data={data} accent={settings.accentColor} />;
    }
  };

  return (
    <div
      id="resume-a4-canvas"
      className={`w-[794px] min-h-[1123px] bg-white shadow-xl ${fontClass} ${scaleClass}`}
    >
      {renderTemplate()}
    </div>
  );
}

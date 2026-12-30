import React, { Suspense } from 'react';
import { BuilderWorkspace } from '@/components/BuilderWorkspace';

export const metadata = {
  title: 'Resume Builder — BrilliantCV',
  description: 'Build and customize your resume live, preview 10 templates, and export to PDF, DOCX, DOC, or JPG.',
};

export default function BuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center bg-slate-50 text-slate-600 text-sm font-medium">
          Loading BrilliantCV Editor...
        </div>
      }
    >
      <BuilderWorkspace />
    </Suspense>
  );
}

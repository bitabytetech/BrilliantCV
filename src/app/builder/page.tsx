import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { BuilderWorkspace } from '@/components/BuilderWorkspace';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Resume Builder – Create & Download Your CV',
  description:
    'Build and customize your ATS-friendly resume live with BrilliantCV. Preview 10 Free and Pro templates and export to PDF, DOCX, DOC, or JPG.',
  alternates: {
    canonical: '/builder',
  },
  openGraph: {
    title: 'Resume Builder – Create & Download Your CV | BrilliantCV',
    description:
      'Build and customize your ATS-friendly resume live with BrilliantCV. Preview 10 Free and Pro templates and export to PDF, DOCX, DOC, or JPG.',
    url: 'https://brilliantcv.bitabyte.in/builder',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume Builder – Create & Download Your CV | BrilliantCV',
    description:
      'Build and customize your ATS-friendly resume live with BrilliantCV. Preview 10 Free and Pro templates and export to PDF, DOCX, DOC, or JPG.',
    images: ['/og-image.png'],
  },
};

export default function BuilderPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://brilliantcv.bitabyte.in/' },
          { name: 'Resume Builder', url: 'https://brilliantcv.bitabyte.in/builder' },
        ]}
      />
      <Suspense
        fallback={
          <div className="h-screen flex items-center justify-center bg-slate-50 text-slate-600 text-sm font-medium">
            Loading BrilliantCV Editor...
          </div>
        }
      >
        <BuilderWorkspace />
      </Suspense>
    </>
  );
}

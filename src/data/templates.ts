import { TemplateMeta } from '@/types/resume';

export const TEMPLATES: TemplateMeta[] = [
  // 4 FREE TEMPLATES
  {
    id: 'classic-ats',
    name: 'ATS Classic',
    tier: 'free',
    category: 'ATS-Friendly',
    description: 'Clean single-column layout engineered to pass every Applicant Tracking System.',
    defaultAccent: '#1e293b',
    badge: 'Most Popular',
  },
  {
    id: 'minimal-clean',
    name: 'Minimal Clean',
    tier: 'free',
    category: 'Minimalist',
    description: 'Generous whitespace and crisp Swiss typography for effortless readability.',
    defaultAccent: '#0f172a',
  },
  {
    id: 'modern-slate',
    name: 'Modern Slate',
    tier: 'free',
    category: 'Modern',
    description: 'Balanced contemporary structure with a subtle accent header and clean dividers.',
    defaultAccent: '#2563eb',
  },
  {
    id: 'campus-starter',
    name: 'Campus Starter',
    tier: 'free',
    category: 'Student / Fresher',
    description: 'Highlights education, projects, and technical skills up front for fresh graduates.',
    defaultAccent: '#0d9488',
  },

  // 6 PAID (PRO ₹59/mo) TEMPLATES
  {
    id: 'executive-navy',
    name: 'Executive Navy',
    tier: 'pro',
    category: 'Executive',
    description: 'Authoritative two-column sidebar layout crafted for senior leaders and managers.',
    defaultAccent: '#1e3a8a',
    badge: 'Pro Pick',
  },
  {
    id: 'tech-terminal',
    name: 'Tech Engineer',
    tier: 'pro',
    category: 'Software & Tech',
    description: 'Developer-focused layout with structured skill pills, GitHub links, and project cards.',
    defaultAccent: '#0284c7',
  },
  {
    id: 'creative-coral',
    name: 'Creative Studio',
    tier: 'pro',
    category: 'Design & Product',
    description: 'Bold editorial split layout with expressive accents for designers and marketers.',
    defaultAccent: '#e11d48',
  },
  {
    id: 'editorial-serif',
    name: 'Editorial Serif',
    tier: 'pro',
    category: 'Editorial',
    description: 'Refined serif headings and magazine-grade spacing for consultants and analysts.',
    defaultAccent: '#92400e',
  },
  {
    id: 'compact-pro',
    name: 'Compact 2-Column',
    tier: 'pro',
    category: 'High-Density',
    description: 'Fits rich career history onto a single A4 page without sacrificing visual clarity.',
    defaultAccent: '#4338ca',
  },
  {
    id: 'gradient-horizon',
    name: 'Horizon Pro',
    tier: 'pro',
    category: 'Modern Executive',
    description: 'Sleek banner header with timeline markers and polished section cards.',
    defaultAccent: '#0f766e',
    badge: 'New',
  },
];

export const ACCENT_COLORS = [
  { name: 'Slate', value: '#1e293b' },
  { name: 'Royal Blue', value: '#2563eb' },
  { name: 'Teal', value: '#0d9488' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Indigo', value: '#4338ca' },
  { name: 'Crimson', value: '#e11d48' },
  { name: 'Amber', value: '#b45309' },
];

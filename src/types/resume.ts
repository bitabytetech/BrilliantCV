export type PlanType = 'free' | 'pro';

export type TemplateId =
  | 'classic-ats'
  | 'minimal-clean'
  | 'modern-slate'
  | 'campus-starter'
  | 'executive-navy'
  | 'tech-terminal'
  | 'creative-coral'
  | 'editorial-serif'
  | 'compact-pro'
  | 'gradient-horizon';

export type ExportFormat = 'pdf' | 'docx' | 'doc' | 'jpg' | 'png';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tech: string;
  link: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface ResumeData {
  title: string;
  personal: {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    linkedin: string;
    github: string;
    summary: string;
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
}

export interface CustomizationSettings {
  accentColor: string;
  fontFamily: 'sans' | 'serif' | 'mono';
  fontSize: 'sm' | 'md' | 'lg';
}

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  tier: PlanType;
  category: string;
  description: string;
  defaultAccent: string;
  badge?: string;
}

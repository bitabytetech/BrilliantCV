'use client';

import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';
import { ResumeData } from '@/types/resume';
import { DEMO_RESUME, EMPTY_RESUME } from '@/data/demoResume';

interface ResumeEditorFormProps {
  data: ResumeData;
  onChange: (next: ResumeData) => void;
}

type SectionTab = 'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'certs';

export function ResumeEditorForm({ data, onChange }: ResumeEditorFormProps) {
  const [activeTab, setActiveTab] = useState<SectionTab>('personal');

  const updatePersonal = (field: keyof ResumeData['personal'], value: string) => {
    onChange({
      ...data,
      personal: { ...data.personal, [field]: value },
    });
  };

  const tabs: { id: SectionTab; label: string; icon: React.ReactNode }[] = [
    { id: 'personal', label: 'Personal', icon: <User className="w-3.5 h-3.5" /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { id: 'skills', label: 'Skills', icon: <Wrench className="w-3.5 h-3.5" /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-3.5 h-3.5" /> },
    { id: 'certs', label: 'Certs', icon: <Award className="w-3.5 h-3.5" /> },
  ];

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15';
  const labelClass = 'block text-xs font-semibold text-slate-600 mb-1';

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Quick actions */}
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50/70">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Resume Content
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(DEMO_RESUME)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 transition cursor-pointer"
          >
            <Sparkles className="w-3 h-3" /> Load Demo
          </button>
          <button
            type="button"
            onClick={() => onChange(EMPTY_RESUME)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Clear
          </button>
        </div>
      </div>

      {/* Section tabs */}
      <div className="px-3 py-2 border-b border-slate-200 flex gap-1 overflow-x-auto bg-white">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              activeTab === t.id
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'personal' && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  className={inputClass}
                  value={data.personal.fullName}
                  onChange={(e) => updatePersonal('fullName', e.target.value)}
                  placeholder="Aarav Sharma"
                />
              </div>
              <div>
                <label className={labelClass}>Job Title</label>
                <input
                  className={inputClass}
                  value={data.personal.jobTitle}
                  onChange={(e) => updatePersonal('jobTitle', e.target.value)}
                  placeholder="Full Stack Developer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Email</label>
                <input
                  className={inputClass}
                  value={data.personal.email}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                  placeholder="aarav@example.com"
                />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  className={inputClass}
                  value={data.personal.phone}
                  onChange={(e) => updatePersonal('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Location</label>
                <input
                  className={inputClass}
                  value={data.personal.location}
                  onChange={(e) => updatePersonal('location', e.target.value)}
                  placeholder="Bengaluru, India"
                />
              </div>
              <div>
                <label className={labelClass}>Website / Portfolio</label>
                <input
                  className={inputClass}
                  value={data.personal.website}
                  onChange={(e) => updatePersonal('website', e.target.value)}
                  placeholder="aarav.dev"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>LinkedIn</label>
                <input
                  className={inputClass}
                  value={data.personal.linkedin}
                  onChange={(e) => updatePersonal('linkedin', e.target.value)}
                  placeholder="linkedin.com/in/aarav"
                />
              </div>
              <div>
                <label className={labelClass}>GitHub</label>
                <input
                  className={inputClass}
                  value={data.personal.github}
                  onChange={(e) => updatePersonal('github', e.target.value)}
                  placeholder="github.com/aarav"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Professional Summary</label>
              <textarea
                rows={4}
                className={inputClass}
                value={data.personal.summary}
                onChange={(e) => updatePersonal('summary', e.target.value)}
                placeholder="Write a concise 2–3 sentence summary highlighting your impact and skills..."
              />
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-4">
            {data.experience.map((exp, idx) => (
              <div key={exp.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Role #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        experience: data.experience.filter((e) => e.id !== exp.id),
                      })
                    }
                    className="text-rose-500 hover:text-rose-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    className={inputClass}
                    placeholder="Job Title"
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[idx] = { ...exp, role: e.target.value };
                      onChange({ ...data, experience: next });
                    }}
                  />
                  <input
                    className={inputClass}
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[idx] = { ...exp, company: e.target.value };
                      onChange({ ...data, experience: next });
                    }}
                  />
                  <input
                    className={inputClass}
                    placeholder="Start Date (e.g. Jan 2024)"
                    value={exp.startDate}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[idx] = { ...exp, startDate: e.target.value };
                      onChange({ ...data, experience: next });
                    }}
                  />
                  <input
                    className={inputClass}
                    placeholder="End Date (or Present)"
                    value={exp.current ? 'Present' : exp.endDate}
                    onChange={(e) => {
                      const next = [...data.experience];
                      const val = e.target.value;
                      next[idx] = {
                        ...exp,
                        endDate: val,
                        current: val.toLowerCase() === 'present',
                      };
                      onChange({ ...data, experience: next });
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Key Achievements (one per line)</label>
                  <textarea
                    rows={3}
                    className={inputClass}
                    value={exp.highlights.join('\n')}
                    onChange={(e) => {
                      const next = [...data.experience];
                      next[idx] = { ...exp, highlights: e.target.value.split('\n') };
                      onChange({ ...data, experience: next });
                    }}
                    placeholder="Built X reducing latency by 40%..."
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  experience: [
                    ...data.experience,
                    {
                      id: `exp-${Date.now()}`,
                      role: 'Software Engineer',
                      company: 'Company Name',
                      location: 'India',
                      startDate: 'Jan 2024',
                      endDate: 'Present',
                      current: true,
                      highlights: ['Delivered high-impact product features.'],
                    },
                  ],
                })
              }
              className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Experience
            </button>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="space-y-4">
            {data.education.map((edu, idx) => (
              <div key={edu.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Education #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        education: data.education.filter((e) => e.id !== edu.id),
                      })
                    }
                    className="text-rose-500 hover:text-rose-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  className={inputClass}
                  placeholder="Degree (e.g. B.Tech Computer Science)"
                  value={edu.degree}
                  onChange={(e) => {
                    const next = [...data.education];
                    next[idx] = { ...edu, degree: e.target.value };
                    onChange({ ...data, education: next });
                  }}
                />
                <input
                  className={inputClass}
                  placeholder="School / University"
                  value={edu.school}
                  onChange={(e) => {
                    const next = [...data.education];
                    next[idx] = { ...edu, school: e.target.value };
                    onChange({ ...data, education: next });
                  }}
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    className={inputClass}
                    placeholder="Start"
                    value={edu.startDate}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[idx] = { ...edu, startDate: e.target.value };
                      onChange({ ...data, education: next });
                    }}
                  />
                  <input
                    className={inputClass}
                    placeholder="End"
                    value={edu.endDate}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[idx] = { ...edu, endDate: e.target.value };
                      onChange({ ...data, education: next });
                    }}
                  />
                  <input
                    className={inputClass}
                    placeholder="GPA / %"
                    value={edu.gpa}
                    onChange={(e) => {
                      const next = [...data.education];
                      next[idx] = { ...edu, gpa: e.target.value };
                      onChange({ ...data, education: next });
                    }}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  education: [
                    ...data.education,
                    {
                      id: `edu-${Date.now()}`,
                      degree: 'B.Tech in Computer Science',
                      school: 'University Name',
                      location: 'India',
                      startDate: '2020',
                      endDate: '2024',
                      gpa: '8.5 CGPA',
                    },
                  ],
                })
              }
              className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Education
            </button>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-4">
            {data.skills.map((group, idx) => (
              <div key={group.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <input
                    className={inputClass}
                    placeholder="Category (e.g. Frontend)"
                    value={group.category}
                    onChange={(e) => {
                      const next = [...data.skills];
                      next[idx] = { ...group, category: e.target.value };
                      onChange({ ...data, skills: next });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        skills: data.skills.filter((s) => s.id !== group.id),
                      })
                    }
                    className="text-rose-500 hover:text-rose-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  className={inputClass}
                  placeholder="Comma-separated skills (React, TypeScript, Node.js)"
                  value={group.items.join(', ')}
                  onChange={(e) => {
                    const next = [...data.skills];
                    next[idx] = {
                      ...group,
                      items: e.target.value.split(',').map((s) => s.trim()),
                    };
                    onChange({ ...data, skills: next });
                  }}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  skills: [
                    ...data.skills,
                    { id: `skill-${Date.now()}`, category: 'Technical Skills', items: ['React', 'Next.js'] },
                  ],
                })
              }
              className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Skill Group
            </button>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-4">
            {data.projects.map((proj, idx) => (
              <div key={proj.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Project #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        projects: data.projects.filter((p) => p.id !== proj.id),
                      })
                    }
                    className="text-rose-500 hover:text-rose-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  className={inputClass}
                  placeholder="Project Name"
                  value={proj.name}
                  onChange={(e) => {
                    const next = [...data.projects];
                    next[idx] = { ...proj, name: e.target.value };
                    onChange({ ...data, projects: next });
                  }}
                />
                <input
                  className={inputClass}
                  placeholder="Tech Stack (e.g. Next.js, Tailwind, Stripe)"
                  value={proj.tech}
                  onChange={(e) => {
                    const next = [...data.projects];
                    next[idx] = { ...proj, tech: e.target.value };
                    onChange({ ...data, projects: next });
                  }}
                />
                <textarea
                  rows={2}
                  className={inputClass}
                  placeholder="Short description & impact"
                  value={proj.description}
                  onChange={(e) => {
                    const next = [...data.projects];
                    next[idx] = { ...proj, description: e.target.value };
                    onChange({ ...data, projects: next });
                  }}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  projects: [
                    ...data.projects,
                    {
                      id: `proj-${Date.now()}`,
                      name: 'New Project',
                      tech: 'Next.js, TypeScript',
                      link: '',
                      description: 'Describe what you built and the result achieved.',
                    },
                  ],
                })
              }
              className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Project
            </button>
          </div>
        )}

        {activeTab === 'certs' && (
          <div className="space-y-4">
            {data.certifications.map((cert, idx) => (
              <div key={cert.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Certification #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        certifications: data.certifications.filter((c) => c.id !== cert.id),
                      })
                    }
                    className="text-rose-500 hover:text-rose-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  className={inputClass}
                  placeholder="Certification Name"
                  value={cert.name}
                  onChange={(e) => {
                    const next = [...data.certifications];
                    next[idx] = { ...cert, name: e.target.value };
                    onChange({ ...data, certifications: next });
                  }}
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className={inputClass}
                    placeholder="Issuer"
                    value={cert.issuer}
                    onChange={(e) => {
                      const next = [...data.certifications];
                      next[idx] = { ...cert, issuer: e.target.value };
                      onChange({ ...data, certifications: next });
                    }}
                  />
                  <input
                    className={inputClass}
                    placeholder="Year"
                    value={cert.date}
                    onChange={(e) => {
                      const next = [...data.certifications];
                      next[idx] = { ...cert, date: e.target.value };
                      onChange({ ...data, certifications: next });
                    }}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  certifications: [
                    ...data.certifications,
                    { id: `cert-${Date.now()}`, name: 'Certification Name', issuer: 'Issuer', date: '2025' },
                  ],
                })
              }
              className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-blue-500 hover:text-blue-600 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Certification
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

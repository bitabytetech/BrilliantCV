import React from 'react';
import { ResumeData } from '@/types/resume';

export interface TemplateProps {
  data: ResumeData;
  accent: string;
}

const ContactLine = ({ data }: { data: ResumeData }) => {
  const items = [
    data.personal.email,
    data.personal.phone,
    data.personal.location,
    data.personal.linkedin,
    data.personal.github,
    data.personal.website,
  ].filter(Boolean);
  return <>{items.join('  •  ')}</>;
};

/* 1. ATS Classic (Free) */
export function ClassicAtsTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="p-10 text-slate-800 leading-relaxed">
      <header className="text-center pb-4 border-b-2" style={{ borderColor: accent }}>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {data.personal.fullName || 'Your Name'}
        </h1>
        {data.personal.jobTitle && (
          <p className="text-sm font-semibold mt-0.5" style={{ color: accent }}>
            {data.personal.jobTitle}
          </p>
        )}
        <p className="text-[11px] text-slate-600 mt-2">
          <ContactLine data={data} />
        </p>
      </header>

      {data.personal.summary && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2" style={{ color: accent }}>
            Professional Summary
          </h2>
          <p className="text-[11.5px] text-slate-700">{data.personal.summary}</p>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2" style={{ color: accent }}>
            Work Experience
          </h2>
          <div className="space-y-3">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-[12.5px] font-bold text-slate-900">
                    {exp.role} <span className="font-normal text-slate-600">— {exp.company}</span>
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.location && <p className="text-[10.5px] text-slate-500">{exp.location}</p>}
                <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-slate-700">
                  {exp.highlights.filter(Boolean).map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2" style={{ color: accent }}>
            Projects
          </h2>
          <div className="space-y-2">
            {data.projects.map((p) => (
              <div key={p.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-[12px] font-bold text-slate-900">{p.name}</h3>
                  {p.tech && <span className="text-[10.5px] text-slate-500">{p.tech}</span>}
                </div>
                <p className="text-[11px] text-slate-700">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2" style={{ color: accent }}>
            Education
          </h2>
          <div className="space-y-2">
            {data.education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-[12px] font-bold text-slate-900">{edu.degree}</h3>
                  <p className="text-[11px] text-slate-600">
                    {edu.school}{edu.gpa ? ` • ${edu.gpa}` : ''}
                  </p>
                </div>
                <span className="text-[11px] text-slate-500">
                  {edu.startDate} – {edu.endDate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2" style={{ color: accent }}>
            Skills
          </h2>
          <div className="space-y-1 text-[11px]">
            {data.skills.map((s) => (
              <p key={s.id}>
                <span className="font-semibold text-slate-900">{s.category}: </span>
                <span className="text-slate-700">{s.items.join(', ')}</span>
              </p>
            ))}
          </div>
        </section>
      )}

      {data.certifications.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2" style={{ color: accent }}>
            Certifications
          </h2>
          <div className="space-y-1 text-[11px]">
            {data.certifications.map((c) => (
              <div key={c.id} className="flex justify-between">
                <span>
                  <strong className="text-slate-900">{c.name}</strong> — {c.issuer}
                </span>
                <span className="text-slate-500">{c.date}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* 2. Minimal Clean (Free) */
export function MinimalCleanTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="p-10 text-slate-800 leading-relaxed">
      <header className="mb-6">
        <h1 className="text-3xl font-light tracking-tight text-slate-950">
          {data.personal.fullName || 'Your Name'}
        </h1>
        {data.personal.jobTitle && (
          <p className="text-sm font-medium mt-1" style={{ color: accent }}>
            {data.personal.jobTitle}
          </p>
        )}
        <p className="text-[10.5px] text-slate-500 mt-2">
          <ContactLine data={data} />
        </p>
      </header>

      <div className="space-y-5">
        {data.personal.summary && (
          <div className="grid grid-cols-4 gap-4 border-t border-slate-200 pt-3">
            <div className="text-[10.5px] font-semibold uppercase tracking-widest text-slate-400">Profile</div>
            <div className="col-span-3 text-[11.5px] text-slate-700">{data.personal.summary}</div>
          </div>
        )}

        {data.experience.length > 0 && (
          <div className="grid grid-cols-4 gap-4 border-t border-slate-200 pt-3">
            <div className="text-[10.5px] font-semibold uppercase tracking-widest text-slate-400">Experience</div>
            <div className="col-span-3 space-y-3.5">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[12px] font-semibold text-slate-900">{exp.role}</h3>
                    <span className="text-[10.5px] text-slate-400">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium" style={{ color: accent }}>{exp.company}</p>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-slate-600">
                    {exp.highlights.filter(Boolean).map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.projects.length > 0 && (
          <div className="grid grid-cols-4 gap-4 border-t border-slate-200 pt-3">
            <div className="text-[10.5px] font-semibold uppercase tracking-widest text-slate-400">Projects</div>
            <div className="col-span-3 space-y-2">
              {data.projects.map((p) => (
                <div key={p.id}>
                  <h3 className="text-[12px] font-semibold text-slate-900">
                    {p.name} <span className="font-normal text-slate-400 text-[10.5px]">({p.tech})</span>
                  </h3>
                  <p className="text-[11px] text-slate-600">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.education.length > 0 && (
          <div className="grid grid-cols-4 gap-4 border-t border-slate-200 pt-3">
            <div className="text-[10.5px] font-semibold uppercase tracking-widest text-slate-400">Education</div>
            <div className="col-span-3 space-y-2">
              {data.education.map((edu) => (
                <div key={edu.id} className="flex justify-between">
                  <div>
                    <h3 className="text-[12px] font-semibold text-slate-900">{edu.degree}</h3>
                    <p className="text-[11px] text-slate-600">{edu.school}</p>
                  </div>
                  <span className="text-[10.5px] text-slate-400">{edu.startDate} – {edu.endDate}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.skills.length > 0 && (
          <div className="grid grid-cols-4 gap-4 border-t border-slate-200 pt-3">
            <div className="text-[10.5px] font-semibold uppercase tracking-widest text-slate-400">Skills</div>
            <div className="col-span-3 flex flex-wrap gap-1.5">
              {data.skills.flatMap((s) => s.items).map((item, idx) => (
                <span key={idx} className="px-2 py-0.5 text-[10.5px] bg-slate-100 text-slate-700 rounded">
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* 3. Modern Slate (Free) */
export function ModernSlateTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="text-slate-800 leading-relaxed">
      <div className="h-3 w-full" style={{ backgroundColor: accent }} />
      <div className="p-9">
        <header className="flex justify-between items-start border-b border-slate-200 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{data.personal.fullName || 'Your Name'}</h1>
            {data.personal.jobTitle && (
              <p className="text-sm font-medium mt-0.5" style={{ color: accent }}>
                {data.personal.jobTitle}
              </p>
            )}
          </div>
          <div className="text-right text-[10.5px] text-slate-600 space-y-0.5">
            {data.personal.email && <p>{data.personal.email}</p>}
            {data.personal.phone && <p>{data.personal.phone}</p>}
            {data.personal.location && <p>{data.personal.location}</p>}
            {data.personal.linkedin && <p>{data.personal.linkedin}</p>}
          </div>
        </header>

        {data.personal.summary && (
          <section className="mt-4 bg-slate-50 p-3 rounded border-l-4" style={{ borderColor: accent }}>
            <p className="text-[11.5px] text-slate-700">{data.personal.summary}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center gap-2" style={{ color: accent }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: accent }} />
              Experience
            </h2>
            <div className="space-y-3">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[12.5px] font-bold text-slate-900">{exp.role}</h3>
                    <span className="text-[10.5px] font-medium px-2 py-0.5 bg-slate-100 rounded text-slate-600">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-600">{exp.company} • {exp.location}</p>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-slate-700">
                    {exp.highlights.filter(Boolean).map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-6 mt-5">
          {data.education.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>
                Education
              </h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-2">
                  <h3 className="text-[11.5px] font-bold text-slate-900">{edu.degree}</h3>
                  <p className="text-[11px] text-slate-600">{edu.school}</p>
                  <p className="text-[10px] text-slate-500">{edu.startDate} – {edu.endDate} {edu.gpa && `• ${edu.gpa}`}</p>
                </div>
              ))}
            </section>
          )}

          {data.skills.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>
                Core Skills
              </h2>
              <div className="space-y-1 text-[11px]">
                {data.skills.map((s) => (
                  <p key={s.id}>
                    <strong className="text-slate-800">{s.category}:</strong>{' '}
                    <span className="text-slate-600">{s.items.join(', ')}</span>
                  </p>
                ))}
              </div>
            </section>
          )}
        </div>

        {data.projects.length > 0 && (
          <section className="mt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>
              Key Projects
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {data.projects.map((p) => (
                <div key={p.id} className="p-2.5 border border-slate-200 rounded">
                  <h3 className="text-[11.5px] font-bold text-slate-900">{p.name}</h3>
                  <p className="text-[10px] font-medium" style={{ color: accent }}>{p.tech}</p>
                  <p className="text-[10.5px] text-slate-600 mt-1">{p.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

/* 4. Campus Starter (Free) */
export function CampusStarterTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="p-9 text-slate-800 leading-relaxed">
      <header className="pb-3 border-b-2" style={{ borderColor: accent }}>
        <h1 className="text-2xl font-extrabold text-slate-900">{data.personal.fullName || 'Your Name'}</h1>
        <p className="text-xs font-semibold uppercase tracking-wide mt-0.5" style={{ color: accent }}>
          {data.personal.jobTitle || 'Graduate / Fresher'}
        </p>
        <p className="text-[10.5px] text-slate-600 mt-1.5">
          <ContactLine data={data} />
        </p>
      </header>

      {data.personal.summary && (
        <section className="mt-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: accent }}>
            Career Objective
          </h2>
          <p className="text-[11.5px] text-slate-700">{data.personal.summary}</p>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
            Education
          </h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline mb-1.5">
              <div>
                <h3 className="text-[12px] font-bold text-slate-900">{edu.degree}</h3>
                <p className="text-[11px] text-slate-600">{edu.school}</p>
              </div>
              <div className="text-right text-[10.5px] text-slate-500">
                <p>{edu.startDate} – {edu.endDate}</p>
                {edu.gpa && <p className="font-semibold text-slate-700">{edu.gpa}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.flatMap((s) => s.items).map((item, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-[10.5px] font-medium rounded border"
                style={{ borderColor: accent, color: accent }}
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
            Academic & Personal Projects
          </h2>
          <div className="space-y-2.5">
            {data.projects.map((p) => (
              <div key={p.id}>
                <div className="flex justify-between">
                  <h3 className="text-[12px] font-bold text-slate-900">{p.name}</h3>
                  <span className="text-[10.5px] text-slate-500">{p.tech}</span>
                </div>
                <p className="text-[11px] text-slate-700">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-2 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
            Internships & Experience
          </h2>
          <div className="space-y-2.5">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between">
                  <h3 className="text-[12px] font-bold text-slate-900">{exp.role} • {exp.company}</h3>
                  <span className="text-[10.5px] text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <ul className="list-disc pl-4 mt-1 text-[11px] text-slate-700 space-y-0.5">
                  {exp.highlights.filter(Boolean).map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

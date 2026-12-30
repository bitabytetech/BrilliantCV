import React from 'react';
import { TemplateProps } from './FreeTemplates';

/* 5. Executive Navy (Pro) */
export function ExecutiveNavyTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="grid grid-cols-12 min-h-[1123px] text-slate-800">
      <aside className="col-span-4 text-white p-7 space-y-6" style={{ backgroundColor: accent }}>
        <div>
          <h1 className="text-xl font-bold leading-tight">{data.personal.fullName || 'Your Name'}</h1>
          <p className="text-xs text-white/80 mt-1 font-medium">{data.personal.jobTitle}</p>
        </div>

        <div className="space-y-1.5 text-[10.5px] text-white/90 border-t border-white/20 pt-4">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">Contact</h2>
          {data.personal.email && <p className="break-all">{data.personal.email}</p>}
          {data.personal.phone && <p>{data.personal.phone}</p>}
          {data.personal.location && <p>{data.personal.location}</p>}
          {data.personal.linkedin && <p className="break-all">{data.personal.linkedin}</p>}
          {data.personal.github && <p className="break-all">{data.personal.github}</p>}
        </div>

        {data.skills.length > 0 && (
          <div className="border-t border-white/20 pt-4">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">Expertise</h2>
            <div className="space-y-2.5 text-[10.5px]">
              {data.skills.map((s) => (
                <div key={s.id}>
                  <p className="font-semibold text-white">{s.category}</p>
                  <p className="text-white/80">{s.items.join(' • ')}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.certifications.length > 0 && (
          <div className="border-t border-white/20 pt-4">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">Certifications</h2>
            <div className="space-y-2 text-[10.5px]">
              {data.certifications.map((c) => (
                <div key={c.id}>
                  <p className="font-semibold text-white">{c.name}</p>
                  <p className="text-white/75">{c.issuer} ({c.date})</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      <main className="col-span-8 p-8 space-y-5 bg-white">
        {data.personal.summary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest pb-1 border-b-2 mb-2" style={{ color: accent, borderColor: accent }}>
              Executive Profile
            </h2>
            <p className="text-[11.5px] text-slate-700 leading-relaxed">{data.personal.summary}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest pb-1 border-b-2 mb-3" style={{ color: accent, borderColor: accent }}>
              Leadership & Experience
            </h2>
            <div className="space-y-3.5">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[12.5px] font-bold text-slate-900">{exp.role}</h3>
                    <span className="text-[10.5px] text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <p className="text-[11px] font-semibold" style={{ color: accent }}>{exp.company} • {exp.location}</p>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-slate-700">
                    {exp.highlights.filter(Boolean).map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.projects.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest pb-1 border-b-2 mb-2.5" style={{ color: accent, borderColor: accent }}>
              Strategic Initiatives
            </h2>
            <div className="space-y-2">
              {data.projects.map((p) => (
                <div key={p.id}>
                  <h3 className="text-[12px] font-bold text-slate-900">{p.name} <span className="text-[10.5px] font-normal text-slate-500">• {p.tech}</span></h3>
                  <p className="text-[11px] text-slate-700">{p.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest pb-1 border-b-2 mb-2" style={{ color: accent, borderColor: accent }}>
              Education
            </h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="flex justify-between mb-1.5">
                <div>
                  <h3 className="text-[12px] font-bold text-slate-900">{edu.degree}</h3>
                  <p className="text-[11px] text-slate-600">{edu.school}</p>
                </div>
                <span className="text-[10.5px] text-slate-500">{edu.startDate} – {edu.endDate}</span>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

/* 6. Tech Engineer (Pro) */
export function TechTerminalTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="p-9 text-slate-800 leading-relaxed">
      <header className="bg-slate-900 text-white p-6 rounded-lg flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{data.personal.fullName || 'Your Name'}</h1>
          <p className="text-xs font-mono mt-1" style={{ color: '#38bdf8' }}>
            {'> '}{data.personal.jobTitle || 'Software Engineer'}
          </p>
        </div>
        <div className="text-right text-[10.5px] font-mono text-slate-300 space-y-0.5">
          {data.personal.email && <p>{data.personal.email}</p>}
          {data.personal.github && <p>{data.personal.github}</p>}
          {data.personal.linkedin && <p>{data.personal.linkedin}</p>}
          {data.personal.phone && <p>{data.personal.phone}</p>}
        </div>
      </header>

      {data.personal.summary && (
        <section className="mt-4">
          <p className="text-[11.5px] text-slate-700 border-l-2 pl-3" style={{ borderColor: accent }}>
            {data.personal.summary}
          </p>
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>
            {'// Tech Stack'}
          </h2>
          <div className="space-y-1.5">
            {data.skills.map((s) => (
              <div key={s.id} className="flex items-center gap-2 flex-wrap">
                <span className="text-[10.5px] font-mono font-semibold text-slate-600 w-36 shrink-0">{s.category}:</span>
                <div className="flex flex-wrap gap-1">
                  {s.items.map((item, i) => (
                    <span key={i} className="px-2 py-0.5 text-[10px] font-mono bg-slate-100 text-slate-800 rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider mb-2.5" style={{ color: accent }}>
            {'// Experience'}
          </h2>
          <div className="space-y-3.5">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-[12.5px] font-bold text-slate-900">
                    {exp.role} <span className="font-mono text-[11px]" style={{ color: accent }}>@ {exp.company}</span>
                  </h3>
                  <span className="text-[10.5px] font-mono text-slate-500">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-slate-700">
                  {exp.highlights.filter(Boolean).map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>
            {'// Open Source & Projects'}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {data.projects.map((p) => (
              <div key={p.id} className="p-3 rounded border border-slate-200 bg-slate-50/70">
                <h3 className="text-[11.5px] font-bold text-slate-900">{p.name}</h3>
                <p className="text-[10px] font-mono" style={{ color: accent }}>{p.tech}</p>
                <p className="text-[10.5px] text-slate-600 mt-1">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="mt-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider mb-1.5" style={{ color: accent }}>
            {'// Education'}
          </h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="flex justify-between text-[11px]">
              <span><strong>{edu.degree}</strong> — {edu.school}</span>
              <span className="font-mono text-slate-500">{edu.startDate} – {edu.endDate}</span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

/* 7. Creative Studio (Pro) */
export function CreativeCoralTemplate({ data, accent }: TemplateProps) {
  const initials = (data.personal.fullName || 'BC')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="p-9 text-slate-800 leading-relaxed">
      <header className="flex items-center gap-5 pb-5 border-b border-slate-200">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-black shrink-0"
          style={{ backgroundColor: accent }}
        >
          {initials}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold text-slate-900">{data.personal.fullName || 'Your Name'}</h1>
          <p className="text-sm font-semibold" style={{ color: accent }}>{data.personal.jobTitle}</p>
          <p className="text-[10.5px] text-slate-500 mt-1">
            {[data.personal.email, data.personal.phone, data.personal.location, data.personal.website].filter(Boolean).join('  |  ')}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6 mt-5">
        <div className="col-span-8 space-y-5">
          {data.personal.summary && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: accent }}>About Me</h2>
              <p className="text-[11.5px] text-slate-700">{data.personal.summary}</p>
            </section>
          )}

          {data.experience.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-2.5" style={{ color: accent }}>Experience</h2>
              <div className="space-y-3.5">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="pl-3 border-l-2" style={{ borderColor: accent }}>
                    <h3 className="text-[12px] font-bold text-slate-900">{exp.role}</h3>
                    <p className="text-[11px] text-slate-500">{exp.company} • {exp.startDate} – {exp.current ? 'Present' : exp.endDate}</p>
                    <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-slate-700">
                      {exp.highlights.filter(Boolean).map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: accent }}>Featured Work</h2>
              <div className="space-y-2">
                {data.projects.map((p) => (
                  <div key={p.id}>
                    <h3 className="text-[12px] font-bold text-slate-900">{p.name}</h3>
                    <p className="text-[11px] text-slate-700">{p.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-4 space-y-5 bg-slate-50 p-4 rounded-xl">
          {data.skills.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: accent }}>Skills</h2>
              <div className="space-y-2 text-[10.5px]">
                {data.skills.map((s) => (
                  <div key={s.id}>
                    <p className="font-bold text-slate-800">{s.category}</p>
                    <p className="text-slate-600">{s.items.join(', ')}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: accent }}>Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="text-[10.5px] mb-2">
                  <p className="font-bold text-slate-900">{edu.degree}</p>
                  <p className="text-slate-600">{edu.school}</p>
                  <p className="text-slate-400">{edu.startDate} – {edu.endDate}</p>
                </div>
              ))}
            </section>
          )}

          {data.certifications.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: accent }}>Awards & Certs</h2>
              {data.certifications.map((c) => (
                <div key={c.id} className="text-[10.5px] mb-1.5">
                  <p className="font-semibold text-slate-900">{c.name}</p>
                  <p className="text-slate-500">{c.issuer}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

/* 8. Editorial Serif (Pro) */
export function EditorialSerifTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="p-11 text-slate-800 font-serif leading-relaxed">
      <header className="text-center pb-5 border-b-4 border-double" style={{ borderColor: accent }}>
        <h1 className="text-3xl font-bold tracking-wide text-slate-950">
          {data.personal.fullName || 'Your Name'}
        </h1>
        <p className="text-sm italic mt-1" style={{ color: accent }}>{data.personal.jobTitle}</p>
        <p className="text-[10.5px] font-sans text-slate-600 mt-2">
          {[data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin].filter(Boolean).join('  •  ')}
        </p>
      </header>

      {data.personal.summary && (
        <section className="mt-5">
          <p className="text-[11.5px] text-slate-700 italic text-center max-w-2xl mx-auto">
            &ldquo;{data.personal.summary}&rdquo;
          </p>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="mt-6">
          <h2 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-center mb-3" style={{ color: accent }}>
            Professional Experience
          </h2>
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline border-b border-slate-200 pb-0.5">
                  <h3 className="text-[13px] font-bold text-slate-900">{exp.role} — <span className="font-normal italic">{exp.company}</span></h3>
                  <span className="text-[10.5px] font-sans text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <ul className="list-disc pl-5 mt-1.5 space-y-0.5 text-[11px] font-sans text-slate-700">
                  {exp.highlights.filter(Boolean).map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-2 gap-6 mt-6 pt-4 border-t border-slate-200 font-sans">
        {data.education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: accent }}>Education</h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-2 text-[11px]">
                <p className="font-bold text-slate-900">{edu.degree}</p>
                <p className="text-slate-600">{edu.school} ({edu.startDate}–{edu.endDate})</p>
              </div>
            ))}
          </section>
        )}
        {data.skills.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: accent }}>Competencies</h2>
            <div className="text-[11px] space-y-1">
              {data.skills.map((s) => (
                <p key={s.id}><strong>{s.category}:</strong> {s.items.join(', ')}</p>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

/* 9. Compact 2-Column (Pro) */
export function CompactProTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="p-8 text-slate-800 leading-snug">
      <header className="flex justify-between items-end pb-3 border-b-2" style={{ borderColor: accent }}>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{data.personal.fullName || 'Your Name'}</h1>
          <p className="text-xs font-semibold" style={{ color: accent }}>{data.personal.jobTitle}</p>
        </div>
        <div className="text-right text-[10px] text-slate-600">
          <p>{[data.personal.email, data.personal.phone].filter(Boolean).join(' • ')}</p>
          <p>{[data.personal.location, data.personal.linkedin, data.personal.github].filter(Boolean).join(' • ')}</p>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-5 mt-4">
        <div className="col-span-7 space-y-4">
          {data.personal.summary && (
            <section>
              <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: accent }}>Summary</h2>
              <p className="text-[10.8px] text-slate-700">{data.personal.summary}</p>
            </section>
          )}
          {data.experience.length > 0 && (
            <section>
              <h2 className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>Experience</h2>
              <div className="space-y-3">
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between">
                      <h3 className="text-[11.5px] font-bold text-slate-900">{exp.role}</h3>
                      <span className="text-[10px] text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <p className="text-[10.5px] font-medium text-slate-600">{exp.company}</p>
                    <ul className="list-disc pl-3.5 mt-1 space-y-0.5 text-[10.5px] text-slate-700">
                      {exp.highlights.filter(Boolean).map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-5 space-y-4 border-l border-slate-200 pl-4">
          {data.skills.length > 0 && (
            <section>
              <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1.5" style={{ color: accent }}>Skills</h2>
              <div className="space-y-1.5 text-[10.5px]">
                {data.skills.map((s) => (
                  <div key={s.id}>
                    <p className="font-bold text-slate-800">{s.category}</p>
                    <p className="text-slate-600">{s.items.join(', ')}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {data.projects.length > 0 && (
            <section>
              <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1.5" style={{ color: accent }}>Projects</h2>
              <div className="space-y-2 text-[10.5px]">
                {data.projects.map((p) => (
                  <div key={p.id}>
                    <p className="font-bold text-slate-900">{p.name}</p>
                    <p className="text-slate-600">{p.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {data.education.length > 0 && (
            <section>
              <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1.5" style={{ color: accent }}>Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="text-[10.5px] mb-1.5">
                  <p className="font-bold text-slate-900">{edu.degree}</p>
                  <p className="text-slate-600">{edu.school}</p>
                  <p className="text-slate-400">{edu.startDate} – {edu.endDate}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

/* 10. Horizon Pro (Pro) */
export function GradientHorizonTemplate({ data, accent }: TemplateProps) {
  return (
    <div className="text-slate-800 leading-relaxed">
      <header className="p-8 text-white" style={{ backgroundColor: accent }}>
        <h1 className="text-2xl font-bold tracking-tight">{data.personal.fullName || 'Your Name'}</h1>
        <p className="text-sm text-white/85 font-medium mt-0.5">{data.personal.jobTitle}</p>
        <p className="text-[10.5px] text-white/80 mt-2.5">
          {[data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin, data.personal.github].filter(Boolean).join('  •  ')}
        </p>
      </header>

      <div className="p-8 space-y-5">
        {data.personal.summary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: accent }}>Overview</h2>
            <p className="text-[11.5px] text-slate-700">{data.personal.summary}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: accent }}>Career Timeline</h2>
            <div className="space-y-4 border-l-2 border-slate-200 pl-4 ml-1">
              {data.experience.map((exp) => (
                <div key={exp.id} className="relative">
                  <span className="w-2.5 h-2.5 rounded-full absolute -left-[21px] top-1" style={{ backgroundColor: accent }} />
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[12.5px] font-bold text-slate-900">{exp.role} — {exp.company}</h3>
                    <span className="text-[10.5px] text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-slate-700">
                    {exp.highlights.filter(Boolean).map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-6">
          {data.projects.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>Key Projects</h2>
              <div className="space-y-2">
                {data.projects.map((p) => (
                  <div key={p.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <h3 className="text-[11.5px] font-bold text-slate-900">{p.name}</h3>
                    <p className="text-[10.5px] text-slate-600 mt-0.5">{p.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="space-y-4">
            {data.skills.length > 0 && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: accent }}>Skills</h2>
                <div className="flex flex-wrap gap-1.5">
                  {data.skills.flatMap((s) => s.items).map((item, i) => (
                    <span key={i} className="px-2 py-0.5 text-[10.5px] rounded-full bg-slate-100 text-slate-800 font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            )}
            {data.education.length > 0 && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: accent }}>Education</h2>
                {data.education.map((edu) => (
                  <div key={edu.id} className="text-[11px]">
                    <p className="font-bold text-slate-900">{edu.degree}</p>
                    <p className="text-slate-600">{edu.school} ({edu.startDate}–{edu.endDate})</p>
                  </div>
                ))}
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

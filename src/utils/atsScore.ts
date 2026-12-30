import { ResumeData } from '@/types/resume';

export interface AtsAnalysis {
  score: number;
  tips: string[];
}

export function calculateAtsScore(data: ResumeData): AtsAnalysis {
  let score = 0;
  const tips: string[] = [];

  if (data.personal.fullName.trim()) score += 10;
  else tips.push('Add your full name');

  if (data.personal.email.trim() && data.personal.phone.trim()) score += 10;
  else tips.push('Include both email and phone number');

  if (data.personal.jobTitle.trim()) score += 10;
  else tips.push('Add a target job title');

  if (data.personal.summary.trim().length >= 80) score += 15;
  else tips.push('Write a 2–3 line professional summary (80+ chars)');

  if (data.experience.length >= 1) {
    score += 15;
    const hasBullets = data.experience.some((e) => e.highlights.filter((h) => h.trim()).length >= 2);
    if (hasBullets) score += 10;
    else tips.push('Add at least 2 bullet points per role');
  } else {
    tips.push('Add work experience or internships');
  }

  if (data.education.length >= 1) score += 10;
  else tips.push('Add your educational background');

  const totalSkills = data.skills.reduce((acc, g) => acc + g.items.filter(Boolean).length, 0);
  if (totalSkills >= 6) score += 10;
  else tips.push('List at least 6 relevant skills');

  if (data.projects.length >= 1) score += 5;
  else tips.push('Add 1–2 key projects to stand out');

  if (data.personal.linkedin.trim() || data.personal.github.trim()) score += 5;
  else tips.push('Add a LinkedIn or GitHub profile link');

  return { score: Math.min(100, score), tips: tips.slice(0, 3) };
}

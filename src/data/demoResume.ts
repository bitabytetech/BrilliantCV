import { ResumeData } from '@/types/resume';

export const DEMO_RESUME: ResumeData = {
  title: 'Full Stack Developer Resume',
  personal: {
    fullName: 'Aarav Sharma',
    jobTitle: 'Senior Full Stack Engineer',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    website: 'aaravsharma.dev',
    linkedin: 'linkedin.com/in/aaravsharma',
    github: 'github.com/aaravsharma',
    summary:
      'Product-minded Full Stack Engineer with 5+ years of experience building scalable SaaS platforms, high-conversion web apps, and cloud APIs. Led core checkout and analytics architecture serving 1.2M+ monthly active users with 99.98% uptime.',
  },
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Software Engineer',
      company: 'FinStack Technologies',
      location: 'Bengaluru, India',
      startDate: 'Jan 2024',
      endDate: 'Present',
      current: true,
      highlights: [
        'Architected a real-time UPI & subscription billing dashboard using Next.js, TypeScript, and PostgreSQL, reducing invoice reconciliation time by 42%.',
        'Improved Core Web Vitals (LCP from 3.1s to 1.2s) via edge caching, dynamic code-splitting, and optimized image pipelines.',
        'Mentored 4 junior engineers through weekly code reviews and automated CI/CD quality gates.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Software Engineer',
      company: 'CloudPulse Labs',
      location: 'Pune, India',
      startDate: 'Jul 2021',
      endDate: 'Dec 2023',
      current: false,
      highlights: [
        'Built multi-tenant REST & GraphQL APIs handling 18M+ daily webhook events with Node.js and Redis.',
        'Designed a drag-and-drop workflow builder in React that increased customer activation by 28%.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech in Computer Science & Engineering',
      school: 'National Institute of Technology (NIT) Surathkal',
      location: 'Karnataka, India',
      startDate: '2017',
      endDate: '2021',
      gpa: '8.9 / 10 CGPA',
    },
  ],
  skills: [
    {
      id: 'skill-1',
      category: 'Languages & Frameworks',
      items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Python'],
    },
    {
      id: 'skill-2',
      category: 'Databases & Cloud',
      items: ['PostgreSQL', 'Redis', 'MongoDB', 'AWS', 'Vercel', 'Docker'],
    },
    {
      id: 'skill-3',
      category: 'Tools & Practices',
      items: ['Git', 'CI/CD', 'Tailwind CSS', 'REST APIs', 'System Design'],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'InvoiceFlow — Automated GST Billing',
      tech: 'Next.js, Prisma, Razorpay',
      link: 'github.com/aaravsharma/invoiceflow',
      description:
        'Open-source GST invoicing and UPI payment link generator used by 800+ Indian freelancers.',
    },
    {
      id: 'proj-2',
      name: 'PulseWatch — Uptime Monitor',
      tech: 'Go, Redis, React',
      link: 'github.com/aaravsharma/pulsewatch',
      description:
        'Lightweight synthetic monitoring tool with instant Slack and WhatsApp downtime alerts.',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      date: '2024',
    },
  ],
};

export const EMPTY_RESUME: ResumeData = {
  title: 'Untitled Resume',
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
};

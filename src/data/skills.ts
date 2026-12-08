export interface CapabilityDomain {
  id: string
  index: string
  discipline: 'Frontend' | 'Backend' | 'Security' | 'Engineering'
  title: string
  description: string
  accent: 'gold' | 'blue' | 'garnet'
  coreTools: string[]
  appliedIn: string
}

export const marqueeTechs: string[] = [
  'React',
  'Next.js 15',
  'TypeScript',
  'Tailwind CSS v4',
  'Arabic RTL / English LTR',
  'Supabase',
  'PostgreSQL',
  'Row Level Security',
  'Node.js',
  'NestJS',
  'Technical SEO',
  'Performance Optimization',
  'WireGuard',
  'Electron.js',
  'Linux',
  'Vercel',
]

export const capabilityDomains: CapabilityDomain[] = [
  {
    id: 'frontend-ui',
    index: '01',
    discipline: 'Frontend',
    title: 'Frontend Architecture & Bilingual UI',
    description:
      'Building responsive, accessible interfaces with React, Next.js App Router, TypeScript, and Tailwind CSS v4 — including full Arabic RTL and English LTR directional layouts.',
    accent: 'gold',
    coreTools: [
      'React / Next.js',
      'TypeScript',
      'Tailwind CSS v4',
      'UI Engineering & Responsive Design',
      'Arabic RTL / English LTR',
      'Vite',
    ],
    appliedIn: 'Al Khalil Scales · Smart Cart · Portfolio V2',
  },
  {
    id: 'backend-data',
    index: '02',
    discipline: 'Backend',
    title: 'Backend Services & Relational Data',
    description:
      'Designing PostgreSQL data models, Supabase storage & admin content workflows, and server-side REST APIs using Node.js, NestJS, and Express.',
    accent: 'blue',
    coreTools: [
      'Supabase / PostgreSQL',
      'Node.js & NestJS',
      'Express.js & REST APIs',
      'MongoDB',
      'Admin Dashboard Workflows',
    ],
    appliedIn: 'Al Khalil Scales · Corpo VPN · AITB Internship',
  },
  {
    id: 'security-systems',
    index: '03',
    discipline: 'Security',
    title: 'Authentication, RLS & Systems Security',
    description:
      'Enforcing least-privilege database policies with Row Level Security, JWT authentication flows, Zero-Trust endpoint validation, and Linux server fundamentals.',
    accent: 'garnet',
    coreTools: [
      'Authentication & Row Level Security',
      'JWT & Protected Routes',
      'Zero-Trust Architecture',
      'WireGuard & Linux / Ubuntu',
      'Electron.js & PowerShell',
    ],
    appliedIn: 'Al Khalil Scales · Corpo VPN · Auth System · Red Hat RH124',
  },
  {
    id: 'engineering-seo',
    index: '04',
    discipline: 'Engineering',
    title: 'Technical SEO, Performance & Shipping',
    description:
      'Shipping production web platforms with crawlable metadata, sitemaps, structured data, image loading optimization, and clean Git-driven deployments on Vercel.',
    accent: 'gold',
    coreTools: [
      'Technical SEO & Structured Data',
      'Performance Optimization',
      'Vercel & Custom Domain HTTPS',
      'Git & GitHub Workflows',
      'Postman & Agile Delivery',
    ],
    appliedIn: 'Al Khalil Scales (alkhalil-scales.com) · Production Deployments',
  },
]

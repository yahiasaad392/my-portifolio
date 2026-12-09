import type { Certification } from '@/types/portfolio'

export const certifications: Certification[] = [
  {
    id: 'ibm-frontend',
    title: 'Front-End Web Development',
    issuer: 'IBM SkillsBuild',
    issuerBadge: 'Credly Verified Micro-Credential',
    description:
      'Verified IBM SkillsBuild credential covering modern front-end web architecture, responsive interfaces, semantic markup, and interactive JavaScript development.',
    image: '/images/front-end-web-development.png',
    credlyUrl:
      'https://www.credly.com/badges/0fe1ff16-7888-44b2-b01a-d171b869043c/public_url',
    primary: true,
  },
  {
    id: 'ibm-backend',
    title: 'Back-End Development',
    issuer: 'IBM SkillsBuild',
    issuerBadge: 'Credly Verified Micro-Credential',
    description:
      'Verified IBM SkillsBuild credential covering server-side engineering, API design, database integration, and secure back-end application workflows.',
    image: '/images/back-end-development.png',
    credlyUrl:
      'https://www.credly.com/badges/f32c2b44-4bc3-406d-a758-8314e74645f1/public_url',
    primary: true,
  },
  {
    id: 'route-frontend',
    title: 'Front-End Development Diploma',
    issuer: 'Route Academy',
    issuerBadge: 'Diploma · March 2026',
    description:
      'Comprehensive front-end development diploma focused on modern frameworks, responsive layouts, and production UI workflows.',
    image: '/images/certificate.png',
    credlyUrl: null,
    primary: false,
  },
  {
    id: 'aitb-backend',
    title: 'Back-End Development (Node.js) Training',
    issuer: 'AITB',
    issuerBadge: 'Training Certificate',
    description:
      'Server-side engineering program covering Node.js architecture, RESTful APIs, and relational/NoSQL databases.',
    image: '/images/aitb certificate.png',
    credlyUrl: null,
    credentialId: 'SE-WD-N-250711034263',
    primary: false,
  },
  {
    id: 'redhat-rh124',
    title: 'Red Hat System Administration I (RH124)',
    issuer: 'Red Hat',
    issuerBadge: 'Credly Verified',
    description:
      'Linux system administration fundamentals including shell scripting, file systems, permissions, and system services.',
    image: '/images/red-hat-system-administration-i-rh124-rha-ver-10.png',
    credlyUrl:
      'https://www.credly.com/badges/d62bc8a5-2aa2-45ff-919c-01bc860b8d53',
    credentialId: 'd62bc8a5-2aa2-45ff-919c-01bc860b8d53',
    primary: true,
  },
  {
    id: 'redhat-ad141',
    title: 'Python Programming with Red Hat (AD141)',
    issuer: 'Red Hat',
    issuerBadge: 'Credly Verified',
    description:
      'Python programming fundamentals and application development on Red Hat platforms.',
    image: '/images/python-programming-with-red-hat-ad141-rha-ver-9-0.png',
    credlyUrl:
      'https://www.credly.com/badges/a3f9861a-a475-4867-bd0f-8baef685dc96',
    credentialId: 'a3f9861a-a475-4867-bd0f-8baef685dc96',
    primary: true,
  },
]

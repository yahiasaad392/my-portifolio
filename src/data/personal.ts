import type { NavItem, PersonalInfo } from '@/types/portfolio'

export const navItems: NavItem[] = [
  { index: '01', label: 'Selected Work', href: '#selected-work' },
  { index: '02', label: 'About', href: '#about' },
  { index: '03', label: 'Capabilities', href: '#tech-stack' },
  { index: '04', label: 'Credentials', href: '#certifications' },
  { index: '05', label: 'Contact', href: '#contact' },
]

export const brandAssets = {
  logoTransparent: '/images/ys-logo-v2.png',
  logoOriginal: '/images/ys logo.jpeg',
}

export const personal: PersonalInfo = {
  name: 'Yahia Saad',
  firstName: 'Yahia',
  lastName: 'Saad',
  title: 'Full-Stack & Security-Focused Software Engineer',
  subtitle: 'Building Software Beyond the Browser.',
  tagline:
    'I’m a Computer Science graduate and Full-Stack Developer passionate about engineering production-ready web platforms and cross-platform applications, with a focus on scalable architecture, intuitive user experiences, and secure systems.',
  availability: 'Open for Full-Time & Select Freelance',
  location: 'Giza, Egypt',
  bio: [
    'I am a Computer Science graduate from Future University in Egypt (July 2026) whose work lives at the intersection of full-stack product engineering, backend architecture, and security.',
    'From shipping my first freelance production platform — Al Khalil Scales, a bilingual Arabic RTL / English LTR industrial weighing systems website with a Supabase admin dashboard and technical SEO — to architecting Zero-Trust desktop VPN tooling, I focus on software that is resilient, fast, and built for real users.',
  ],
  email: 'ys5313944@gmail.com',
  phoneDisplay: '+20 155 472 3156',
  phoneHref: 'tel:+201554723156',
  whatsappNumber: '201554723156',
  whatsappDefaultMessage:
    'Hi Yahia, I visited your portfolio and would like to discuss a project or collaboration opportunity.',
  github: 'https://github.com/yahiasaad392',
  linkedin: 'https://www.linkedin.com/in/yahia-saad-ab119236b/',
  facebook: 'https://www.facebook.com/yahia.saad.524',
  cvPath: '/Yahia saad CV.pdf',
  photos: {
    // Optimized transparent studio cutout photo for Hero CipherPortrait
    hero: '/images/photos/hero-portrait.png',
    // Editorial side-profile black suit for About section
    about: '/images/photos/photo-2.jpeg',
  },
  pillars: [
    {
      title: 'Production Delivery',
      description:
        'Bilingual RTL/LTR platforms, custom domains, technical SEO, and fast responsive UIs built to convert real business inquiries.',
      icon: 'globe',
    },
    {
      title: 'Backend & Data Systems',
      description:
        'Structured PostgreSQL schemas, Supabase Auth, Storage, Row Level Security, and clean REST APIs with Node.js and NestJS.',
      icon: 'layers',
    },
    {
      title: 'Security Discipline',
      description:
        'Grounded in Zero-Trust architecture, WireGuard tunneling, JWT workflows, and Linux system administration.',
      icon: 'shield',
    },
  ],
  experience: [
    {
      role: 'B.Sc. in Computer Science',
      organization: 'Future University in Egypt',
      period: 'Graduated Jul 2026',
      type: 'Education',
      summary:
        'Focused on full-stack development, backend engineering, databases, and security-focused systems (Corpo VPN thesis).',
    },
    {
      role: 'Backend Development Intern',
      organization: 'AITB',
      period: 'Jul 2025 – Aug 2025',
      type: 'Internship',
      summary:
        'Built backend features and API integrations inside Agile team workflows with Git version control.',
    },
    {
      role: 'IT & Software Operations Intern',
      organization: 'Egyptian Airports Company',
      period: 'Jul 2024',
      type: 'Internship',
      summary:
        'Supported enterprise-scale networking, infrastructure troubleshooting, software maintenance, and security operations.',
    },
  ],
}

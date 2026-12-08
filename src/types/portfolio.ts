export interface NavItem {
  label: string
  href: string
  index: string
}

export interface ExperienceItem {
  role: string
  organization: string
  period: string
  type: 'Education' | 'Internship'
  summary: string
}

export interface PersonalInfo {
  name: string
  firstName: string
  lastName: string
  title: string
  subtitle: string
  tagline: string
  availability: string
  location: string
  bio: string[]
  email: string
  phoneDisplay: string
  phoneHref: string
  whatsappNumber: string
  whatsappDefaultMessage: string
  github: string
  linkedin: string
  facebook: string
  cvPath: string
  photos: {
    hero: string
    about: string
  }
  pillars: Array<{
    title: string
    description: string
    icon: 'shield' | 'layers' | 'globe'
  }>
  experience: ExperienceItem[]
}

export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  accent: 'blue' | 'garnet' | 'gold'
  items: string[]
}

export interface Project {
  id: string
  name: string
  subtitle?: string
  category: string
  statusBadge?: string
  description: string
  highlights?: string[]
  image: string
  cropBrowserChrome?: boolean
  liveUrl: string
  githubUrl: string | null
  technologies: string[]
  featured: boolean
  isFlagship?: boolean
}

export interface Certification {
  id: string
  title: string
  issuer: string
  issuerBadge: string
  description: string
  image: string | null
  credlyUrl: string | null
  credentialId?: string
  primary: boolean
}

export const personal = {
  name: 'Yahia Saad',
  title: 'Software Engineer',
  tagline: 'Building secure, scalable software from backend to frontend.',
  about: `I'm a security-focused software engineer with a passion for building reliable, well-architected systems. I graduated from Future University in Egypt with a Computer Science degree in July 2026. My work spans full-stack development, backend engineering, and cybersecurity — with a strong emphasis on writing clean, maintainable code that solves real problems.`,
  email: 'ys5313944@gmail.com',
  github: 'https://github.com/yahiasaad392',
  linkedin: 'https://www.linkedin.com/in/yahia-saad-ab119236b/',
  cv: '/Yahia_Saad_CV (2).pdf',
  photos: {
    hero: '/images/photos/photo-1.jpeg',
    about: '/images/photos/photo-2.jpeg',
    graduation: '/images/photos/photo-3.jpeg',
  },
}

export const skills = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    category: 'Security & Infrastructure',
    items: ['WireGuard', 'JWT', 'Authentication', 'Linux', 'Electron'],
  },
  {
    category: 'Tools & Workflow',
    items: ['Git', 'GitHub', 'PowerShell', 'VS Code'],
  },
]

export const projects = [
  {
    id: 'corpo-vpn',
    name: 'Corpo VPN',
    description: 'Enterprise Zero-Trust VPN platform with encrypted tunnel connections and real-time OS compliance scanning. Built for securing remote workforces with unparalleled performance.',
    image: '/images/projects/corpo-vpn.png',
    liveUrl: 'https://corpo-1vfse8ytr-yahia-saads-projects.vercel.app/',
    githubUrl: null,
    technologies: ['Next.js', 'Electron', 'WireGuard', 'Node.js', 'Supabase'],
    featured: true,
  },
  {
    id: 'smart-cart',
    name: 'Smart Cart',
    description: 'Full-featured e-commerce platform with product browsing, category filtering, user authentication, and a modern shopping experience.',
    image: '/images/projects/smart-cart.png',
    liveUrl: 'https://smart-cart-9ab1.vercel.app/',
    githubUrl: null,
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    featured: true,
  },
  {
    id: 'yummy',
    name: 'Yummy',
    description: 'Recipe discovery app with search, category filtering, area-based browsing, and ingredient exploration — all powered by a live meals API.',
    image: '/images/projects/yummy.png',
    liveUrl: 'https://yahiasaad392.github.io/yummy/',
    githubUrl: 'https://github.com/yahiasaad392/yummy',
    technologies: ['JavaScript', 'HTML/CSS', 'REST API'],
    featured: false,
  },
  {
    id: 'auth-system',
    name: 'Authentication System',
    description: 'Complete authentication flow with registration, login, validation, and protected routes — built with modern security practices.',
    image: '/images/projects/auth-system.png',
    liveUrl: 'https://yahiasaad392.github.io/auth-system/',
    githubUrl: 'https://github.com/yahiasaad392/auth-system',
    technologies: ['JavaScript', 'HTML/CSS', 'JWT'],
    featured: false,
  },
  {
    id: 'weather-app',
    name: 'Weather App',
    description: 'Real-time weather application with location-based forecasts, search functionality, and a clean visual interface.',
    image: '/images/projects/weather-app.png',
    liveUrl: 'https://yahiasaad392.github.io/weather-app/',
    githubUrl: 'https://github.com/yahiasaad392/weather-app',
    technologies: ['JavaScript', 'HTML/CSS', 'Weather API'],
    featured: false,
  },
  {
    id: 'bookmarker',
    name: 'Bookmarker',
    description: 'Bookmark manager for saving, organizing, and quickly accessing your favorite websites with validation and local storage.',
    image: '/images/projects/bookmarker.png',
    liveUrl: 'https://yahiasaad392.github.io/bookmarker/',
    githubUrl: 'https://github.com/yahiasaad392/bookmarker',
    technologies: ['JavaScript', 'HTML/CSS'],
    featured: false,
  },
  {
    id: 'mini-os',
    name: 'Mini OS',
    description: 'Browser-based operating system simulation with a desktop interface, file management, and interactive applications.',
    image: '/images/projects/mini-os.png',
    liveUrl: 'http://yahiasaad392.github.io/mini_os/',
    githubUrl: 'https://github.com/yahiasaad392/mini_os',
    technologies: ['JavaScript', 'HTML/CSS'],
    featured: false,
  },
  {
    id: 'quote-of-the-day',
    name: 'Quote of the Day',
    description: 'Daily inspirational quotes app with category filtering and a clean, minimal reading experience.',
    image: '/images/projects/quote-of-the-day.png',
    liveUrl: 'https://yahiasaad392.github.io/Quote_of_the_Day/',
    githubUrl: 'https://github.com/yahiasaad392/Quote_of_the_Day',
    technologies: ['JavaScript', 'HTML/CSS'],
    featured: false,
  },
]

export const training = [
  {
    title: 'Front-End Development Diploma',
    organization: 'Route Academy',
    description: 'Comprehensive front-end development program covering modern frameworks, responsive design, and best practices.',
    certificateImage: '/images/certificate.png',
  },
  {
    title: 'Back-End Development (Node.JS) Training',
    organization: 'AITB',
    description: 'Backend engineering program focused on server-side architecture with Node.js, databases, and API development.',
    credentialId: 'SE-WD-N-250711034263',
    certificateImage: '/images/aitb certificate.png',
  },
  {
    title: 'Red Hat System Administration I (RH124)',
    organization: 'Red Hat',
    description: 'Linux system administration fundamentals including shell commands, file systems, and system services.',
    credentialId: 'd62bc8a5-2aa2-45ff-919c-01bc860b8d53',
    credentialUrl: 'https://www.credly.com/badges/d62bc8a5-2aa2-45ff-919c-01bc860b8d53',
    certificateImage: null,
  },
  {
    title: 'Python Programming with Red Hat (AD141)',
    organization: 'Red Hat',
    description: 'Python programming fundamentals and application development using Red Hat platforms.',
    credentialId: 'a3f9861a-a475-4867-bd0f-8baef685dc96',
    credentialUrl: 'https://www.credly.com/badges/a3f9861a-a475-4867-bd0f-8baef685dc96',
    certificateImage: null,
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/The-biruk-abrham' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Behance', href: 'https://www.behance.net' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
  { label: 'Instagram', href: 'https://www.instagram.com' },
] as const

export const contactDetails = {
  email: 'birukabrhamet@gmail.com',
  phone: '',
  whatsapp: '',
  location: 'Addis Ababa, Ethiopia — open to remote',
} as const

export const site = {
  name: 'BIRUK ABRHAM',
  tagline: 'Designing Visuals That Communicate and Endure',
  email: 'birukabrhamet@gmail.com',
} as const

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
] as const

export const services = [
  {
    icon: 'palette',
    title: 'Brand Identity & Logo Systems',
    description:
      'Cohesive visual identities, logos, color palettes, and brand guidelines built to stand out.',
  },
  {
    icon: 'campaign',
    title: 'Social Media & Ad Creatives',
    description:
      'Scroll-stopping graphics, carousels, and campaign visuals tailored for modern digital platforms.',
  },
  {
    icon: 'menu_book',
    title: 'Editorial & Print Design',
    description:
      'Posters, brochures, magazines, and print-ready layouts with sharp typographic hierarchy.',
  },
  {
    icon: 'inventory_2',
    title: 'Packaging & Product Design',
    description:
      'Tactile packaging concepts, labels, and product mockups that elevate physical and retail brands.',
  },
  {
    icon: 'web',
    title: 'UI & Web Visual Design',
    description:
      'Clean interface graphics, landing page visuals, and design systems bridging print and digital.',
  },
  {
    icon: 'auto_awesome',
    title: 'Typography & Illustration',
    description:
      'Custom lettering, iconography, and bespoke vector artwork crafted with precision.',
  },
] as const

export interface PlaceholderProjectSlot {
  id: string
  title: string
  category: string
  description: string
  tags: string[]
  image: string
  isPlaceholder?: boolean
}

export const projects: PlaceholderProjectSlot[] = []

export const projectFilters = [
  'All Work',
  'Brand Identity',
  'Posters & Print',
  'Social Media',
  'Packaging',
  'UI & Web Graphics',
  'Illustration',
] as const

export const skills = [
  { name: 'Adobe Illustrator', value: 95 },
  { name: 'Adobe Photoshop', value: 94 },
  { name: 'Figma', value: 92 },
  { name: 'Adobe InDesign', value: 88 },
  { name: 'Brand Identity & Systems', value: 94 },
  { name: 'Typography & Layout', value: 93 },
  { name: 'Packaging & Print Prep', value: 87 },
  { name: 'Color Theory & Art Direction', value: 91 },
] as const

export const software = [
  { name: 'ILLUSTRATOR', code: 'Ai', subtitle: 'Vector & Logos' },
  { name: 'PHOTOSHOP', code: 'Ps', subtitle: 'Retouch & Compositing', offset: true },
  { name: 'FIGMA', code: 'Fg', subtitle: 'UI & Design Systems' },
  { name: 'INDESIGN', code: 'Id', subtitle: 'Editorial & Print', offset: true },
] as const

export const testimonials = [
  {
    quote:
      'Biruk brought clarity and a distinct visual voice to our brand identity from the very first concept.',
    name: 'Brand Partner',
    role: 'STARTUP FOUNDER',
    featured: false,
  },
  {
    quote:
      'Every poster, social asset, and packaging mockup was delivered print-ready with remarkable attention to detail.',
    name: 'Creative Director',
    role: 'AGENCY COLLABORATION',
    featured: true,
  },
  {
    quote:
      'Clean typography, strong grid discipline, and a refined aesthetic that elevated our entire product line.',
    name: 'Product Lead',
    role: 'RETAIL CLIENT',
    featured: false,
  },
] as const

export const aboutFeatures = [
  'Brand Identity',
  'Print & Packaging',
  'Typography & Grid',
  'Digital & UI Graphics',
] as const

export const heroImage = '/media/avatar.jpg'

export const aboutImage = '/media/about-studio.jpg'

export const sampleMediaAssets = [] as const
